/**
 * Identity Suite v2 - Core JS Logic
 * Procedural generation engine, temp mail client, mock billing sandbox, and vault manager.
 * Revised version: supports full identity details on free generation with blur teasers,
 * matching username to email, live mailbox syncing, and permanent inbox custody subscriptions.
 */

// Global Name Generator Datasets
const NAMES_DATA = {
  "nordic": {
    "locale": "Nordic",
    "real_names": {
      "male": ["Thor", "Bjorn", "Magnus", "Erik", "Odin", "Gunnar", "Lars", "Anders", "Sven", "Freyr"],
      "female": ["Freya", "Astrid", "Sigrid", "Ingrid", "Saga", "Elin", "Solveig", "Birgitta", "Hilda", "Thyra"],
      "nonbinary": ["Robin", "Alex", "Mika", "Jan", "Kari"]
    },
    "surnames": ["Larsson", "Eriksson", "Andersson", "Nielsen", "Hansen", "Johansen", "Svensson", "Karlsson", "Gustafsson", "Olsen"],
    "procedural_roots": {
      "prefixes": ["Tho", "Bjo", "Mag", "Eri", "Odi", "Gun", "Sol", "Sig", "Ing", "Sve"],
      "middles": ["r", "rn", "nu", "k", "n", "nar", "vei", "ri", "gri", "ns"],
      "suffixes": ["r", "rn", "us", "ik", "in", "ar", "g", "d", "a", "n"]
    },
    "meanings": {
      "Thor": "Thunder (God of Thunder in Norse mythology)",
      "Bjorn": "Bear (Symbol of strength)",
      "Magnus": "Great, mighty (Latin origin)",
      "Freya": "Lady, noble woman (Norse goddess of love/beauty)",
      "Astrid": "Divinely beautiful",
      "Sigrid": "Beautiful victory",
      "Eriksson": "Son of Erik (the ruler)",
      "Solveig": "Sun path, strength of the house"
    }
  },
  "west_african": {
    "locale": "West African",
    "real_names": {
      "male": ["Kwame", "Mamadou", "Aboubacar", "Kofi", "Sekou", "Amadou", "Ousmane", "Ibrahim", "Yao", "Lamine"],
      "female": ["Massandje", "Fatoumata", "Aminata", "Mariam", "Awa", "Kadiatou", "Bintu", "Fanta", "Diallo", "Sira"],
      "nonbinary": ["Sasha", "Alassane", "Nene", "Kele", "Mani"]
    },
    "surnames": ["Traore", "Kone", "Diallo", "Keita", "Diaby", "Coulibaly", "Cisse", "Bamba", "Sow", "Barry"],
    "procedural_roots": {
      "prefixes": ["Mas", "Fat", "Kwa", "Mam", "Amin", "Abou", "Kad", "Sou", "Dia", "Kei"],
      "middles": ["san", "tou", "ma", "do", "wa", "ria", "dia", "ba", "la", "ou"],
      "suffixes": ["dje", "mata", "me", "car", "fi", "kou", "dou", "ta", "lo", "ne"]
    },
    "meanings": {
      "Massandje": "Born of royalty (Regional variation)",
      "Kwame": "Born on Saturday (Akan tradition)",
      "Mamadou": "Praiseworthy (West African variant of Muhammad)",
      "Fatoumata": "One who abstains, pure (Named after Fatima)",
      "Aminata": "Trustworthy, faithful, and honest",
      "Mariam": "Beloved, high-ranked, rebellious (Miriam variant)",
      "Kofi": "Born on Friday (Akan tradition)",
      "Traore": "Leader, pathfinder, guide",
      "Kone": "Wise advisor or spiritual scholar",
      "Diallo": "Bold, courageous, and proud"
    }
  },
  "hispanic": {
    "locale": "Hispanic",
    "real_names": {
      "male": ["Alejandro", "Mateo", "Santiago", "Sebastian", "Diego", "Nicolas", "Carlos", "Luis", "Javier", "Manuel"],
      "female": ["Sofia", "Valentina", "Camila", "Isabella", "Mariana", "Lucia", "Elena", "Gabriela", "Victoria", "Catalina"],
      "nonbinary": ["Cruz", "Angel", "Ariel", "Guadalupe", "Rene"]
    },
    "surnames": ["Rodriguez", "Gonzalez", "Hernandez", "Lopez", "Martinez", "Perez", "Gomez", "Sanchez", "Diaz", "Vasquez"],
    "procedural_roots": {
      "prefixes": ["Ale", "Mat", "San", "Seb", "Die", "Nic", "Sof", "Val", "Cam", "Isa"],
      "middles": ["jan", "te", "tia", "as", "go", "co", "fi", "len", "mi", "bel"],
      "suffixes": ["dro", "o", "go", "tian", "las", "a", "tina", "la", "la", "na"]
    },
    "meanings": {
      "Alejandro": "Defender of mankind (Spanish variant of Alexander)",
      "Mateo": "Gift of God (Spanish form of Matthew)",
      "Santiago": "Saint James (Patron saint of Spain)",
      "Sofia": "Wisdom",
      "Valentina": "Strong, healthy, and brave",
      "Camila": "Young ceremonial attendant",
      "Rodriguez": "Son of Rodrigo (Famous ruler)",
      "Sanchez": "Son of Sancho (Sacred, holy)"
    }
  },
  "east_asian": {
    "locale": "East Asian",
    "real_names": {
      "male": ["Hiroto", "Ren", "Min-jun", "Ji-hun", "Zexuan", "Yifan", "Kaito", "Souta", "Haruto", "Kenji"],
      "female": ["Sakura", "Mei", "Seo-yeon", "Ji-woo", "Xinyi", "Ziyan", "Yua", "Hina", "Aoi", "Yuna"],
      "nonbinary": ["Haru", "Ji-min", "Ren", "Xing", "Hikaru"]
    },
    "surnames": ["Sato", "Suzuki", "Takahashi", "Kim", "Lee", "Park", "Wang", "Li", "Zhang", "Chen"],
    "procedural_roots": {
      "prefixes": ["Hir", "Ka", "Sou", "Har", "Ken", "Sak", "Se", "Ji", "Xin", "Zi"],
      "middles": ["o", "i", "u", "to", "ta", "ku", "o", "yi", "ya", "mi"],
      "suffixes": ["to", "to", "ta", "to", "ji", "ra", "yeon", "woo", "yi", "yan"]
    },
    "meanings": {
      "Hiroto": "Great flight, vast support (Japanese origin)",
      "Ren": "Lotus, love (East Asian origin)",
      "Min-jun": "Quick-witted, handsome, gentle",
      "Sakura": "Cherry blossom (Symbol of renewal)",
      "Mei": "Beautiful, plum blossom",
      "Sato": "Helpful wisteria (Common Japanese surname)",
      "Kim": "Gold, metal (Common Korean surname)",
      "Chen": "Morning, vast, state"
    }
  },
  "creole_french": {
    "locale": "Creole French",
    "real_names": {
      "male": ["Cordrique", "Jean-Marie", "Dieudonne", "Luc", "Jocelyn", "Frantz", "Maxime", "Toussaint", "Kenson", "Rodney"],
      "female": ["Fabienne", "Elodie", "Katia", "Yolande", "Nathalie", "Clermise", "Marise", "Roseline", "Widline", "Myrlande"],
      "nonbinary": ["Claude", "Dominique", "Rene", "Valery", "Dany"]
    },
    "surnames": ["Pierre", "Jean", "Baptiste", "Augustin", "Hyppolite", "Destine", "Francois", "Charles", "Chery", "Joseph"],
    "procedural_roots": {
      "prefixes": ["Cord", "Dieu", "Joc", "Ken", "Fab", "Nat", "Ros", "Cler", "Myr", "Tou"],
      "middles": ["dri", "don", "e", "bi", "ha", "li", "se", "lan", "sa", "jo"],
      "suffixes": ["que", "ne", "ne", "son", "enne", "die", "se", "de", "aint", "ette"]
    },
    "meanings": {
      "Cordrique": "Hyper-unique blend of Cord and Rique (French-Creole)",
      "Dieudonne": "Gift of God (French Creole tradition)",
      "Fabienne": "Bean grower, prosperous helper",
      "Toussaint": "All Saints' Day (Symbol of liberation)",
      "Elodie": "Foreign riches, flower of the valley",
      "Pierre": "Solid rock, foundation of strength",
      "Chery": "Beloved, dear, cherished one",
      "Kenson": "Fair son, helper of the clan",
      "Destine": "Fate, chosen path of greatness"
    }
  },
  "american_census": {
    "locale": "American (US Census)",
    "real_names": {
      "male": ["John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Christopher", "Daniel", "Matthew", "Anthony", "Mark", "Donald", "Steven", "Paul", "Andrew", "Joshua", "Kenneth", "Kevin", "Brian", "George", "Timothy", "Ronald", "Edward", "Jason", "Jeffrey", "Gary", "Ryan"],
      "female": ["Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen", "Lisa", "Nancy", "Betty", "Sandra", "Margaret", "Ashley", "Kimberly", "Emily", "Donna", "Michelle", "Dorothy", "Carol", "Amanda", "Melissa", "Deborah", "Stephanie", "Rebecca", "Sharon", "Laura"],
      "nonbinary": ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Robin", "Skyler", "Pat", "Jamie", "Kelly", "Rowan", "Avery", "Peyton", "Riley", "Quinn", "Emerson", "Finley", "Dallas", "Dakota", "Hayden"]
    },
    "surnames": ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"],
    "procedural_roots": {
      "prefixes": ["Mc", "O'", "Fitz", "De", "Al", "Mac", "Van", "St.", "La", "Du"],
      "middles": ["al", "on", "in", "an", "er", "el", "ar", "or", "en", "is"],
      "suffixes": ["son", "smith", "man", "field", "wood", "ton", "berg", "shaw", "dale", "well"]
    },
    "meanings": {
      "Smith": "Occupational name for a metal worker or blacksmith",
      "Johnson": "Patronymic name meaning Son of John (God is gracious)",
      "Williams": "Patronymic name meaning Son of William (Resolute protector)",
      "Brown": "Descriptive name referring to brown hair, complexion, or clothing",
      "Jones": "Patronymic name meaning Son of John (Gracious gift of God)",
      "Garcia": "Patronymic name of Basque origin meaning Son of the Brave",
      "Miller": "Occupational name for someone who worked in a grain mill",
      "Davis": "Patronymic name meaning Son of David (Beloved)",
      "Rodriguez": "Patronymic name meaning Son of Rodrigo (Famous ruler)",
      "Martinez": "Patronymic name meaning Son of Martin (Of Mars, warlike)",
      "Hernandez": "Patronymic name meaning Son of Hernando (Bold voyager)",
      "Lopez": "Patronymic name meaning Son of Lope (Wolf)",
      "Gonzalez": "Patronymic name meaning Son of Gonzalo (Battle elf)"
    }
  },
  "american_places": {
    "locale": "US Cities & Places",
    "real_names": {
      "male": ["Abbeville", "Adamsville", "Addison", "Akron", "Alabaster", "Albertville", "Alexander City", "Alexandria", "Aliceville", "Andalusia", "Anniston", "Arab", "Ardmore", "Argo", "Ariton", "Arley", "Ashford", "Ashland", "Ashville", "Athens", "Atmore", "Attalla", "Auburn", "Autaugaville", "Avon", "Babbie", "Baileyton", "Banks", "Bay Minette", "Bayou La Batre", "Bear Creek", "Beatrice", "Beaverton", "Belk", "Benton", "Berry", "Bessemer", "Billingsley", "Birmingham"],
      "female": ["Abbeville", "Adamsville", "Addison", "Akron", "Alabaster", "Albertville", "Alexander City", "Alexandria", "Aliceville", "Andalusia", "Anniston", "Arab", "Ardmore", "Argo", "Ariton", "Arley", "Ashford", "Ashland", "Ashville", "Athens", "Atmore", "Attalla", "Auburn", "Autaugaville", "Avon", "Babbie", "Baileyton", "Banks", "Bay Minette", "Bayou La Batre", "Bear Creek", "Beatrice", "Beaverton", "Belk", "Benton", "Berry", "Bessemer", "Billingsley", "Birmingham"],
      "nonbinary": ["Abbeville", "Adamsville", "Addison", "Akron", "Alabaster", "Albertville", "Alexander City", "Alexandria", "Aliceville", "Andalusia", "Anniston", "Arab", "Ardmore", "Argo", "Ariton", "Arley", "Ashford", "Ashland", "Ashville", "Athens", "Atmore", "Attalla", "Auburn", "Autaugaville", "Avon", "Babbie", "Baileyton", "Banks", "Bay Minette", "Bayou La Batre", "Bear Creek", "Beatrice", "Beaverton", "Belk", "Benton", "Berry", "Bessemer", "Billingsley", "Birmingham"]
    },
    "surnames": ["City", "Town", "Heights", "Valley", "Springs", "Falls", "Creek", "Junction", "River", "Lake", "Mountain"],
    "procedural_roots": {
      "prefixes": ["North", "South", "East", "West", "New", "Old", "Mount", "Fort", "Port", "Lake", "Oak", "Pine", "Cedar", "Glen"],
      "middles": ["field", "wood", "ston", "land", "ford", "port", "ton", "burg", "boro", "ville", "creek", "brook"],
      "suffixes": [" Springs", " Valley", " Falls", " Creek", " River", " Junction", " Center", " Lake", " Mountain", " City"]
    },
    "meanings": {
      "Abbeville": "Place name referring to Abbots Town / Abbots Estate",
      "Birmingham": "Place name referring to the Homestead of Beorma's People",
      "Anniston": "US Place name derived from Annie's Town",
      "Auburn": "Place name meaning moderately brown or reddish-brown woodland",
      "Alabaster": "Place name referring to the white translucent gypsum mineral quarries",
      "Alexandria": "Place name meaning Defender of Men, named after Alexander",
      "Bessemer": "Named after Henry Bessemer, inventor of the steel manufacturing process"
    }
  }
};

// State Variables (Mimics LiveData & ViewModel State)
let selectedGender = "surprise me";
let selectedNationalities = []; // Empty means "All Regions Active"
let uniquenessVal = 0.3;
let selectedEra = "Modern";
let selectedVibe = null;

let currentGeneratedName = null;
let savedNamesList = [];
let isPremiumUnlocked = false;

// Temp Email States
let emailAddress = null;
let sidToken = null;
let emailTimerSeconds = 20 * 60; // 20 minutes countdown
let emailTimerInterval = null;
let emailPollingInterval = null;
let inboxList = [];
let isMailboxSandbox = false;
let isEmailPermanent = false; // Custody upgrade

// Elements caching
const elements = {
  // Navigation
  navHomeBtn: document.getElementById("nav-home"),
  navVaultBtn: document.getElementById("nav-vault"),
  navPremiumBtn: document.getElementById("nav-premium"),
  tabHome: document.getElementById("tab-home"),
  tabVault: document.getElementById("tab-vault"),
  tabPremium: document.getElementById("tab-premium"),

  // Home Tab Inputs
  genderBtns: document.querySelectorAll("#tab-home .segment-btn"),
  originsBtn: document.getElementById("btn-select-origins"),
  selectedOriginsLabel: document.getElementById("tv-selected-origins"),
  sliderUniqueness: document.getElementById("slider-uniqueness"),
  uniquenessValueLabel: document.getElementById("uniqueness-value"),
  selectEra: document.getElementById("select-era"),
  vibeChips: document.querySelectorAll("#tab-home .chip-btn"),
  btnGenerate: document.getElementById("btn-generate"),
  
  // Results UI
  resultCard: document.getElementById("result-card"),
  resultName: document.getElementById("tv-result-name"),
  resultMetadata: document.getElementById("tv-result-metadata"),
  resultMeaning: document.getElementById("tv-result-meaning"),
  btnSaveName: document.getElementById("btn-save-name"),
  btnCopyName: document.getElementById("btn-copy-name"),
  btnShareName: document.getElementById("btn-share-name"),

  // Result Identity Teasers (Free mode blurred details panel)
  teaserCard: document.getElementById("result-identity-teaser"),
  teaserLockOverlay: document.getElementById("teaser-lock-overlay"),
  tvTeaserDob: document.getElementById("tv-teaser-dob"),
  tvTeaserAddress: document.getElementById("tv-teaser-address"),
  tvTeaserPhone: document.getElementById("tv-teaser-phone"),
  tvTeaserSsn: document.getElementById("tv-teaser-ssn"),
  tvTeaserMother: document.getElementById("tv-teaser-mother"),
  tvTeaserQuestion: document.getElementById("tv-teaser-question"),
  tvTeaserAnswer: document.getElementById("tv-teaser-answer"),
  tvTeaserUsername: document.getElementById("tv-teaser-username"),
  tvTeaserEmail: document.getElementById("tv-teaser-email"),
  tvTeaserJob: document.getElementById("tv-teaser-job"),
  tvTeaserCompany: document.getElementById("tv-teaser-company"),
  tvTeaserCardNum: document.getElementById("tv-teaser-cardnum"),
  tvTeaserCardBrand: document.getElementById("tv-teaser-cardbrand"),
  tvTeaserCardExp: document.getElementById("tv-teaser-cardexp"),
  tvTeaserCardCvv: document.getElementById("tv-teaser-cardcvv"),
  tvTeaserPhysical: document.getElementById("tv-teaser-physical"),
  btnTeaserSyncEmail: document.getElementById("btn-teaser-sync-email"),
  btnTeaserCustody: document.getElementById("btn-teaser-custody"),

  // Vault Tab
  vaultEmptyState: document.getElementById("vault-empty-state"),
  vaultListContainer: document.getElementById("vault-list-container"),
  vaultSavedList: document.getElementById("vault-saved-list"),
  searchVault: document.getElementById("search-vault"),
  btnClearVault: document.getElementById("btn-clear-vault"),

  // Premium Tab (Paywall vs Workspace)
  layoutPaywall: document.getElementById("layout-paywall"),
  layoutWorkspace: document.getElementById("layout-workspace"),
  btnUnlockPremium: document.getElementById("btn-unlock-premium"),
  btnDevUnlock: document.getElementById("btn-dev-unlock"),
  btnDevLock: document.getElementById("btn-dev-lock"),
  btnWorkspaceLock: document.getElementById("btn-workspace-lock"),

  // Premium Identity Generator (Dashboard tab representation)
  btnGenerateFullIdentity: document.getElementById("btn-generate-full-identity"),
  tvFullDob: document.getElementById("tv-full-dob"),
  tvFullAddress: document.getElementById("tv-full-address"),
  tvFullPhone: document.getElementById("tv-full-phone"),
  tvFullSsn: document.getElementById("tv-full-ssn"),
  tvFullMother: document.getElementById("tv-full-mother"),
  tvFullQuestion: document.getElementById("tv-full-question"),
  tvFullAnswer: document.getElementById("tv-full-answer"),
  tvFullUsername: document.getElementById("tv-full-username"),
  tvFullEmail: document.getElementById("tv-full-email"),
  tvFullJob: document.getElementById("tv-full-job"),
  tvFullCompany: document.getElementById("tv-full-company"),
  tvFullCard: document.getElementById("tv-full-card"),
  tvFullPhysical: document.getElementById("tv-full-physical"),
  btnCopyDob: document.getElementById("btn-copy-dob"),
  btnCopyAddress: document.getElementById("btn-copy-address"),
  btnCopyPhone: document.getElementById("btn-copy-phone"),
  btnCopySsn: document.getElementById("btn-copy-ssn"),

  // Bulk Exporter
  btnBulkExport: document.getElementById("btn-bulk-export"),

  // Temp Email Client
  tvTempEmailAddress: document.getElementById("tv-temp-email-address"),
  btnCopyTempEmail: document.getElementById("btn-copy-temp-email"),
  btnRefreshInbox: document.getElementById("btn-refresh-inbox"),
  btnResetEmail: document.getElementById("btn-reset-email"),
  tvCountdown: document.getElementById("tv-countdown"),
  inboxListElement: document.getElementById("inbox-list"),
  btnSimulateEmail: document.getElementById("btn-simulate-email"),
  btnMailboxKeep: document.getElementById("btn-mailbox-keep"),

  // Modals & Dialogs
  originsDialog: document.getElementById("origins-dialog"),
  dialogOriginsList: document.getElementById("dialog-origins-list"),
  btnDialogOriginsDone: document.getElementById("btn-dialog-origins-done"),
  searchOriginInput: document.getElementById("search-origin"),
  
  clearConfirmDialog: document.getElementById("clear-confirm-dialog"),
  btnConfirmClearAll: document.getElementById("btn-confirm-clear-all"),
  btnCancelClearAll: document.getElementById("btn-cancel-clear-all"),

  emailViewDialog: document.getElementById("email-view-dialog"),
  tvDialogSubject: document.getElementById("tv-dialog-subject"),
  tvDialogSender: document.getElementById("tv-dialog-sender"),
  tvDialogBody: document.getElementById("tv-dialog-body"),
  codeAlertContainer: document.getElementById("code-alert-container"),
  extractedCodeBadge: document.getElementById("extracted-code-badge"),
  btnCloseEmailDialog: document.getElementById("btn-close-email-dialog"),

  // Custody Upgrade Dialog
  custodyDialog: document.getElementById("custody-dialog"),
  btnConfirmCustody: document.getElementById("btn-confirm-custody"),
  btnCancelCustody: document.getElementById("btn-cancel-custody"),

  // Toast Container
  toastContainer: document.getElementById("toast-container")
};

/* -------------------------------------------------------------
 * NameEngine & Identity Compiler Logic
 * ------------------------------------------------------------- */
class NameEngine {
  constructor() {
    this.datasets = NAMES_DATA;
  }

  getAvailableLocales() {
    return Object.values(this.datasets).map(d => d.locale);
  }

  generate(genders, nationalities, uniqueness) {
    const activeGenders = (!genders || genders.length === 0 || genders.includes("surprise me"))
      ? ["male", "female", "nonbinary"]
      : genders.map(g => g.toLowerCase());

    const activeLocales = (!nationalities || nationalities.length === 0)
      ? Object.values(this.datasets)
      : nationalities.map(n => {
          return Object.values(this.datasets).find(d => d.locale.toLowerCase() === n.toLowerCase());
        }).filter(Boolean);

    if (activeLocales.length === 0) {
      throw new Error("No loaded regional name databases found.");
    }

    const selectedGender = activeGenders[Math.floor(Math.random() * activeGenders.length)];
    const randomLocale = activeLocales[Math.floor(Math.random() * activeLocales.length)];

    const isProcedural = Math.random() < uniqueness;

    let firstName = "";
    let meaning = "";

    if (isProcedural) {
      const roots = randomLocale.procedural_roots;
      const prefix = roots.prefixes[Math.floor(Math.random() * roots.prefixes.length)] || "";
      const middle = roots.middles[Math.floor(Math.random() * roots.middles.length)] || "";
      const suffix = roots.suffixes[Math.floor(Math.random() * roots.suffixes.length)] || "";

      const rawName = (prefix + middle + suffix).toLowerCase();
      firstName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
      meaning = `Procedural blend of traditional ${randomLocale.locale} roots.`;
    } else {
      const namesList = selectedGender === "male"
        ? randomLocale.real_names.male
        : selectedGender === "female"
          ? randomLocale.real_names.female
          : randomLocale.real_names.nonbinary;

      firstName = namesList[Math.floor(Math.random() * namesList.length)] || "Unknown";
      meaning = randomLocale.meanings[firstName] || `Traditional name of ${randomLocale.locale} origin.`;
    }

    const surnameLocale = activeLocales[Math.floor(Math.random() * activeLocales.length)];
    const lastName = surnameLocale.surnames[Math.floor(Math.random() * surnameLocale.surnames.length)] || "Smith";

    const fullName = `${firstName} ${lastName}`;
    const genderFormatted = selectedGender.charAt(0).toUpperCase() + selectedGender.slice(1);

    return {
      fullName: fullName,
      firstName: firstName,
      lastName: lastName,
      gender: genderFormatted,
      localesUsed: activeLocales.map(d => d.locale),
      meaning: meaning,
      isProcedural: isProcedural
    };
  }
}

const engine = new NameEngine();

// Compiles a complete secondary profile (Mother's maiden name, security Q/A, occupation, mock finance, username/email)
function compileFullIdentity(firstName, lastName, localesUsed) {
  // 1. DOB (Age 18 - 85)
  const age = Math.floor(Math.random() * (85 - 18 + 1)) + 18;
  const birthYear = 2026 - age;
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
  const dob = `${birthYear}-${month}-${day} (Age ${age})`;

  // 2. Address
  const houseNum = Math.floor(Math.random() * 9900) + 100;
  const street = ["Main St", "Maple Ave", "Oak Rd", "Pine Ln", "Washington Blvd", "Broadway", "Cedar St", "Sunset Blvd"][Math.floor(Math.random() * 8)];
  const city = ["Chicago", "Phoenix", "Philadelphia", "Houston", "San Diego", "Austin", "New York", "San Francisco"][Math.floor(Math.random() * 8)];
  const state = ["IL", "AZ", "PA", "TX", "CA", "TX", "NY", "CA"][Math.floor(Math.random() * 8)];
  const zip = String(Math.floor(Math.random() * 90000) + 10000);
  const address = `${houseNum} ${street}, ${city}, ${state} ${zip}`;

  // 3. Phone
  const area = Math.floor(Math.random() * 800) + 200;
  const phone = `+1 (${area}) 555-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`;

  // 4. SSN
  const ssn = `${String(Math.floor(Math.random() * 800) + 100).padStart(3, '0')}-${String(Math.floor(Math.random() * 90) + 10).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`;

  // 5. Mother's Maiden Name (Pulled from surnames of active locales)
  let activeLocales = (localesUsed || []).map(loc => {
    return Object.values(NAMES_DATA).find(d => d.locale === loc);
  }).filter(Boolean);
  if (activeLocales.length === 0) activeLocales = Object.values(NAMES_DATA);
  const randomLocale = activeLocales[Math.floor(Math.random() * activeLocales.length)];
  const mothersMaidenName = randomLocale.surnames[Math.floor(Math.random() * randomLocale.surnames.length)] || "Smith";

  // 6. Security Questions & Answers
  const questionsList = [
    { q: "What was the name of your first pet?", a: ["Rocky", "Buddy", "Luna", "Max", "Bella", "Daisy", "Charlie", "Buster", "Coco"] },
    { q: "In what city did your parents meet?", a: ["Chicago", "Phoenix", "Philadelphia", "Houston", "San Diego", "Austin", "New York", "Boston", "Seattle"] },
    { q: "What was the name of your elementary school?", a: ["Oakridge Primary", "Pinecrest Elementary", "Washington School", "Lincoln Academy", "Hillside School", "Valley View"] },
    { q: "What was your first car's make and model?", a: ["Toyota Corolla", "Honda Civic", "Ford Focus", "Nissan Sentra", "Chevrolet Impala", "Subaru Outback", "Jeep Cherokee"] },
    { q: "What is your mother's middle name?", a: ["Marie", "Rose", "Elizabeth", "Grace", "Ann", "Louise", "Jane", "Catherine", "Margaret"] }
  ];
  const qObj = questionsList[Math.floor(Math.random() * questionsList.length)];
  const securityQuestion = qObj.q;
  const securityAnswer = qObj.a[Math.floor(Math.random() * qObj.a.length)];

  // 7. Online Profile (Matched Username & Email)
  const randomNum = Math.floor(Math.random() * 90) + 10;
  const rawUsername = `${firstName.charAt(0)}_${lastName}`.toLowerCase().replace(/[^a-z0-9_]/g, "");
  const username = `${rawUsername}${randomNum}`;
  const email = `${username}@guerrillamail.com`;

  // 8. Employment Profile
  const occupation = ["Software Architect", "Clinical Coordinator", "Financial Analyst", "Data Scientist", "Project Manager", "Account Executive", "UX Designer", "HR Consultant", "Operations Director", "Mechanical Engineer", "Systems Administrator", "Cybersecurity Specialist", "Public Relations Manager", "Art Director"][Math.floor(Math.random() * 14)];
  const company = ["Vanguard Innovations", "Apex Corp", "CloudWave Solutions", "Innovate Labs", "Zenith Solutions", "Nova Global", "Pied Piper", "Globex Corporation", "Initech LLC", "Cyberdyne Systems", "Tyrell Corp", "Hooli Inc"][Math.floor(Math.random() * 12)];

  // 9. Financial Profile
  const cardBrand = ["Visa", "Mastercard", "American Express", "Discover"][Math.floor(Math.random() * 4)];
  let cardNum = "";
  let cvv = "";
  if (cardBrand === "Visa") {
    cardNum = "4" + Array.from({length: 15}, () => Math.floor(Math.random() * 10)).join("");
    cvv = String(Math.floor(Math.random() * 900) + 100);
  } else if (cardBrand === "Mastercard") {
    cardNum = "5" + (Math.floor(Math.random() * 5) + 1) + Array.from({length: 14}, () => Math.floor(Math.random() * 10)).join("");
    cvv = String(Math.floor(Math.random() * 900) + 100);
  } else if (cardBrand === "American Express") {
    cardNum = "3" + (Math.random() < 0.5 ? "4" : "7") + Array.from({length: 13}, () => Math.floor(Math.random() * 10)).join("");
    cvv = String(Math.floor(Math.random() * 9000) + 1000);
  } else {
    cardNum = "6011" + Array.from({length: 12}, () => Math.floor(Math.random() * 10)).join("");
    cvv = String(Math.floor(Math.random() * 900) + 100);
  }
  const cardNumFormatted = cardNum.replace(/(.{4})/g, '$1 ').trim();
  const expMonth = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const expYear = Math.floor(Math.random() * 6) + 27; // Exp 2027 to 2032
  const cardExp = `${expMonth}/${expYear}`;

  // 10. Physical parameters
  const heightFeet = Math.floor(Math.random() * 2) + 5; // 5 or 6 feet
  const heightInches = Math.floor(Math.random() * 12);
  const heightCm = Math.round((heightFeet * 12 + heightInches) * 2.54);
  const height = `${heightFeet}'${heightInches}" (${heightCm} cm)`;

  const weightLbs = Math.floor(Math.random() * 130) + 110; // 110 to 240 lbs
  const weightKg = Math.round(weightLbs * 0.453592);
  const weight = `${weightLbs} lbs (${weightKg} kg)`;

  const bloodType = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"][Math.floor(Math.random() * 8)];

  return {
    dob,
    address,
    phone,
    ssn,
    mothersMaidenName,
    securityQuestion,
    securityAnswer,
    username,
    email,
    occupation,
    company,
    cardBrand,
    cardNum: cardNumFormatted,
    cardExp,
    cardCvv: cvv,
    height,
    weight,
    bloodType
  };
}

/* -------------------------------------------------------------
 * Storage & State Management
 * ------------------------------------------------------------- */
function initAppState() {
  // Load Saved Names
  const saved = localStorage.getItem("identity_suite_vault");
  if (saved) {
    try {
      savedNamesList = JSON.parse(saved);
    } catch (e) {
      savedNamesList = [];
    }
  }

  // Load Premium States
  isPremiumUnlocked = localStorage.getItem("identity_suite_premium") === "true";
  isEmailPermanent = localStorage.getItem("identity_suite_email_permanent") === "true";
  
  updatePremiumStateUI();

  // Setup Available Origins Checkboxes in Dialog
  renderOriginsList();
  
  // Set initial labels
  updateSelectedOriginsLabel();
  elements.uniquenessValueLabel.textContent = `${Math.round(uniquenessVal * 100)}%`;
}

function updatePremiumStateUI() {
  localStorage.setItem("identity_suite_premium", isPremiumUnlocked);
  localStorage.setItem("identity_suite_email_permanent", isEmailPermanent);

  if (isPremiumUnlocked) {
    elements.layoutPaywall.style.display = "none";
    elements.layoutWorkspace.style.display = "block";
    elements.navPremiumBtn.classList.add("unlocked");
    if (elements.teaserLockOverlay) elements.teaserLockOverlay.style.display = "none";
    
    // Remove blur filters from results
    const blurredElements = document.querySelectorAll(".blur-teaser");
    blurredElements.forEach(el => el.classList.remove("blur-teaser"));
    
    // Show premium-specific actions in Teaser
    if (elements.btnTeaserSyncEmail) elements.btnTeaserSyncEmail.style.display = "flex";
    if (elements.btnTeaserCustody) elements.btnTeaserCustody.style.display = "flex";

    startTempEmailSession();
  } else {
    elements.layoutPaywall.style.display = "flex";
    elements.layoutWorkspace.style.display = "none";
    elements.navPremiumBtn.classList.remove("unlocked");
    if (elements.teaserLockOverlay) elements.teaserLockOverlay.style.display = "flex";
    
    // Add back blur filters
    const blurables = document.querySelectorAll(".teaser-val");
    blurables.forEach(el => el.classList.add("blur-teaser"));
    
    // Hide premium actions in Teaser
    if (elements.btnTeaserSyncEmail) elements.btnTeaserSyncEmail.style.display = "none";
    if (elements.btnTeaserCustody) elements.btnTeaserCustody.style.display = "none";

    stopTempEmailSession();
  }

  // Re-draw result teaser view with correct styling
  if (currentGeneratedName) {
    displayGeneratedResult(currentGeneratedName);
  }
}

function showToast(message) {
  elements.toastContainer.textContent = message;
  elements.toastContainer.classList.add("visible");
  setTimeout(() => {
    elements.toastContainer.classList.remove("visible");
  }, 2200);
}

function copyToClipboard(text) {
  if (!isPremiumUnlocked) {
    showToast("🔓 Unlock Premium to access features");
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showToast("Copied to clipboard!");
  }).catch(() => {
    showToast("Failed to copy");
  });
}

/* -------------------------------------------------------------
 * Tab Navigation
 * ------------------------------------------------------------- */
function switchTab(targetTabId) {
  const tabs = [
    { button: elements.navHomeBtn, content: elements.tabHome },
    { button: elements.navVaultBtn, content: elements.tabVault },
    { button: elements.navPremiumBtn, content: elements.tabPremium }
  ];

  tabs.forEach(tab => {
    if (tab.content.id === targetTabId) {
      tab.button.classList.add("active");
      tab.content.classList.add("active");
    } else {
      tab.button.classList.remove("active");
      tab.content.classList.remove("active");
    }
  });

  if (targetTabId === "tab-vault") {
    renderVaultList();
  }
}

elements.navHomeBtn.addEventListener("click", () => switchTab("tab-home"));
elements.navVaultBtn.addEventListener("click", () => switchTab("tab-vault"));
elements.navPremiumBtn.addEventListener("click", () => switchTab("tab-premium"));

/* -------------------------------------------------------------
 * Home Tab Controls & Logic
 * ------------------------------------------------------------- */

// Gender Toggle Segments
elements.genderBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    elements.genderBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedGender = btn.getAttribute("data-gender");
  });
});

// Slider updates
elements.sliderUniqueness.addEventListener("input", (e) => {
  uniquenessVal = parseFloat(e.target.value);
  elements.uniquenessValueLabel.textContent = `${Math.round(uniquenessVal * 100)}%`;
});

// Era selector
elements.selectEra.addEventListener("change", (e) => {
  selectedEra = e.target.value;
});

// Vibe selection
elements.vibeChips.forEach(chip => {
  chip.addEventListener("click", () => {
    const wasActive = chip.classList.contains("active");
    elements.vibeChips.forEach(c => c.classList.remove("active"));
    if (wasActive) {
      selectedVibe = null;
    } else {
      chip.classList.add("active");
      selectedVibe = chip.getAttribute("data-vibe");
    }
  });
});

// Name Generation
function generateName() {
  const genders = [selectedGender];
  const nationalities = selectedNationalities;
  const uniqueness = uniquenessVal;

  try {
    let nameResult = engine.generate(genders, nationalities, uniqueness);
    
    // Vibe filter check (up to 5 retries)
    if (selectedVibe) {
      const vibeLower = selectedVibe.toLowerCase();
      let retries = 0;
      while (retries < 5) {
        const isShort = vibeLower === "short" && nameResult.firstName.length > 5;
        const isLong = vibeLower === "elegant" && nameResult.firstName.length < 7;
        
        if (isShort || isLong) {
          nameResult = engine.generate(genders, nationalities, uniqueness);
          retries++;
        } else {
          break;
        }
      }
    }

    // compile ALL premium details regardless of tier (critical requirement!)
    const details = compileFullIdentity(nameResult.firstName, nameResult.lastName, nameResult.localesUsed);

    // Merge into one complete generated profile object
    currentGeneratedName = {
      ...nameResult,
      details: details
    };

    displayGeneratedResult(currentGeneratedName);
  } catch (error) {
    showToast(error.message);
  }
}

elements.btnGenerate.addEventListener("click", generateName);

function displayGeneratedResult(profile) {
  elements.resultName.textContent = profile.fullName;
  
  const regionsJoined = profile.localesUsed.join(", ");
  const typeText = profile.isProcedural ? "Procedural" : "Real";
  const typeClass = profile.isProcedural ? "procedural" : "real";
  
  elements.resultMetadata.innerHTML = `
    <span class="meta-badge">${profile.gender}</span>
    <span class="meta-badge">${regionsJoined}</span>
    <span class="meta-badge ${typeClass}">${typeText}</span>
  `;
  
  elements.resultMeaning.innerHTML = `Meaning: <em>${profile.meaning}</em>`;
  
  // Save heart button star styling
  elements.btnSaveName.classList.remove("saved");
  const isSaved = savedNamesList.some(n => n.fullName === profile.fullName);
  if (isSaved) {
    elements.btnSaveName.classList.add("saved");
  }

  // Populate teaser fields
  elements.tvTeaserDob.textContent = profile.details.dob;
  elements.tvTeaserAddress.textContent = profile.details.address;
  elements.tvTeaserPhone.textContent = profile.details.phone;
  elements.tvTeaserSsn.textContent = profile.details.ssn;
  elements.tvTeaserMother.textContent = profile.details.mothersMaidenName;
  elements.tvTeaserQuestion.textContent = profile.details.securityQuestion;
  elements.tvTeaserAnswer.textContent = profile.details.securityAnswer;
  elements.tvTeaserUsername.textContent = profile.details.username;
  elements.tvTeaserEmail.textContent = profile.details.email;
  elements.tvTeaserJob.textContent = profile.details.occupation;
  elements.tvTeaserCompany.textContent = profile.details.company;
  elements.tvTeaserCardBrand.textContent = profile.details.cardBrand;
  elements.tvTeaserCardNum.textContent = profile.details.cardNum;
  elements.tvTeaserCardExp.textContent = profile.details.cardExp;
  elements.tvTeaserCardCvv.textContent = profile.details.cardCvv;
  elements.tvTeaserPhysical.textContent = `${profile.details.height}  |  ${profile.details.weight}  |  Blood: ${profile.details.bloodType}`;

  // Hide or display origins, meaning, and parameters based on developer/premium status
  if (isPremiumUnlocked) {
    elements.resultMetadata.style.display = "flex";
    elements.resultMeaning.style.display = "block";
    elements.teaserCard.style.display = "block";
    elements.teaserLockOverlay.style.display = "none";
    if (elements.btnTeaserSyncEmail) elements.btnTeaserSyncEmail.style.display = "flex";
    if (elements.btnTeaserCustody) elements.btnTeaserCustody.style.display = "flex";
  } else {
    elements.resultMetadata.style.display = "none";
    elements.resultMeaning.style.display = "none";
    elements.teaserCard.style.display = "none";
    elements.teaserLockOverlay.style.display = "flex";
    if (elements.btnTeaserSyncEmail) elements.btnTeaserSyncEmail.style.display = "none";
    if (elements.btnTeaserCustody) elements.btnTeaserCustody.style.display = "none";
  }

  elements.resultCard.classList.add("visible");
}

// Result Action: Save name & ALL details to log vault
function saveCurrentName() {
  if (!currentGeneratedName) return;

  const existsIndex = savedNamesList.findIndex(n => n.fullName === currentGeneratedName.fullName);
  if (existsIndex > -1) {
    savedNamesList.splice(existsIndex, 1);
    elements.btnSaveName.classList.remove("saved");
    showToast("Name removed from Vault");
  } else {
    // Save full object state including compilation log details
    const itemToSave = {
      id: Date.now(),
      fullName: currentGeneratedName.fullName,
      firstName: currentGeneratedName.firstName,
      lastName: currentGeneratedName.lastName,
      gender: currentGeneratedName.gender,
      origin: currentGeneratedName.localesUsed.join(", "),
      meaning: currentGeneratedName.meaning,
      isProcedural: currentGeneratedName.isProcedural,
      timestamp: Date.now(),
      details: currentGeneratedName.details // saves ALL details to log regardless of lock state
    };
    savedNamesList.unshift(itemToSave);
    elements.btnSaveName.classList.add("saved");
    showToast("Identity logged & saved to Vault");
  }
  
  localStorage.setItem("identity_suite_vault", JSON.stringify(savedNamesList));
}
elements.btnSaveName.addEventListener("click", saveCurrentName);

// Result Action: Copy
elements.btnCopyName.addEventListener("click", () => {
  if (currentGeneratedName) {
    copyToClipboard(currentGeneratedName.fullName);
  }
});

// Result Action: Download Styled Canvas card PNG
function shareNameAsImage() {
  if (!currentGeneratedName) return;
  
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");
  
  const grad = ctx.createLinearGradient(0, 0, 800, 600);
  grad.addColorStop(0, "#090A0F");
  grad.addColorStop(1, "#12141D");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 600);
  
  ctx.strokeStyle = "#00F2FE";
  ctx.lineWidth = 6;
  ctx.shadowColor = "#00F2FE";
  ctx.shadowBlur = 15;
  
  ctx.beginPath();
  const radius = 24;
  const x = 20;
  const y = 20;
  const w = 760;
  const h = 560;
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.stroke();
  
  ctx.shadowBlur = 0;
  
  ctx.fillStyle = "#4A5568";
  ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Identity Suite v2", 400, 50);
  
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 52px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(currentGeneratedName.fullName, 400, 180);
  
  if (isPremiumUnlocked) {
    const typeLabel = currentGeneratedName.isProcedural ? "Procedural" : "Real";
    const regionsJoined = currentGeneratedName.localesUsed.join(", ");
    ctx.fillStyle = "#A0AEC0";
    ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${currentGeneratedName.gender}  |  Origin: ${regionsJoined}  |  Type: ${typeLabel}`, 400, 240);
    
    // Meaning
    ctx.fillStyle = "#00F2FE";
    ctx.font = "italic 26px 'Plus Jakarta Sans', sans-serif";
    const meaningText = `Meaning: ${currentGeneratedName.meaning}`;
    if (meaningText.length > 50) {
      ctx.fillText(meaningText.substring(0, 48) + "...", 400, 310);
    } else {
      ctx.fillText(meaningText, 400, 310);
    }

    // Draw some key identity mock details (DOB / Username / Company)
    ctx.fillStyle = "#A0AEC0";
    ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("COMPILED PARAMETERS", 400, 380);

    ctx.fillStyle = "#E2E8F0";
    ctx.font = "500 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`DOB: ${currentGeneratedName.details.dob}    SSN: ${currentGeneratedName.details.ssn}`, 400, 420);
    ctx.fillText(`Username: ${currentGeneratedName.details.username}    Email: ${currentGeneratedName.details.email}`, 400, 460);
    ctx.fillText(`Company: ${currentGeneratedName.details.company}    Job: ${currentGeneratedName.details.occupation}`, 400, 500);
  } else {
    ctx.fillStyle = "#FFB700";
    ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("🔓 UNLOCK PREMIUM SUITE TO ACCESS ALL DETAILS", 400, 320);
  }
  
  ctx.fillStyle = "#4A5568";
  ctx.font = "18px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("Generated in Sandbox Mode", 400, 550);
  
  try {
    const dataURL = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    const filename = `${currentGeneratedName.fullName.replace(/\s+/g, "_")}_identity_card.png`;
    link.download = filename;
    link.href = dataURL;
    link.click();
    showToast("Downloaded Name Card Image!");
  } catch (err) {
    showToast("Error generating image card");
  }
}
elements.btnShareName.addEventListener("click", shareNameAsImage);

/* -------------------------------------------------------------
 * Origins Modal Dialog Logic
 * ------------------------------------------------------------- */
function renderOriginsList() {
  const container = elements.dialogOriginsList;
  if (!container) return;
  
  container.innerHTML = "";
  
  Object.keys(NAMES_DATA).forEach(key => {
    const data = NAMES_DATA[key];
    const isChecked = selectedNationalities.includes(data.locale);
    
    const div = document.createElement("div");
    div.className = `origin-checkbox-item ${isChecked ? 'checked' : ''}`;
    div.setAttribute("data-locale", data.locale);
    
    let flag = "🌍";
    if (key === "nordic") flag = "🇸🇪";
    else if (key === "west_african") flag = "🇬🇭";
    else if (key === "hispanic") flag = "🇪🇸";
    else if (key === "east_asian") flag = "🇯🇵";
    else if (key === "creole_french") flag = "🇭🇹";
    else if (key === "american_census") flag = "🇺🇸";
    else if (key === "american_places") flag = "🏙️";
    
    div.innerHTML = `
      <div class="origin-meta">
        <span class="origin-flag">${flag}</span>
        <span class="origin-name">${data.locale}</span>
      </div>
      <div class="custom-checkbox-visual">
        <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      </div>
    `;
    
    div.addEventListener("click", () => {
      const idx = selectedNationalities.indexOf(data.locale);
      if (idx > -1) {
        selectedNationalities.splice(idx, 1);
        div.classList.remove("checked");
      } else {
        selectedNationalities.push(data.locale);
        div.classList.add("checked");
      }
    });
    
    container.appendChild(div);
  });
}

function updateSelectedOriginsLabel() {
  if (selectedNationalities.length === 0) {
    elements.selectedOriginsLabel.textContent = "All Regions Active";
  } else if (selectedNationalities.length === 1) {
    elements.selectedOriginsLabel.textContent = selectedNationalities[0];
  } else {
    elements.selectedOriginsLabel.textContent = `${selectedNationalities.length} Regions Selected`;
  }
}

elements.originsBtn.addEventListener("click", () => {
  renderOriginsList();
  elements.searchOriginInput.value = "";
  elements.originsDialog.showModal();
});
elements.btnDialogOriginsDone.addEventListener("click", () => {
  updateSelectedOriginsLabel();
  elements.originsDialog.close();
});
elements.searchOriginInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const items = elements.dialogOriginsList.querySelectorAll(".origin-checkbox-item");
  items.forEach(item => {
    const name = item.querySelector(".origin-name").textContent.toLowerCase();
    item.style.display = name.includes(query) ? "flex" : "none";
  });
});

/* -------------------------------------------------------------
 * Vault Tab Manager
 * ------------------------------------------------------------- */
function renderVaultList() {
  elements.vaultSavedList.innerHTML = "";
  const query = elements.searchVault.value.toLowerCase().trim();
  
  const filtered = savedNamesList.filter(item => {
    if (!query) return true;
    return item.fullName.toLowerCase().includes(query) ||
           item.gender.toLowerCase().includes(query) ||
           item.origin.toLowerCase().includes(query);
  });
  
  if (filtered.length === 0) {
    elements.vaultEmptyState.style.display = "block";
    elements.vaultListContainer.style.display = "none";
    elements.btnClearVault.style.display = "none";
  } else {
    elements.vaultEmptyState.style.display = "none";
    elements.vaultListContainer.style.display = "block";
    elements.btnClearVault.style.display = "block";
    
    filtered.forEach(item => {
      const card = document.createElement("div");
      card.className = "saved-item-card card";
      
      const typeText = item.isProcedural ? "Procedural" : "Real";
      const typeClass = item.isProcedural ? "procedural" : "real";
      
      const details = item.details || compileFullIdentity(item.fullName.split(" ")[0], item.fullName.split(" ")[1] || "Smith", item.origin.split(", "));
      
      const metadataStyle = isPremiumUnlocked ? "margin-bottom: 8px;" : "margin-bottom: 8px; display: none;";
      const meaningStyle = isPremiumUnlocked ? "margin-bottom: 12px;" : "margin-bottom: 12px; display: none;";
      const gridStyle = isPremiumUnlocked ? "position: relative; overflow: hidden; border-radius: var(--border-radius-md); border: 1px solid var(--border-light); margin-bottom: 15px;" : "display: none;";

      card.innerHTML = `
        <div class="saved-item-title-row">
          <div class="saved-item-name">${item.fullName}</div>
          <button class="btn-delete-saved" title="Delete name">
            <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
        
        <div class="result-metadata" style="${metadataStyle}">
          <span class="meta-badge">${item.gender}</span>
          <span class="meta-badge">${item.origin}</span>
          <span class="meta-badge ${typeClass}">${typeText}</span>
        </div>
        
        <div class="saved-item-meaning" style="${meaningStyle}">Meaning: ${item.meaning}</div>

        <!-- logged details details grid -->
        <div class="vault-details-grid-wrapper" style="${gridStyle}">
          <div class="identity-grid" style="grid-template-columns: 1fr 1fr; gap: 4px; padding: 6px; background: rgba(0,0,0,0.15);">
            <div style="padding: 4px 8px;">
              <div class="field-label" style="font-size: 0.6rem;">DOB</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem;">${details.dob}</span>
            </div>
            <div style="padding: 4px 8px;">
              <div class="field-label" style="font-size: 0.6rem;">SSN</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem;">${details.ssn}</span>
            </div>
            <div style="padding: 4px 8px; grid-column: span 2;">
              <div class="field-label" style="font-size: 0.6rem;">Address</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem;">${details.address}</span>
            </div>
            <div style="padding: 4px 8px; grid-column: span 2;">
              <div class="field-label" style="font-size: 0.6rem;">Online Profile</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem; font-family: var(--font-mono);">${details.email}</span>
            </div>
            <div style="padding: 4px 8px;">
              <div class="field-label" style="font-size: 0.6rem;">Mother's Maiden Name</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem;">${details.mothersMaidenName}</span>
            </div>
            <div style="padding: 4px 8px;">
              <div class="field-label" style="font-size: 0.6rem;">Blood Type</div>
              <span class="field-value teaser-val" style="font-size: 0.8rem;">${details.bloodType}</span>
            </div>
          </div>
        </div>

        <div class="saved-item-actions">
          <button class="saved-action-btn btn-copy-saved">
            <svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
            Copy Name
          </button>
          <button class="saved-action-btn btn-share-saved">
            <svg viewBox="0 0 24 24"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
            Download Card
          </button>
        </div>
      `;
      
      // Event Wireups
      card.querySelector(".btn-delete-saved").addEventListener("click", () => deleteSavedName(item.id));
      card.querySelector(".btn-copy-saved").addEventListener("click", () => copyToClipboard(item.fullName));
      card.querySelector(".btn-share-saved").addEventListener("click", () => {
        currentGeneratedName = {
          fullName: item.fullName,
          firstName: item.firstName,
          lastName: item.lastName,
          gender: item.gender,
          localesUsed: item.origin.split(", "),
          meaning: item.meaning,
          isProcedural: item.isProcedural,
          details: details
        };
        shareNameAsImage();
      });
      
      elements.vaultSavedList.appendChild(card);
    });
  }
}

function deleteSavedName(id) {
  savedNamesList = savedNamesList.filter(n => n.id !== id);
  localStorage.setItem("identity_suite_vault", JSON.stringify(savedNamesList));
  renderVaultList();
  showToast("Identity log deleted");
  if (currentGeneratedName) {
    const isSaved = savedNamesList.some(n => n.fullName === currentGeneratedName.fullName);
    if (!isSaved) elements.btnSaveName.classList.remove("saved");
  }
}

elements.searchVault.addEventListener("input", renderVaultList);

// Clear All Vault
elements.btnClearVault.addEventListener("click", () => elements.clearConfirmDialog.showModal());
elements.btnConfirmClearAll.addEventListener("click", () => {
  savedNamesList = [];
  localStorage.setItem("identity_suite_vault", JSON.stringify(savedNamesList));
  renderVaultList();
  elements.btnSaveName.classList.remove("saved");
  elements.clearConfirmDialog.close();
  showToast("Vault logs cleared");
});
elements.btnCancelClearAll.addEventListener("click", () => elements.clearConfirmDialog.close());

/* -------------------------------------------------------------
 * Premium Billing Toggles
 * ------------------------------------------------------------- */
elements.btnUnlockPremium.addEventListener("click", () => {
  showToast("Connecting to Google Play client...");
  setTimeout(() => {
    isPremiumUnlocked = true;
    updatePremiumStateUI();
    showToast("Sandbox Unlock Completed!");
  }, 1000);
});

elements.btnDevUnlock.addEventListener("click", () => {
  isPremiumUnlocked = true;
  updatePremiumStateUI();
  showToast("Premium Status Unlocked");
});
elements.btnDevLock.addEventListener("click", () => {
  isPremiumUnlocked = false;
  isEmailPermanent = false;
  updatePremiumStateUI();
  showToast("Premium Status Revoked");
});
elements.btnWorkspaceLock.addEventListener("click", () => {
  isPremiumUnlocked = false;
  isEmailPermanent = false;
  updatePremiumStateUI();
  showToast("Paywall locked");
});

/* -------------------------------------------------------------
 * Premium Workspace: Feature 1 - Full Identity Generator
 * ------------------------------------------------------------- */
elements.btnGenerateFullIdentity.addEventListener("click", () => {
  if (!currentGeneratedName) {
    showToast("Generate a name on the Home tab first!");
    switchTab("tab-home");
    return;
  }
  
  // Re-compile or populate from current generated name card
  const profile = currentGeneratedName;
  elements.tvFullDob.textContent = profile.details.dob;
  elements.tvFullAddress.textContent = profile.details.address;
  elements.tvFullPhone.textContent = profile.details.phone;
  elements.tvFullSsn.textContent = profile.details.ssn;
  elements.tvFullMother.textContent = profile.details.mothersMaidenName;
  elements.tvFullQuestion.textContent = profile.details.securityQuestion;
  elements.tvFullAnswer.textContent = profile.details.securityAnswer;
  elements.tvFullUsername.textContent = profile.details.username;
  elements.tvFullEmail.textContent = profile.details.email;
  elements.tvFullJob.textContent = profile.details.occupation;
  elements.tvFullCompany.textContent = profile.details.company;
  elements.tvFullCard.textContent = `${profile.details.cardBrand} : ${profile.details.cardNum} (Exp: ${profile.details.cardExp} CVV: ${profile.details.cardCvv})`;
  elements.tvFullPhysical.textContent = `${profile.details.height}  |  Weight: ${profile.details.weight}  |  Blood: ${profile.details.bloodType}`;

  showToast("Full identity dashboard parameters compiled!");
});

elements.btnCopyDob.addEventListener("click", () => copyToClipboard(elements.tvFullDob.textContent));
elements.btnCopyAddress.addEventListener("click", () => copyToClipboard(elements.tvFullAddress.textContent));
elements.btnCopyPhone.addEventListener("click", () => copyToClipboard(elements.tvFullPhone.textContent));
elements.btnCopySsn.addEventListener("click", () => copyToClipboard(elements.tvFullSsn.textContent));

/* -------------------------------------------------------------
 * Premium Workspace: Feature 2 - Bulk 100x Complete Exporter
 * ------------------------------------------------------------- */
elements.btnBulkExport.addEventListener("click", () => {
  const genders = [selectedGender];
  const nationalities = selectedNationalities;
  const uniqueness = uniquenessVal;

  const csvRows = [];
  // CSV Headers containing attributes (excluding Name Origin Region, Meaning, and Type details)
  csvRows.push("First Name,Last Name,Full Name,Gender,DOB,Address,Phone,SSN,Mother's Maiden Name,Security Question,Security Answer,Username,Email,Occupation,Company,Credit Card Brand,Credit Card Number,Credit Card Exp,Credit Card CVV,Height,Weight,Blood Type");

  // Compile 100 completely unique identities
  for (let i = 1; i <= 100; i++) {
    try {
      const nameRes = engine.generate(genders, nationalities, uniqueness);
      const details = compileFullIdentity(nameRes.firstName, nameRes.lastName, nameRes.localesUsed);

      const esc = (val) => `"${(val || "").toString().replace(/"/g, '""')}"`;
      
      csvRows.push([
        esc(nameRes.firstName),
        esc(nameRes.lastName),
        esc(nameRes.fullName),
        esc(nameRes.gender),
        esc(details.dob),
        esc(details.address),
        esc(details.phone),
        esc(details.ssn),
        esc(details.mothersMaidenName),
        esc(details.securityQuestion),
        esc(details.securityAnswer),
        esc(details.username),
        esc(details.email),
        esc(details.occupation),
        esc(details.company),
        esc(details.cardBrand),
        esc(details.cardNum),
        esc(details.cardExp),
        esc(details.cardCvv),
        esc(details.height),
        esc(details.weight),
        esc(details.bloodType)
      ].join(","));
    } catch (err) {
      // Skip on localized error
    }
  }

  // Trigger CSV Download
  try {
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "identities_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Bulk spreadsheet (100 complete identities) exported!");
  } catch (err) {
    showToast("CSV generation failed");
  }
});

/* -------------------------------------------------------------
 * Premium Workspace: Feature 3 - Temp Email Client & Custody Sync
 * ------------------------------------------------------------- */
function startTempEmailSession() {
  if (emailTimerInterval) clearInterval(emailTimerInterval);
  if (emailPollingInterval) clearInterval(emailPollingInterval);

  emailTimerSeconds = 20 * 60;
  inboxList = [];
  renderInboxList();
  
  elements.tvTempEmailAddress.textContent = "Generating...";
  updateTimerUI();

  // Try standard Guerrilla Mail API
  fetch("https://api.guerrillamail.com/ajax.php?f=get_email_address&ip_user=127.0.0.1&agent=Web_NameGeneratorV2")
    .then(r => r.json())
    .then(data => {
      isMailboxSandbox = false;
      emailAddress = data.email_addr;
      sidToken = data.sid_token;
      
      elements.tvTempEmailAddress.textContent = emailAddress;
      if (elements.btnSimulateEmail) elements.btnSimulateEmail.style.display = "none";
      
      startEmailTimer();
      startInboxPolling();
    })
    .catch(() => {
      // CORS Fallback: Activate Sandbox
      isMailboxSandbox = true;
      
      // If we already have a generated username prefix, match email prefix directly!
      const prefix = currentGeneratedName ? currentGeneratedName.details.username : `dev-sandbox-${Math.random().toString(36).substring(2, 8)}`;
      emailAddress = `${prefix}@guerrillamail.com`;
      sidToken = "sandbox-token-" + Date.now();
      
      elements.tvTempEmailAddress.textContent = `${emailAddress} (Sandbox)`;
      if (elements.btnSimulateEmail) elements.btnSimulateEmail.style.display = "flex";
      
      startEmailTimer();
      startInboxPolling();
      
      simulateIncomingEmail({
        subject: "Welcome to Identity Suite Sandbox Inbox",
        sender: "identity-suite@rosebudgrove.com",
        body: "Hello! This is a mock Sandbox email address. Since client-side CORS policies prevent direct calls to Guerrilla Mail, we have activated this local sandbox simulator.\n\nClick 'Simulate Incoming Verification Email' inside the email dashboard to test the regex verification code highlighter (e.g. codes like 47820 or 98213)!"
      });
    });
}

// Sync current generated username as active temporary mailbox prefix
function syncActiveMailboxPrefix() {
  if (!currentGeneratedName) {
    showToast("Generate a name on the Home tab first!");
    return;
  }
  
  const desiredPrefix = currentGeneratedName.details.username;
  showToast(`Syncing active mailbox to ${desiredPrefix}...`);

  if (isMailboxSandbox) {
    // Sandbox sync: simply update variables
    emailAddress = `${desiredPrefix}@guerrillamail.com`;
    elements.tvTempEmailAddress.textContent = `${emailAddress} (Sandbox)`;
    showToast("Sandbox active mailbox prefix synced!");
    return;
  }

  // Real API sync (uses set_email_user parameter)
  fetch(`https://api.guerrillamail.com/ajax.php?f=set_email_user&email_user=${desiredPrefix}&sid_token=${sidToken}&ip_user=127.0.0.1&agent=Web_NameGeneratorV2`)
    .then(r => r.json())
    .then(data => {
      emailAddress = data.email_addr;
      elements.tvTempEmailAddress.textContent = emailAddress;
      showToast("Live active temp email synced successfully!");
      refreshInbox(false);
    })
    .catch(() => {
      showToast("CORS blocked sync. Emulating prefix sync.");
      // Fallback sandbox transition
      isMailboxSandbox = true;
      emailAddress = `${desiredPrefix}@guerrillamail.com`;
      elements.tvTempEmailAddress.textContent = `${emailAddress} (Sandbox)`;
      if (elements.btnSimulateEmail) elements.btnSimulateEmail.style.display = "flex";
    });
}

// Attach listener to Result card teaser email action triggers
if (elements.btnTeaserSyncEmail) {
  elements.btnTeaserSyncEmail.addEventListener("click", () => {
    syncActiveMailboxPrefix();
    switchTab("tab-premium");
  });
}

// Pay-to-Keep Email address custody subscription modal trigger
function openCustodyModal() {
  if (!isPremiumUnlocked) return;
  elements.custodyDialog.showModal();
}

if (elements.btnTeaserCustody) {
  elements.btnTeaserCustody.addEventListener("click", openCustodyModal);
}
if (elements.btnMailboxKeep) {
  elements.btnMailboxKeep.addEventListener("click", openCustodyModal);
}

// Dialog buttons for custody
elements.btnConfirmCustody.addEventListener("click", () => {
  isEmailPermanent = true;
  localStorage.setItem("identity_suite_email_permanent", "true");
  updateTimerUI();
  elements.custodyDialog.close();
  showToast("👑 Permanent Custody activated!");
});
elements.btnCancelCustody.addEventListener("click", () => {
  elements.custodyDialog.close();
});

function stopTempEmailSession() {
  if (emailTimerInterval) clearInterval(emailTimerInterval);
  if (emailPollingInterval) clearInterval(emailPollingInterval);
  emailAddress = null;
  sidToken = null;
  inboxList = [];
  elements.tvTempEmailAddress.textContent = "Closed";
  elements.tvCountdown.textContent = "20:00";
}

function updateTimerUI() {
  if (isEmailPermanent) {
    elements.tvCountdown.textContent = "👑 Permanent Inbox Active (No Expiry)";
    elements.tvCountdown.style.color = "var(--accent-green)";
  } else {
    elements.tvCountdown.style.color = "#ff4b4b";
    const minutes = Math.floor(emailTimerSeconds / 60);
    const seconds = emailTimerSeconds % 60;
    elements.tvCountdown.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
}

function startEmailTimer() {
  emailTimerInterval = setInterval(() => {
    if (isEmailPermanent) {
      updateTimerUI();
      return;
    }

    emailTimerSeconds--;
    if (emailTimerSeconds <= 0) {
      clearInterval(emailTimerInterval);
      elements.tvCountdown.textContent = "Expired";
      elements.tvCountdown.style.color = "#ff4b4b";
      elements.tvTempEmailAddress.textContent = "Mailbox Expired";
      stopTempEmailSession();
      showToast("Mailbox expired. Please request new prefix.");
      return;
    }
    
    updateTimerUI();
  }, 1000);
}

function startInboxPolling() {
  emailPollingInterval = setInterval(() => {
    refreshInbox(true);
  }, 15000);
}

function refreshInbox(silent = false) {
  if (isMailboxSandbox) {
    if (!silent) showToast("Inbox synchronized (Sandbox)");
    return;
  }

  if (!sidToken) return;

  fetch(`https://api.guerrillamail.com/ajax.php?f=check_email&seq=0&sid_token=${sidToken}&ip_user=127.0.0.1&agent=Web_NameGeneratorV2`)
    .then(r => r.json())
    .then(data => {
      inboxList = data.list.map(item => ({
        mail_id: item.mail_id,
        mail_from: item.mail_from,
        mail_subject: item.mail_subject,
        mail_excerpt: item.mail_excerpt,
        mail_timestamp: parseInt(item.mail_timestamp),
        mail_body: null
      }));
      renderInboxList();
      if (!silent) showToast("Inbox updated!");
    })
    .catch(() => {
      if (!silent) showToast("API Sync failed");
    });
}

function renderInboxList() {
  elements.inboxListElement.innerHTML = "";
  if (inboxList.length === 0) {
    elements.inboxListElement.innerHTML = `<div class="empty-inbox-state">Mailbox empty. Awaiting verification logs...</div>`;
    return;
  }
  
  inboxList.forEach(item => {
    const div = document.createElement("div");
    div.className = "inbox-item";
    
    const date = new Date(item.mail_timestamp * 1000);
    const timeFormatted = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    div.innerHTML = `
      <div class="inbox-item-header">
        <span class="inbox-item-sender">${item.mail_from}</span>
        <span class="inbox-item-time">${timeFormatted}</span>
      </div>
      <div class="inbox-item-subject">${item.mail_subject}</div>
      <div class="inbox-item-excerpt">${item.mail_excerpt}</div>
    `;
    
    div.addEventListener("click", () => {
      loadAndDisplayEmail(item);
    });
    
    elements.inboxListElement.appendChild(div);
  });
}

function loadAndDisplayEmail(item) {
  if (isMailboxSandbox) {
    displayEmailViewer(item);
    return;
  }
  
  showToast("Retrieving content...");
  fetch(`https://api.guerrillamail.com/ajax.php?f=fetch_email&email_id=${item.mail_id}&sid_token=${sidToken}&ip_user=127.0.0.1&agent=Web_NameGeneratorV2`)
    .then(r => r.json())
    .then(data => {
      item.mail_body = data.mail_body;
      displayEmailViewer(item);
    })
    .catch(() => {
      showToast("Failed to retrieve email content");
    });
}

function displayEmailViewer(email) {
  elements.tvDialogSubject.textContent = email.mail_subject;
  elements.tvDialogSender.textContent = `From: ${email.mail_from}`;
  
  const rawBody = (email.mail_body || "").replace(/<[^>]*>/g, "");
  elements.tvDialogBody.textContent = rawBody;
  
  // Advanced regex scan for 4-8 digit verification codes
  const codePattern = /\b\d{4,8}\b/;
  const match = rawBody.match(codePattern);
  
  if (match) {
    const code = match[0];
    elements.codeAlertContainer.style.display = "flex";
    elements.extractedCodeBadge.textContent = code;
    elements.extractedCodeBadge.onclick = () => {
      copyToClipboard(code);
    };
  } else {
    elements.codeAlertContainer.style.display = "none";
  }
  
  elements.emailViewDialog.showModal();
}

elements.btnCopyTempEmail.addEventListener("click", () => {
  if (emailAddress && emailAddress !== "Generating...") {
    copyToClipboard(emailAddress);
  }
});
elements.btnRefreshInbox.addEventListener("click", () => refreshInbox(false));
elements.btnResetEmail.addEventListener("click", () => {
  startTempEmailSession();
  showToast("New mailbox requested");
});
elements.btnCloseEmailDialog.addEventListener("click", () => elements.emailViewDialog.close());

/* -------------------------------------------------------------
 * Sandbox Email Simulator Trigger
 * ------------------------------------------------------------- */
function simulateIncomingEmail(mockData) {
  const code = Math.floor(Math.random() * (99999 - 10000 + 1)) + 10000;
  
  const services = [
    { sender: "security@google.com", name: "Google Security", subject: "Google Login Verification Code" },
    { sender: "no-reply@discord.com", name: "Discord Support", subject: "Verify your Discord Account login" },
    { sender: "noreply@steampowered.com", name: "Steam Guard", subject: "Your Steam Guard Access Code" },
    { sender: "admin@crypto-vault.io", name: "CryptoVault Admin", subject: "Withdrawal Authorization Code Required" }
  ];
  
  const srv = services[Math.floor(Math.random() * services.length)];
  
  const finalSender = mockData ? mockData.sender : srv.sender;
  const finalSubject = mockData ? mockData.subject : `${srv.subject}: ${code}`;
  const finalBody = mockData ? mockData.body : `Hello! A request was made to authenticate your session from a new browser.

Please use the following verification code to proceed:
------------------------------------------
CODE: ${code}
------------------------------------------

If you did not request this code, security teams recommend changing your password immediately.

Yours,
The ${srv.name} Dev team.`;

  const item = {
    mail_id: "sandbox-id-" + Math.random().toString(36).substr(2, 9),
    mail_from: finalSender,
    mail_subject: finalSubject,
    mail_excerpt: finalBody.substring(0, 50) + "...",
    mail_timestamp: Math.floor(Date.now() / 1000),
    mail_body: finalBody
  };

  inboxList.unshift(item);
  renderInboxList();
  showToast("⚡ New email received in Sandbox!");
}

elements.btnSimulateEmail.addEventListener("click", () => {
  simulateIncomingEmail();
});

// Initialize on Load
window.addEventListener("DOMContentLoaded", initAppState);
