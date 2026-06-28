package com.example.namegenerator.engine

import android.content.Context
import com.google.gson.Gson
import com.google.gson.reflect.TypeToken
import java.io.IOException
import java.io.InputStreamReader
import java.util.Locale
import kotlin.random.Random

// GSON Data models matching the JSON dataset schema
data class RealNames(
    val male: List<String>,
    val female: List<String>,
    val nonbinary: List<String>
)

data class ProceduralRoots(
    val prefixes: List<String>,
    val middles: List<String>,
    val suffixes: List<String>
)

data class LocaleDataset(
    val locale: String,
    val real_names: RealNames,
    val surnames: List<String>,
    val procedural_roots: ProceduralRoots,
    val meanings: Map<String, String>
)

// The resulting output data class
data class GeneratedName(
    val fullName: String,
    val firstName: String,
    val lastName: String,
    val gender: String,
    val localesUsed: List<String>,
    val meaning: String,
    val isProcedural: Boolean
)

class NameEngine(private val context: Context) {
    private val datasets = mutableMapOf<String, LocaleDataset>()
    private val gson = Gson()

    init {
        loadDatasets()
    }

    private fun loadDatasets() {
        try {
            val assetManager = context.assets
            val files = assetManager.list("names") ?: emptyArray()
            for (filename in files) {
                if (filename.endsWith(".json")) {
                    val inputStream = assetManager.open("names/$filename")
                    val reader = InputStreamReader(inputStream)
                    val type = object : TypeToken<LocaleDataset>() {}.type
                    val dataset: LocaleDataset = gson.fromJson(reader, type)
                    datasets[dataset.locale.lowercase(Locale.ROOT)] = dataset
                    reader.close()
                    inputStream.close()
                }
            }
        } catch (e: IOException) {
            e.printStackTrace()
        }
    }

    fun getAvailableLocales(): List<String> {
        return datasets.values.map { it.locale }
    }

    fun generate(
        genders: List<String>,
        nationalities: List<String>,
        uniqueness: Float
    ): GeneratedName {
        // Fallback if empty lists are passed
        val activeGenders = if (genders.isEmpty() || genders.contains("surprise me")) {
            listOf("male", "female", "nonbinary")
        } else {
            genders.map { it.lowercase(Locale.ROOT) }
        }

        val activeLocales = if (nationalities.isEmpty()) {
            datasets.values.toList()
        } else {
            nationalities.mapNotNull { datasets[it.lowercase(Locale.ROOT)] }
        }

        if (activeLocales.isEmpty()) {
            throw IllegalStateException("No loaded regional name databases found.")
        }

        val selectedGender = activeGenders.random()
        val randomLocale = activeLocales.random()

        val isProcedural = Random.nextFloat() < uniqueness

        val firstName: String
        val meaning: String

        if (isProcedural) {
            // Generate procedural name blending prefixes, middles, and suffixes
            val roots = randomLocale.procedural_roots
            val prefix = roots.prefixes.randomOrNull() ?: ""
            val middle = roots.middles.randomOrNull() ?: ""
            val suffix = roots.suffixes.randomOrNull() ?: ""
            
            // Re-capitalize the procedural name cleanly
            val rawName = (prefix + middle + suffix).lowercase(Locale.ROOT)
            firstName = rawName.replaceFirstChar { if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString() }
            meaning = "Procedural blend of traditional ${randomLocale.locale} phonetic roots."
        } else {
            // Pick real name
            val namesList = when (selectedGender) {
                "male" -> randomLocale.real_names.male
                "female" -> randomLocale.real_names.female
                else -> randomLocale.real_names.nonbinary
            }
            firstName = namesList.randomOrNull() ?: "Unknown"
            
            // Search meaning
            meaning = randomLocale.meanings[firstName] 
                ?: "Traditional name of ${randomLocale.locale} origin."
        }

        // Generate surname
        val surnameLocale = activeLocales.random()
        val lastName = surnameLocale.surnames.randomOrNull() ?: "Smith"

        val fullName = "$firstName $lastName"

        // Capitalize gender text for response formatting
        val genderFormatted = selectedGender.replaceFirstChar {
            if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString()
        }

        return GeneratedName(
            fullName = fullName,
            firstName = firstName,
            lastName = lastName,
            gender = genderFormatted,
            localesUsed = activeLocales.map { it.locale },
            meaning = meaning,
            isProcedural = isProcedural
        )
    }
}
