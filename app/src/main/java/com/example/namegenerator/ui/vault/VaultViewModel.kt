package com.example.namegenerator.ui.vault

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.LiveData
import androidx.lifecycle.viewModelScope
import com.example.namegenerator.data.NameDatabase
import com.example.namegenerator.data.SavedName
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class VaultViewModel(application: Application) : AndroidViewModel(application) {

    private val nameDao = NameDatabase.getDatabase(application).nameDao()

    val savedNames: LiveData<List<SavedName>> = nameDao.getAllNames()

    fun deleteName(name: SavedName) {
        viewModelScope.launch(Dispatchers.IO) {
            nameDao.delete(name)
        }
    }

    fun clearVault() {
        viewModelScope.launch(Dispatchers.IO) {
            nameDao.clearAll()
        }
    }
}
