package com.example.namegenerator.data

import androidx.lifecycle.LiveData
import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query

@Dao
interface NameDao {
    @Query("SELECT * FROM saved_names ORDER BY timestamp DESC")
    fun getAllNames(): LiveData<List<SavedName>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(name: SavedName): Long

    @Delete
    suspend fun delete(name: SavedName)

    @Query("DELETE FROM saved_names")
    suspend fun clearAll()
}
