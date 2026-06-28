package com.example.namegenerator.data

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "saved_names")
data class SavedName(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val fullName: String,
    val firstName: String,
    val lastName: String,
    val gender: String,
    val origin: String, // Comma separated locales
    val meaning: String,
    val timestamp: Long = System.currentTimeMillis(),
    val isProcedural: Boolean
)
