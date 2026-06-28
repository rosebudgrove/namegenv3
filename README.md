# NameGenerator-v2 (Android App)

A premium, highly advanced procedural name and identity generator Android application written in Kotlin, architected with MVVM pattern (ViewModel, LiveData, Room Database), and styled with Material Design 3.

---

## Architecture & Tech Stack

- **UI Layer**: Single Activity architecture using Fragment-based navigation (`NavHostFragment`, `BottomNavigationView`).
- **MVVM Pattern**: View states are managed via `ViewModel` and exposed via `LiveData` to fragments to ensure configuration-change safety.
- **Data Persistence**: Local `Room Database` stores liked names and metadata securely.
- **Billing**: Integrated with **Google Play Billing Library v6.2.0** supporting a one-time unlock product.
- **Networking**: `Retrofit` and `OkHttp` communicate asynchronously via Kotlin Coroutines to Guerrilla Mail servers.
- **Security**: Local purchase authorization flags are persisted inside `EncryptedSharedPreferences`.

---

## Core Logic: The Name Engine

The `NameEngine` loads name datasets from `/assets/names/` into memory dynamically:
1. **West African** (`names_west_african.json`)
2. **Creole French** (`names_creole_french.json`)
3. **Nordic** (`names_nordic.json`)
4. **Hispanic** (`names_hispanic.json`)
5. **East Asian** (`names_east_asian.json`)

### Dual-Method Name Assembly
- **Traditional Names (Low Uniqueness)**: Pulls directly from the `real_names` gender tables and queries the matching item from the local meanings registry.
- **Procedural Names (High Uniqueness)**: Combines randomized prefixes, middles, and suffixes from the selected locales' `procedural_roots` keys.
- **Vibe Filtering**: Intercepts generated names to satisfy length constraints (e.g. `Short`) or phonetic lengths (e.g. `Elegant`).

---

## Google Play Billing Configuration

### Product Setup
- **Product Type**: In-App Product (One-time purchase / Lifetime access).
- **Product ID**: `premium_identity_unlock`.
- **Price**: `$4.99`.

### How to configure on Play Console:
1. Open the [Google Play Console](https://play.google.com/console).
2. Navigate to your app -> **Monetize** -> **In-app products**.
3. Click **Create product**.
4. Set **Product ID** to `premium_identity_unlock`.
5. Enter a name and description (e.g. "Unlock Premium Identity Tools").
6. Set the price to `$4.99` and click **Save** and **Activate**.

---

## Local Sandbox Billing Testing

For development environments running in emulators without active Google Play accounts:
1. **Mock Sandbox Controls**: Located on the **Premium** screen.
2. Clicking **[Dev Sandbox Unlock]** triggers a mock purchase, updating `EncryptedSharedPreferences` and unlocking all pro features immediately.
3. Clicking **Lock** clears local states, resetting the paywall for validation checks.

---

## Unlocked Premium Features

1. **Full Identity Generator**
   - Unlocks full generator parameters creating DOB, full physical address, random phone numbers, and SSN formats.
2. **Bulk Exporter**
   - Generates 100 random names with active parameters and outputs them directly as a standard `.csv` file.
   - Automatically prompts the Android Share Sheet to share the CSV via email, chat, or drive.
3. **Guerrilla Mail Client**
   - Retrofit client queries Guerrilla Mail endpoints.
   - In-app recycler displays incoming emails.
   - Background loops poll for new mails every 15 seconds.
   - 20-minute countdown visual timer.
   - Regex-based verification code scanner captures and highlights numeric codes from incoming bodies.
