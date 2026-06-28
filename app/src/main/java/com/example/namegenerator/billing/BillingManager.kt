package com.example.namegenerator.billing

import android.app.Activity
import android.content.Context
import android.content.SharedPreferences
import android.util.Log
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey
import com.android.billingclient.api.*

class BillingManager(private val context: Context) : PurchasesUpdatedListener {

    companion object {
        private const val TAG = "BillingManager"
        const val PRODUCT_PREMIUM = "premium_identity_unlock"
    }

    private val _isPremiumUnlocked = MutableLiveData<Boolean>()
    val isPremiumUnlocked: LiveData<Boolean> = _isPremiumUnlocked

    private var billingClient: BillingClient? = null
    private val securePrefs: SharedPreferences

    init {
        // Initialize EncryptedSharedPreferences for secure local storage of purchase state
        val masterKey = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .build()

        securePrefs = EncryptedSharedPreferences.create(
            context,
            "secure_app_prefs",
            masterKey,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
        )

        // Read stored state
        val isPurchased = securePrefs.getBoolean("premium_unlocked_state", false)
        _isPremiumUnlocked.value = isPurchased

        setupBillingClient()
    }

    private fun setupBillingClient() {
        billingClient = BillingClient.newBuilder(context)
            .setListener(this)
            .enablePendingPurchases()
            .build()

        connectToGooglePlay()
    }

    private fun connectToGooglePlay() {
        billingClient?.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(billingResult: BillingResult) {
                if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                    Log.d(TAG, "Billing Setup Finished successfully")
                    queryPurchases()
                } else {
                    Log.w(TAG, "Billing Setup Finished with error: ${billingResult.debugMessage}")
                }
            }

            override fun onBillingServiceDisconnected() {
                Log.w(TAG, "Billing service disconnected. Will retry connection.")
            }
        })
    }

    fun queryPurchases() {
        if (billingClient?.isReady == true) {
            val params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build()

            billingClient?.queryPurchasesAsync(params) { billingResult, purchases ->
                if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                    var hasPremium = false
                    for (purchase in purchases) {
                        if (purchase.products.contains(PRODUCT_PREMIUM) &&
                            purchase.purchaseState == Purchase.PurchaseState.PURCHASED
                        ) {
                            hasPremium = true
                            handlePurchaseVerification(purchase)
                        }
                    }
                    if (!hasPremium) {
                        // Keep current local state unless we explicitly want to revoke it
                        // e.g. if we are mocking we don't want Google Play query to override it
                    }
                }
            }
        }
    }

    fun launchPurchaseFlow(activity: Activity) {
        if (billingClient?.isReady == true) {
            // Retrieve product details first (v6.0+)
            val queryProductDetailsParams = QueryProductDetailsParams.newBuilder()
                .setProductList(
                    listOf(
                        QueryProductDetailsParams.Product.newBuilder()
                            .setProductId(PRODUCT_PREMIUM)
                            .setProductType(BillingClient.ProductType.INAPP)
                            .build()
                    )
                )
                .build()

            billingClient?.queryProductDetailsAsync(queryProductDetailsParams) { billingResult, productDetailsList ->
                if (billingResult.responseCode == BillingClient.BillingResponseCode.OK && productDetailsList.isNotEmpty()) {
                    val productDetails = productDetailsList[0]
                    val productDetailsParamsList = listOf(
                        BillingFlowParams.ProductDetailsParams.newBuilder()
                            .setProductDetails(productDetails)
                            .build()
                    )

                    val billingFlowParams = BillingFlowParams.newBuilder()
                        .setProductDetailsParamsList(productDetailsParamsList)
                        .build()

                    billingClient?.launchBillingFlow(activity, billingFlowParams)
                } else {
                    Log.e(TAG, "Failed to query ProductDetails: ${billingResult.debugMessage}. Mocking fallback.")
                    // Google Play services not active/configured (e.g. emulator). Fallback to mock.
                    mockPurchaseComplete()
                }
            }
        } else {
            Log.w(TAG, "Billing client not ready. Performing mock upgrade.")
            // Play services not available. Trigger mock upgrade immediately.
            mockPurchaseComplete()
        }
    }

    override fun onPurchasesUpdated(billingResult: BillingResult, purchases: MutableList<Purchase>?) {
        if (billingResult.responseCode == BillingClient.BillingResponseCode.OK && purchases != null) {
            for (purchase in purchases) {
                if (purchase.products.contains(PRODUCT_PREMIUM)) {
                    handlePurchaseVerification(purchase)
                }
            }
        } else if (billingResult.responseCode == BillingClient.BillingResponseCode.USER_CANCELED) {
            Log.d(TAG, "Purchase flow canceled by user")
        } else {
            Log.e(TAG, "Error in purchases update: ${billingResult.debugMessage}")
        }
    }

    private fun handlePurchaseVerification(purchase: Purchase) {
        // In production, verify purchase on server or locally, then acknowledge
        if (purchase.purchaseState == Purchase.PurchaseState.PURCHASED) {
            if (!purchase.isAcknowledged) {
                val acknowledgePurchaseParams = AcknowledgePurchaseParams.newBuilder()
                    .setPurchaseToken(purchase.purchaseToken)
                    .build()

                billingClient?.acknowledgePurchase(acknowledgePurchaseParams) { billingResult ->
                    if (billingResult.responseCode == BillingClient.BillingResponseCode.OK) {
                        Log.d(TAG, "Purchase acknowledged successfully")
                        setPremiumState(true)
                    }
                }
            } else {
                setPremiumState(true)
            }
        }
    }

    // Mock functions for offline / development sandbox testing
    fun mockPurchaseComplete() {
        Log.i(TAG, "Mocking purchase completed for testing")
        setPremiumState(true)
    }

    fun mockResetPurchase() {
        Log.i(TAG, "Mocking purchase reset for testing")
        setPremiumState(false)
    }

    private fun setPremiumState(unlocked: Boolean) {
        securePrefs.edit().putBoolean("premium_unlocked_state", unlocked).apply()
        _isPremiumUnlocked.postValue(unlocked)
    }
}
