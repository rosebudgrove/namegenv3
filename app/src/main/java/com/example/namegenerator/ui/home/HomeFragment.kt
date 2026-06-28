package com.example.namegenerator.ui.home

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.graphics.*
import android.net.Uri
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Toast
import androidx.appcompat.widget.PopupMenu
import androidx.core.content.FileProvider
import androidx.fragment.app.Fragment
import androidx.fragment.app.activityViewModels
import com.example.namegenerator.R
import com.example.namegenerator.databinding.FragmentHomeBinding
import com.example.namegenerator.engine.GeneratedName
import java.io.File
import java.io.FileOutputStream
import java.io.IOException

class HomeFragment : Fragment() {

    private var _binding: FragmentHomeBinding? = null
    private val binding get() = _binding!!

    private val viewModel: HomeViewModel by activityViewModels()

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View {
        _binding = FragmentHomeBinding.inflate(inflater, container, false)
        return binding.root
    }

    override fun onViewCreated(view: View, savedInstanceState: Bundle?) {
        super.onViewCreated(view, savedInstanceState)

        setupInputControls()
        setupViewModelObservers()

        // BIG Generate Trigger
        binding.btnGenerate.setOnClickListener {
            viewModel.generateName()
        }

        // Action Buttons on Result Card
        binding.btnSaveName.setOnClickListener {
            viewModel.saveCurrentName()
        }

        binding.btnCopyName.setOnClickListener {
            val name = viewModel.generatedName.value?.fullName
            if (name != null) {
                copyToClipboard(name)
            }
        }

        binding.btnShareName.setOnClickListener {
            val current = viewModel.generatedName.value
            if (current != null) {
                shareNameAsImage(current)
            }
        }
    }

    private fun setupInputControls() {
        // 1. Gender Segmented Toggle Group
        binding.toggleGender.addOnButtonCheckedListener { _, checkedId, isChecked ->
            if (isChecked) {
                val gender = when (checkedId) {
                    R.id.btn_gender_male -> "Male"
                    R.id.btn_gender_female -> "Female"
                    R.id.btn_gender_nb -> "Non-binary"
                    else -> "surprise me"
                }
                viewModel.setGender(gender)
            }
        }

        // 2. Nationality Selector
        binding.btnSelectOrigins.setOnClickListener {
            val bottomSheet = OriginBottomSheet()
            bottomSheet.show(childFragmentManager, "OriginBottomSheet")
        }

        // 3. Uniqueness Slider
        binding.sliderUniqueness.addOnChangeListener { _, value, _ ->
            viewModel.setUniqueness(value)
        }

        // 4. Era Picker Button (uses PopupMenu)
        binding.btnEraPicker.setOnClickListener {
            val popup = PopupMenu(requireContext(), binding.btnEraPicker)
            popup.menu.add("1800s")
            popup.menu.add("1920s")
            popup.menu.add("1980s")
            popup.menu.add("Modern")
            popup.setOnMenuItemClickListener { menuItem ->
                binding.btnEraPicker.text = "Era: ${menuItem.title}"
                viewModel.setEra(menuItem.title.toString())
                true
            }
            popup.show()
        }

        // 5. Vibe Selection chips
        binding.chipGroupVibes.setOnCheckedStateChangeListener { group, checkedIds ->
            if (checkedIds.isEmpty()) {
                viewModel.setVibe(null)
            } else {
                val checkedChipId = checkedIds.first()
                val vibe = when (checkedChipId) {
                    R.id.chip_vibe_strong -> "Strong"
                    R.id.chip_vibe_elegant -> "Elegant"
                    R.id.chip_vibe_exotic -> "Exotic"
                    else -> "Short"
                }
                viewModel.setVibe(vibe)
            }
        }
    }

    private fun setupViewModelObservers() {
        // Observe Selected Origins list to update labels
        viewModel.selectedNationalities.observe(viewLifecycleOwner) { list ->
            if (list.isEmpty()) {
                binding.tvSelectedOrigins.text = "All Regions Active"
            } else {
                binding.tvSelectedOrigins.text = list.joinToString(", ")
            }
        }

        // Observe Name Generation outputs
        viewModel.generatedName.observe(viewLifecycleOwner) { name ->
            if (name == null) {
                binding.tvResultName.text = "Tap Generate"
                binding.tvResultMetadata.text = "Select origins and hit the button below."
                binding.tvResultMeaning.text = ""
                binding.layoutActions.visibility = View.INVISIBLE
            } else {
                binding.tvResultName.text = name.fullName
                binding.tvResultMetadata.text = "${name.gender} • ${name.localesUsed.joinToString(", ")} • ${if (name.isProcedural) "Procedural" else "Real"}"
                binding.tvResultMeaning.text = "Meaning: ${name.meaning}"
                binding.layoutActions.visibility = View.VISIBLE
            }
        }

        // Observe Save state (heart/star icons)
        viewModel.isCurrentSaved.observe(viewLifecycleOwner) { isSaved ->
            if (isSaved) {
                binding.btnSaveName.setImageResource(android.R.drawable.btn_star_big_on)
            } else {
                binding.btnSaveName.setImageResource(android.R.drawable.btn_star_big_off)
            }
        }
    }

    private fun copyToClipboard(text: String) {
        val clipboard = requireContext().getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val clip = ClipData.newPlainText("Generated Name", text)
        clipboard.setPrimaryClip(clip)
        Toast.makeText(requireContext(), R.string.copied_toast, Toast.LENGTH_SHORT).show()
    }

    private fun shareNameAsImage(item: GeneratedName) {
        // 1. Create a stylized sharing canvas bitmap
        val width = 800
        val height = 600
        val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)

        // Draw Dark space gradient background
        val backgroundPaint = Paint().apply {
            shader = LinearGradient(
                0f, 0f, width.toFloat(), height.toFloat(),
                Color.parseColor("#090A0F"), Color.parseColor("#12141D"),
                Shader.TileMode.CLAMP
            )
        }
        canvas.drawRect(0f, 0f, width.toFloat(), height.toFloat(), backgroundPaint)

        // Draw glowing cyan accent lines
        val accentPaint = Paint().apply {
            color = Color.parseColor("#00F2FE")
            strokeWidth = 6f
            style = Paint.Style.STROKE
        }
        canvas.drawRoundRect(20f, 20f, width - 20f, height - 20f, 24f, 24f, accentPaint)

        // Text paints
        val namePaint = Paint().apply {
            color = Color.WHITE
            textSize = 52f
            isAntiAlias = true
            textAlign = Paint.Align.CENTER
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
        }

        val metadataPaint = Paint().apply {
            color = Color.parseColor("#A0AEC0")
            textSize = 24f
            isAntiAlias = true
            textAlign = Paint.Align.CENTER
        }

        val meaningPaint = Paint().apply {
            color = Color.parseColor("#00F2FE")
            textSize = 26f
            isAntiAlias = true
            textAlign = Paint.Align.CENTER
            typeface = Typeface.create(Typeface.DEFAULT, Typeface.ITALIC)
        }

        val watermarkPaint = Paint().apply {
            color = Color.parseColor("#4A5568")
            textSize = 18f
            isAntiAlias = true
            textAlign = Paint.Align.CENTER
        }

        // Draw texts
        canvas.drawText(item.fullName, width / 2f, height / 3f, namePaint)
        canvas.drawText(
            "${item.gender}  |  Origin: ${item.localesUsed.joinToString(", ")}  |  ${if (item.isProcedural) "Procedural" else "Real"}",
            width / 2f,
            height / 3f + 60f,
            metadataPaint
        )
        
        // Wrap meaning if too long
        val meaningText = "Meaning: ${item.meaning}"
        if (meaningText.length > 50) {
            val line1 = meaningText.substring(0, 48) + "..."
            canvas.drawText(line1, width / 2f, height / 3f + 160f, meaningPaint)
        } else {
            canvas.drawText(meaningText, width / 2f, height / 3f + 160f, meaningPaint)
        }

        // Draw watermark
        canvas.drawText("Generated by Identity Suite v2", width / 2f, height - 50f, watermarkPaint)

        // 2. Save bitmap to cache directory
        try {
            val cachePath = File(requireContext().cacheDir, "images")
            cachePath.mkdirs()
            val stream = FileOutputStream("$cachePath/shared_name.png")
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, stream)
            stream.close()

            // 3. Share via FileProvider
            val imageFile = File(cachePath, "shared_name.png")
            val contentUri = FileProvider.getUriForFile(
                requireContext(),
                "${requireContext().packageName}.fileprovider",
                imageFile
            )

            if (contentUri != null) {
                val shareIntent = Intent().apply {
                    action = Intent.ACTION_SEND
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    setDataAndType(contentUri, requireContext().contentResolver.getType(contentUri))
                    putExtra(Intent.EXTRA_STREAM, contentUri)
                    type = "image/png"
                }
                startActivity(Intent.createChooser(shareIntent, "Share Name Card"))
            }
        } catch (e: IOException) {
            e.printStackTrace()
            Toast.makeText(requireContext(), "Error generating card image", Toast.LENGTH_SHORT).show()
        }
    }

    override fun onDestroyView() {
        super.onDestroyView()
        _binding = null
    }
}
