package com.example.namegenerator.ui.premium

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.fragment.app.Fragment
import androidx.fragment.app.activityViewModels
import androidx.fragment.app.viewModels
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.example.namegenerator.R
import com.example.namegenerator.api.EmailItem
import com.example.namegenerator.api.FetchEmailResponse
import com.example.namegenerator.billing.BillingManager
import com.example.namegenerator.databinding.FragmentPremiumBinding
import com.example.namegenerator.ui.home.HomeViewModel
import com.google.android.material.button.MaterialButton
import java.util.regex.Pattern

class PremiumFragment : Fragment() {

    private var _binding: FragmentPremiumBinding? = null
    private val binding get() = _binding!!

    private val viewModel: TempEmailViewModel by viewModels()
    private val homeViewModel: HomeViewModel by activityViewModels()
    
    private lateinit var billingManager: BillingManager
    private lateinit var inboxAdapter: InboxAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        billingManager = BillingManager(requireContext().applicationContext)
    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentPremiumBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        setupInboxRecyclerView()
        setupViewModelObservers()
        setupClickListeners()
    }

    private fun setupInboxRecyclerView() {
        inboxAdapter = InboxAdapter { emailItem ->
            loadAndDisplayEmail(emailItem)
        }
        binding.rvInbox.layoutManager = LinearLayoutManager(requireContext())
        binding.rvInbox.adapter = inboxAdapter
    }

    private fun setupViewModelObservers() {
        // 1. Observe Premium Upgrade status from Google Play Billing
        billingManager.isPremiumUnlocked.observe(viewLifecycleOwner) { isUnlocked ->
            if (isUnlocked) {
                binding.layoutPaywall.visibility = View.GONE
                binding.layoutWorkspace.visibility = View.VISIBLE
                viewModel.startEmailSession()
            } else {
                binding.layoutPaywall.visibility = View.VISIBLE
                binding.layoutWorkspace.visibility = View.GONE
                viewModel.stopEmailSession()
            }
        }

        // 2. Observe Full Identity data
        viewModel.fullIdentity.observe(viewLifecycleOwner) { identity ->
            if (identity != null) {
                binding.tvFullDob.text = "DOB: ${identity.dob}"
                binding.tvFullAddress.text = "Address: ${identity.address}"
                binding.tvFullPhone.text = "Phone: ${identity.phone}"
                binding.tvFullSsn.text = "SSN: ${identity.ssn}"
            } else {
                binding.tvFullDob.text = "DOB: -"
                binding.tvFullAddress.text = "Address: -"
                binding.tvFullPhone.text = "Phone: -"
                binding.tvFullSsn.text = "SSN: -"
            }
        }

        // 3. Observe Temp Email Client
        viewModel.emailAddress.observe(viewLifecycleOwner) { email ->
            if (email != null) {
                binding.tvTempEmailAddress.text = email
            }
        }

        viewModel.countdownText.observe(viewLifecycleOwner) { timerText ->
            binding.tvCountdown.text = timerText
        }

        viewModel.inboxList.observe(viewLifecycleOwner) { list ->
            inboxAdapter.submitList(list)
        }
    }

    private fun setupClickListeners() {
        // Paywall actions
        binding.btnBuyPremium.setOnClickListener {
            billingManager.launchPurchaseFlow(requireActivity())
        }
        
        binding.btnDevMockUnlock.setOnClickListener {
            billingManager.mockPurchaseComplete()
            Toast.makeText(requireContext(), "Sandbox Mode: Unlocked!", Toast.LENGTH_SHORT).show()
        }

        binding.btnDevLockReset.setOnClickListener {
            billingManager.mockResetPurchase()
            Toast.makeText(requireContext(), "Sandbox Mode: Locked!", Toast.LENGTH_SHORT).show()
        }

        // Feature 1: Full Identity Generation
        binding.btnGenerateFullIdentity.setOnClickListener {
            val homeName = homeViewModel.generatedName.value
            if (homeName == null) {
                Toast.makeText(requireContext(), "Generate a name on the Home tab first!", Toast.LENGTH_LONG).show()
            } else {
                viewModel.generateFullIdentity(homeName.firstName, homeName.lastName)
            }
        }

        // Feature 2: Bulk Export CSV
        binding.btnBulkExport.setOnClickListener {
            val genders = homeViewModel.selectedGenders.value ?: emptyList()
            val nationalities = homeViewModel.selectedNationalities.value ?: emptyList()
            val uniqueness = homeViewModel.uniqueness.value ?: 0.3f
            
            val csvUri = viewModel.bulkExportCsv(requireContext(), genders, nationalities, uniqueness)
            if (csvUri != null) {
                shareCsvFile(csvUri)
            } else {
                Toast.makeText(requireContext(), "Error exporting CSV file", Toast.LENGTH_SHORT).show()
            }
        }

        // Feature 3: Temp Email Inbox Actions
        binding.btnCopyTempEmail.setOnClickListener {
            val email = viewModel.emailAddress.value
            if (email != null && email != "Generating...") {
                copyToClipboard(email)
            }
        }

        binding.btnRefreshInbox.setOnClickListener {
            viewModel.refreshInbox()
            Toast.makeText(requireContext(), "Syncing inbox...", Toast.LENGTH_SHORT).show()
        }

        binding.btnResetEmail.setOnClickListener {
            viewModel.startEmailSession()
            Toast.makeText(requireContext(), "New mailbox requested", Toast.LENGTH_SHORT).show()
        }
    }

    private fun copyToClipboard(text: String) {
        val clipboard = requireContext().getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val clip = ClipData.newPlainText("Temporary Email", text)
        clipboard.setPrimaryClip(clip)
        Toast.makeText(requireContext(), R.string.copied_toast, Toast.LENGTH_SHORT).show()
    }

    private fun shareCsvFile(uri: Uri) {
        val shareIntent = Intent().apply {
            action = Intent.ACTION_SEND
            putExtra(Intent.EXTRA_STREAM, uri)
            type = "text/csv"
            addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        startActivity(Intent.createChooser(shareIntent, "Share CSV Exporter"))
    }

    private fun loadAndDisplayEmail(item: EmailItem) {
        viewModel.fetchEmailContent(item.mail_id) { response ->
            if (response != null) {
                showEmailViewerDialog(response)
            } else {
                Toast.makeText(requireContext(), "Error loading email content", Toast.LENGTH_SHORT).show()
            }
        }
    }

    private fun showEmailViewerDialog(email: FetchEmailResponse) {
        val dialogView = LayoutInflater.from(requireContext()).inflate(R.layout.dialog_email_view, null)
        val dialog = AlertDialog.Builder(requireContext())
            .setView(dialogView)
            .create()

        val tvSubject = dialogView.findViewById<TextView>(R.id.tv_dialog_subject)
        val tvSender = dialogView.findViewById<TextView>(R.id.tv_dialog_sender)
        val tvBody = dialogView.findViewById<TextView>(R.id.tv_dialog_body)
        val btnClose = dialogView.findViewById<MaterialButton>(R.id.btn_close_email_dialog)

        tvSubject.text = email.mail_subject
        tvSender.text = "From: ${email.mail_from}"
        
        // Advanced verification code regex matching: highlights codes in the text
        val rawBody = email.mail_body.replace(Regex("<[^>]*>"), "") // strip basic HTML tags
        val codePattern = Pattern.compile("\\b\\d{4,8}\\b")
        val matcher = codePattern.matcher(rawBody)
        
        if (matcher.find()) {
            val code = matcher.group()
            tvBody.text = "⭐ DETECTED CODE: $code\n\n$rawBody"
        } else {
            tvBody.text = rawBody
        }

        btnClose.setOnClickListener {
            dialog.dismiss()
        }

        dialog.show()
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }

    // Inner class representing the Inbox RecyclerView Listing
    inner class InboxAdapter(
        private val onItemClicked: (EmailItem) -> Unit
    ) : RecyclerView.Adapter<InboxAdapter.ViewHolder>() {

        private var list = listOf<EmailItem>()

        fun submitList(newList: List<EmailItem>) {
            list = newList
            notifyDataSetChanged()
        }

        override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
            val v = LayoutInflater.from(parent.context).inflate(R.layout.item_email, parent, false)
            return ViewHolder(v)
        }

        override fun onBindViewHolder(holder: ViewHolder, position: Int) {
            val item = list[position]
            holder.tvSender.text = item.mail_from
            holder.tvSubject.text = item.mail_subject
            holder.tvExcerpt.text = item.mail_excerpt
            
            // Format timestamp into simple string
            val date = java.util.Date(item.mail_timestamp * 1000)
            val format = java.text.SimpleDateFormat("hh:mm a", java.util.Locale.getDefault())
            holder.tvTime.text = format.format(date)

            holder.itemView.setOnClickListener {
                onItemClicked(item)
            }
        }

        override fun getItemCount(): Int = list.size

        inner class ViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
            val tvSender: TextView = itemView.findViewById(R.id.tv_email_sender)
            val tvTime: TextView = itemView.findViewById(R.id.tv_email_time)
            val tvSubject: TextView = itemView.findViewById(R.id.tv_email_subject)
            val tvExcerpt: TextView = itemView.findViewById(R.id.tv_email_excerpt)
        }
    }
}
