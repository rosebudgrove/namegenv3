package com.example.namegenerator.ui.vault

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageButton
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.example.namegenerator.R
import com.example.namegenerator.data.SavedName
import com.example.namegenerator.databinding.FragmentVaultBinding
import com.google.android.material.button.MaterialButton

class VaultFragment : Fragment() {

    private var _binding: FragmentVaultBinding? = null
    private val binding get() = _binding!!

    private val viewModel: VaultViewModel by viewModels()
    private lateinit var adapter: SavedNamesAdapter

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentVaultBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        setupRecyclerView()
        setupViewModelObservers()

        binding.btnClearVault.setOnClickListener {
            showClearConfirmationDialog()
        }
    }

    private fun setupRecyclerView() {
        adapter = SavedNamesAdapter()
        binding.rvSavedNames.layoutManager = LinearLayoutManager(requireContext())
        binding.rvSavedNames.adapter = adapter
    }

    private fun setupViewModelObservers() {
        viewModel.savedNames.observe(viewLifecycleOwner) { list ->
            if (list == null || list.isEmpty()) {
                binding.layoutEmptyVault.visibility = View.VISIBLE
                binding.rvSavedNames.visibility = View.GONE
                binding.btnClearVault.visibility = View.GONE
            } else {
                binding.layoutEmptyVault.visibility = View.GONE
                binding.rvSavedNames.visibility = View.VISIBLE
                binding.btnClearVault.visibility = View.VISIBLE
                adapter.submitList(list)
            }
        }
    }

    private fun showClearConfirmationDialog() {
        AlertDialog.Builder(requireContext())
            .setTitle("Clear Vault")
            .setMessage("Are you sure you want to permanently delete all saved names?")
            .setPositiveButton("Clear All") { _, _ ->
                viewModel.clearVault()
                Toast.makeText(requireContext(), "Vault cleared", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    private fun copyToClipboard(text: String) {
        val clipboard = requireContext().getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val clip = ClipData.newPlainText("Saved Name", text)
        clipboard.setPrimaryClip(clip)
        Toast.makeText(requireContext(), R.string.copied_toast, Toast.LENGTH_SHORT).show()
    }

    private fun shareNameAsText(item: SavedName) {
        val shareText = "Generated Identity: ${item.fullName}\n" +
                "Gender: ${item.gender}\n" +
                "Origin: ${item.origin}\n" +
                "Meaning: ${item.meaning}\n" +
                "Type: ${if (item.isProcedural) "Procedural Blend" else "Real/Traditional"}"

        val intent = Intent().apply {
            action = Intent.ACTION_SEND
            putExtra(Intent.EXTRA_TEXT, shareText)
            type = "text/plain"
        }
        startActivity(Intent.createChooser(intent, "Share Name details"))
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    // Inner adapter class for the saved names list
    inner class SavedNamesAdapter : RecyclerView.Adapter<SavedNamesAdapter.ViewHolder>() {

        private var list = listOf<SavedName>()

        fun submitList(newList: List<SavedName>) {
            list = newList
            notifyDataSetChanged()
        }

        override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
            val v = LayoutInflater.from(parent.context).inflate(R.layout.item_saved_name, parent, false)
            return ViewHolder(v)
        }

        override fun onBindViewHolder(holder: ViewHolder, position: Int) {
            val item = list[position]
            holder.tvName.text = item.fullName
            holder.tvMetadata.text = "${item.gender} • ${item.origin} • ${if (item.isProcedural) "Procedural" else "Real"}"
            holder.tvMeaning.text = "Meaning: ${item.meaning}"

            holder.btnCopy.setOnClickListener {
                copyToClipboard(item.fullName)
            }

            holder.btnShare.setOnClickListener {
                shareNameAsText(item)
            }

            holder.btnDelete.setOnClickListener {
                viewModel.deleteName(item)
            }
        }

        override fun getItemCount(): Int = list.size

        inner class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
            val tvName: TextView = itemView.findViewById(R.id.tv_saved_name)
            val tvMetadata: TextView = itemView.findViewById(R.id.tv_saved_metadata)
            val tvMeaning: TextView = itemView.findViewById(R.id.tv_saved_meaning)
            val btnCopy: MaterialButton = itemView.findViewById(R.id.btn_copy_saved)
            val btnShare: MaterialButton = itemView.findViewById(R.id.btn_share_saved)
            val btnDelete: ImageButton = itemView.findViewById(R.id.btn_delete_saved)
        }
    }
}
