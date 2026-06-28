package com.example.namegenerator.ui.premium

import android.app.Application
import android.content.Context
import android.net.Uri
import android.util.Log
import androidx.core.content.FileProvider
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.example.namegenerator.api.EmailItem
import com.example.namegenerator.api.FetchEmailResponse
import com.example.namegenerator.api.GuerrillaMailService
import com.example.namegenerator.engine.NameEngine
import kotlinx.coroutines.*
import java.io.File
import java.io.FileWriter
import java.io.IOException
import java.util.*
import kotlin.random.Random

// Supporting data class for premium identity generation
data class FullIdentity(
    val dob: String,
    val address: String,
    val phone: String,
    val ssn: String
)

class TempEmailViewModel(application: Application) : AndroidViewModel(application) {

    private val mailService = GuerrillaMailService.create()
    private val nameEngine = NameEngine(application)

    // Full Identity State
    private val _fullIdentity = MutableLiveData<FullIdentity?>(null)
    val fullIdentity: LiveData<FullIdentity?> = _fullIdentity

    // Temp Email Client States
    private val _emailAddress = MutableLiveData<String?>()
    val emailAddress: LiveData<String?> = _emailAddress

    private val _sidToken = MutableLiveData<String?>()
    val sidToken: LiveData<String?> = _sidToken

    private val _countdownText = MutableLiveData<String>("20:00")
    val countdownText: LiveData<String> = _countdownText

    private val _inboxList = MutableLiveData<List<EmailItem>>(emptyList())
    val inboxList: LiveData<List<EmailItem>> = _inboxList

    private var expiresAt: Long = 0
    private var timerJob: Job? = null
    private var pollJob: Job? = null

    // Generates realistic additional data for full premium identity view
    fun generateFullIdentity(firstName: String, lastName: String) {
        val age = Random.nextInt(18, 85)
        val birthYear = 2026 - age
        val month = Random.nextInt(1, 13)
        val day = Random.nextInt(1, 29)
        val dob = String.format("%04d-%02d-%02d (Age %d)", birthYear, month, day, age)

        val houseNum = Random.nextInt(100, 9999)
        val street = listOf("Main St", "Maple Ave", "Oak Rd", "Pine Ln", "Washington Blvd", "Broadway").random()
        val city = listOf("Chicago", "Phoenix", "Philadelphia", "Houston", "San Diego", "Austin").random()
        val state = listOf("IL", "AZ", "PA", "TX", "CA", "TX").random()
        val zip = String.format("%05d", Random.nextInt(10000, 99999))
        val address = "$houseNum $street, $city, $state $zip"

        val area = Random.nextInt(200, 999)
        val phone = String.format("+1 (%03d) 555-%04d", area, Random.nextInt(100, 9999))

        val ssn = String.format("%03d-%02d-%04d", Random.nextInt(100, 899), Random.nextInt(10, 99), Random.nextInt(1000, 9999))

        _fullIdentity.value = FullIdentity(dob, address, phone, ssn)
    }

    // Creates 100 procedural names and packs them into a shared CSV file URI
    fun bulkExportCsv(
        context: Context,
        genders: List<String>,
        nationalities: List<String>,
        uniqueness: Float
    ): Uri? {
        val namesList = mutableListOf<String>()
        namesList.add("First Name,Last Name,Full Name,Gender,Region,Meaning,Is Procedural")
        
        for (i in 1..100) {
            val res = nameEngine.generate(genders, nationalities, uniqueness)
            namesList.add("\"${res.firstName}\",\"${res.lastName}\",\"${res.fullName}\",\"${res.gender}\",\"${res.localesUsed.joinToString("; ")}\",\"${res.meaning}\",${res.isProcedural}")
        }

        return try {
            val exportDir = File(context.cacheDir, "exports")
            exportDir.mkdirs()
            val file = File(exportDir, "identities_export.csv")
            val writer = FileWriter(file)
            for (line in namesList) {
                writer.write(line + "\n")
            }
            writer.flush()
            writer.close()

            FileProvider.getUriForFile(
                context,
                "${context.packageName}.fileprovider",
                file
            )
        } catch (e: IOException) {
            e.printStackTrace()
            null
        }
    }

    // TEMPORARY EMAIL LOGIC

    fun startEmailSession() {
        if (_emailAddress.value == null) {
            fetchNewAddress()
        } else {
            // Already started, reset it
            fetchNewAddress()
        }
    }

    private fun fetchNewAddress() {
        _emailAddress.value = "Generating..."
        _inboxList.value = emptyList()

        viewModelScope.launch(Dispatchers.IO) {
            try {
                val response = mailService.getEmailAddress()
                _emailAddress.postValue(response.email_addr)
                _sidToken.postValue(response.sid_token)
                
                expiresAt = System.currentTimeMillis() + 20 * 60 * 1000 // 20 minutes expiration
                
                startTimer()
                startInboxPolling()
            } catch (e: Exception) {
                e.printStackTrace()
                _emailAddress.postValue("Failed to connect to API")
            }
        }
    }

    fun refreshInbox() {
        val token = _sidToken.value ?: return
        viewModelScope.launch(Dispatchers.IO) {
            try {
                val response = mailService.checkEmail(sequence = "0", sidToken = token)
                _inboxList.postValue(response.list)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    fun fetchEmailContent(emailId: String, callback: (FetchEmailResponse?) -> Unit) {
        val token = _sidToken.value ?: return callback(null)
        viewModelScope.launch(Dispatchers.IO) {
            try {
                val response = mailService.fetchEmail(emailId = emailId, sidToken = token)
                withContext(Dispatchers.Main) {
                    callback(response)
                }
            } catch (e: Exception) {
                e.printStackTrace()
                withContext(Dispatchers.Main) {
                    callback(null)
                }
            }
        }
    }

    private fun startTimer() {
        timerJob?.cancel()
        timerJob = viewModelScope.launch(Dispatchers.Default) {
            while (isActive) {
                val timeLeft = expiresAt - System.currentTimeMillis()
                if (timeLeft <= 0) {
                    _countdownText.postValue("Expired")
                    stopEmailSession()
                    break
                }
                
                val minutes = timeLeft / (60 * 1000)
                val seconds = (timeLeft % (60 * 1000)) / 1000
                _countdownText.postValue(String.format(Locale.getDefault(), "%02d:%02d", minutes, seconds))
                
                delay(1000)
            }
        }
    }

    private fun startInboxPolling() {
        pollJob?.cancel()
        pollJob = viewModelScope.launch(Dispatchers.Default) {
            while (isActive) {
                refreshInbox()
                delay(15000) // Poll every 15 seconds
            }
        }
    }

    fun stopEmailSession() {
        timerJob?.cancel()
        pollJob?.cancel()
        _emailAddress.postValue(null)
        _sidToken.postValue(null)
        _inboxList.postValue(emptyList())
        _countdownText.postValue("20:00")
    }

    override fun onCleared() {
        super.onCleared()
        timerJob?.cancel()
        pollJob?.cancel()
    }
}
