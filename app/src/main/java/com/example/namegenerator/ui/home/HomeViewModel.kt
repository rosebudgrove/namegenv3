package com.example.namegenerator.ui.home

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.MutableLiveData
import androidx.lifecycle.viewModelScope
import com.example.namegenerator.data.NameDatabase
import com.example.namegenerator.data.SavedName
import com.example.namegenerator.engine.GeneratedName
import com.example.namegenerator.engine.NameEngine
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class HomeViewModel(application: Application) : AndroidViewModel(application) {

    private val nameEngine = NameEngine(application)
    private val nameDao = NameDatabase.getDatabase(application).nameDao()

    private val _selectedGenders = MutableLiveData<List<String>>(listOf("surprise me"))
    val selectedGenders: LiveData<List<String>> = _selectedGenders

    private val _selectedNationalities = MutableLiveData<List<String>>(emptyList())
    val selectedNationalities: LiveData<List<String>> = _selectedNationalities

    private val _uniqueness = MutableLiveData<Float>(0.3f)
    val uniqueness: LiveData<Float> = _uniqueness

    private val _selectedEra = MutableLiveData<String>("Modern")
    val selectedEra: LiveData<String> = _selectedEra

    private val _selectedVibe = MutableLiveData<String?>(null)
    val selectedVibe: LiveData<String?> = _selectedVibe

    private val _generatedName = MutableLiveData<GeneratedName?>(null)
    val generatedName: LiveData<GeneratedName?> = _generatedName

    private val _isCurrentSaved = MutableLiveData<Boolean>(false)
    val isCurrentSaved: LiveData<Boolean> = _isCurrentSaved

    fun setGender(gender: String) {
        _selectedGenders.value = listOf(gender)
    }

    fun setSelectedNationalities(nationalities: List<String>) {
        _selectedNationalities.value = nationalities
    }

    fun setUniqueness(value: Float) {
        _uniqueness.value = value
    }

    fun setEra(era: String) {
        _selectedEra.value = era
    }

    fun setVibe(vibe: String?) {
        _selectedVibe.value = vibe
    }

    fun getAvailableOrigins(): List<String> {
        return nameEngine.getAvailableLocales()
    }

    fun generateName() {
        val genders = _selectedGenders.value ?: listOf("surprise me")
        val nationalities = _selectedNationalities.value ?: emptyList()
        val uniq = _uniqueness.value ?: 0.3f

        viewModelScope.launch(Dispatchers.Default) {
            try {
                var result = nameEngine.generate(genders, nationalities, uniq)
                
                // Vibe modifier adjustments (custom engine criteria filters)
                val vibe = _selectedVibe.value
                if (vibe != null) {
                    var retries = 0
                    // Regenerate up to 5 times if name doesn't match the Vibe constraints
                    while (retries < 5) {
                        val isShort = vibe.lowercase() == "short" && result.firstName.length > 5
                        val isLong = vibe.lowercase() == "elegant" && result.firstName.length < 7
                        
                        if (isShort || isLong) {
                            result = nameEngine.generate(genders, nationalities, uniq)
                            retries++
                        } else {
                            break
                        }
                    }
                }

                _generatedName.postValue(result)
                _isCurrentSaved.postValue(false)
            } catch (e: Exception) {
                e.printStackTrace()
            }
        }
    }

    fun saveCurrentName() {
        val current = _generatedName.value ?: return
        val isAlreadySaved = _isCurrentSaved.value ?: false
        if (isAlreadySaved) return

        viewModelScope.launch(Dispatchers.IO) {
            val savedEntity = SavedName(
                fullName = current.fullName,
                firstName = current.firstName,
                lastName = current.lastName,
                gender = current.gender,
                origin = current.localesUsed.joinToString(", "),
                meaning = current.meaning,
                isProcedural = current.isProcedural
            )
            nameDao.insert(savedEntity)
            _isCurrentSaved.postValue(true)
        }
    }
}
