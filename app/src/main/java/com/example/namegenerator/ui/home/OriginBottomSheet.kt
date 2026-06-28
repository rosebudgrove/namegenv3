package com.example.namegenerator.ui.home

import android.os.Bundle
import android.text.Editable
import android.text.TextWatcher
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.CheckBox
import android.widget.TextView
import androidx.fragment.app.activityViewModels
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.example.namegenerator.R
import com.google.android.material.bottomsheet.BottomSheetDialogFragment
import com.example.namegenerator.databinding.BottomSheetOriginBinding
import java.util.Locale

class OriginBottomSheet : BottomSheetDialogFragment() {

    private var _binding: BottomSheetOriginBinding? = null
    private val binding get() = _binding!!

    private val viewModel: HomeViewModel by activityViewModels()
    private lateinit var adapter: OriginsAdapter

    private var allOrigins = listOf<String>()
    private var selectedOrigins = mutableSetOf<String>()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = BottomSheetOriginBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        allOrigins = viewModel.getAvailableOrigins()
        selectedOrigins = viewModel.selectedNationalities.value?.toMutableSet() ?: mutableSetOf()

        setupRecyclerView()
        setupSearchView()

        binding.btnDoneOrigins.setOnClickListener {
            viewModel.setSelectedNationalities(selectedOrigins.toList())
            dismiss()
        }
    }

    private fun setupRecyclerView() {
        adapter = OriginsAdapter(allOrigins) { origin, isChecked ->
            if (isChecked) {
                selectedOrigins.add(origin)
            } else {
                selectedOrigins.remove(origin)
            }
        }
        binding.rvOrigins.layoutManager = LinearLayoutManager(requireContext())
        binding.rvOrigins.adapter = adapter
    }

    private fun setupSearchView() {
        binding.etSearchOrigin.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                adapter.filter(s.toString())
            }
            override fun afterTextChanged(s: Editable?) {}
        })
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    // Inner adapter class for the origins check list
    inner class OriginsAdapter(
        private val list: List<String>,
        private val onCheckChanged: (String, Boolean) -> Unit
    ) : RecyclerView.Adapter<OriginsAdapter.ViewHolder>() {

        private var filteredList = list.toList()

        fun filter(query: String) {
            filteredList = if (query.isEmpty()) {
                list
            } else {
                list.filter { it.lowercase(Locale.ROOT).contains(query.lowercase(Locale.ROOT)) }
            }
            notifyDataSetChanged()
        }

        override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
            val v = LayoutInflater.from(parent.context).inflate(R.layout.item_origin, parent, false)
            return ViewHolder(v)
        }

        override fun onBindViewHolder(holder: ViewHolder, position: Int) {
            val item = filteredList[position]
            holder.tvName.text = item
            
            // Map Flag emoji based on region names
            holder.tvFlag.text = when (item.lowercase(Locale.ROOT)) {
                "west african" -> "🌍"
                "creole french" -> "🇭🇹"
                "nordic" -> "🇸🇪"
                "hispanic" -> "🇲🇽"
                "east asian" -> "🇯🇵"
                "american (us census)" -> "🇺🇸"
                "us cities & places" -> "📍"
                else -> "🌍"
            }

            // Remove listener first to avoid trigger during binding
            holder.checkBox.setOnCheckedChangeListener(null)
            holder.checkBox.isChecked = selectedOrigins.contains(item)
            holder.checkBox.setOnCheckedChangeListener { _, isChecked ->
                onCheckChanged(item, isChecked)
            }

            holder.itemView.setOnClickListener {
                holder.checkBox.isChecked = !holder.checkBox.isChecked
            }
        }

        override fun getItemCount(): Int = filteredList.size

        inner class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
            val tvFlag: TextView = itemView.findViewById(R.id.tv_origin_flag)
            val tvName: TextView = itemView.findViewById(R.id.tv_origin_name)
            val checkBox: CheckBox = itemView.findViewById(R.id.cb_origin_selected)
        }
    }
}
