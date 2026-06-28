package com.example.namegenerator.api

import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import retrofit2.http.GET
import retrofit2.http.Query

// Retrofit response models for Guerrilla Mail
data class EmailAddressResponse(
    val email_addr: String,
    val sid_token: String
)

data class EmailItem(
    val mail_id: String,
    val mail_from: String,
    val mail_subject: String,
    val mail_excerpt: String,
    val mail_timestamp: Long,
    val mail_read: Int
)

data class CheckEmailResponse(
    val list: List<EmailItem>,
    val count: String,
    val sid_token: String
)

data class FetchEmailResponse(
    val mail_id: String,
    val mail_from: String,
    val mail_subject: String,
    val mail_body: String,
    val mail_timestamp: Long
)

interface GuerrillaMailService {
    @GET("ajax.php")
    suspend fun getEmailAddress(
        @Query("f") function: String = "get_email_address",
        @Query("ip_user") ipUser: String = "127.0.0.1",
        @Query("agent") agent: String = "Android_NameGeneratorV2"
    ): EmailAddressResponse

    @GET("ajax.php")
    suspend fun checkEmail(
        @Query("f") function: String = "check_email",
        @Query("seq") sequence: String,
        @Query("sid_token") sidToken: String,
        @Query("ip_user") ipUser: String = "127.0.0.1",
        @Query("agent") agent: String = "Android_NameGeneratorV2"
    ): CheckEmailResponse

    @GET("ajax.php")
    suspend fun fetchEmail(
        @Query("f") function: String = "fetch_email",
        @Query("email_id") emailId: String,
        @Query("sid_token") sidToken: String,
        @Query("ip_user") ipUser: String = "127.0.0.1",
        @Query("agent") agent: String = "Android_NameGeneratorV2"
    ): FetchEmailResponse

    companion object {
        private const val BASE_URL = "https://api.guerrillamail.com/"

        fun create(): GuerrillaMailService {
            return Retrofit.Builder()
                .baseUrl(BASE_URL)
                .addConverterFactory(GsonConverterFactory.create())
                .build()
                .create(GuerrillaMailService::class.java)
        }
    }
}
