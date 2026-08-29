/* ============================================================
   HOUSE OF TENDULKAR'S — CENTRAL SITE CONFIGURATION
   ------------------------------------------------------------
   All restaurant information, image paths, menu data and
   gallery data live here. Edit this file to update the site.
   ============================================================ */

const HOT = {
  /* ---------- BRAND ---------- */
  brand: {
    name: "House of Tendulkar's",
    hindi: "हाउस ऑफ तेंदुलकर'स",
    tagline: "Seafood Restaurant",
    cuisine: "Maharashtrian · Malvani · Coastal",
  },

  /* ---------- CONTACT & LOCATION ---------- */
  contact: {
    phoneDisplay: "077382 27798",
    phoneTel: "tel:07738227798",
    addressLines: [
      "Gala No. 3, Arya Sapphire,",
      "Gharda Circle, opposite KDMC Ground,",
      "Dombivli East, Maharashtra 421203",
    ],
    plusCode: "6482+7V Dombivli East",
    /* Opens Google Maps directions for the exact address above. */
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(
        "House of Tendulkar's, Gala No. 3, Arya Sapphire, Gharda Circle, opposite KDMC Ground, Dombivli East, Maharashtra 421203"
      ),
    /* Public Google Maps listing (reviews / map). */
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("House of Tendulkar's Seafood Restaurant Dombivli East"),
  },

  /* ---------- TRUST ---------- */
  rating: {
    score: "4.6",
    outOf: "5",
    reviews: "1,264",
    source: "Google Reviews",
  },

  /* ---------- IMAGE PATHS (drop-in swap: replace files, keep names) ---------- */
  images: {
    /* Real photographs — when the original files are restored, the
       originals keep these exact names and nothing below changes. */
    logo: "assets/img/logo.jpg?v=2", // official brand logo (images(1).jpeg)
    hero: "assets/img/hero-seafood-spread.webp?v=2", // seafood spread (hero photograph)
    main: "assets/img/main.jpg?v=2", // interior — wooden architecture
    main1: "assets/img/main1.jpg?v=2", // interior — ambience / loft
    exterior: "assets/img/exterior-signboard.png?v=2", // illuminated signboard
    thali: "assets/img/signature-thali.png?v=2", // signature thali photograph
  },

  /* ---------- ABOUT HIGHLIGHTS ---------- */
  aboutHighlights: [
    { title: "Authentic Flavours", text: "Maharashtrian and Malvani classics, prepared the traditional way." },
    { title: "Warm Ambience", text: "Dark wood, warm lamplight and a two-level traditional dining space." },
    { title: "Seafood Specialities", text: "A coastal kitchen devoted to fresh fish, prawns and crab." },
  ],

  /* ---------- EXPERIENCE POINTS ---------- */
  experiencePoints: [
    "Traditional wooden architecture",
    "Warm lighting",
    "Comfortable seating",
    "Elegant dining spaces",
    "Family-friendly atmosphere",
  ],

  /* ---------- SIGNATURE DISHES (names only — no invented details) ---------- */
  signatureDishes: [
    "Surmai Thali",
    "Stuffed Bombil",
    "Prawns Thali",
    "Chicken Thali",
    "Special Mutton Thali",
    "Pomfret Fry",
    "Crab Manchow Soup",
    "Chicken Lollipop",
  ],

  /* ---------- MENU ----------
     Only dishes highlighted by guests and the restaurant listing are
     listed. Empty categories intentionally show “Menu details coming
     soon”. Do NOT invent dishes or prices — add them only when the
     real menu is available. */
  menu: {
    thalis: {
      label: "Thalis",
      note: "Our thalis are the heart of the table — fish, prawn, chicken and mutton, served the traditional way.",
      dishes: ["Surmai Thali", "Prawns Thali", "Chicken Thali", "Special Mutton Thali"],
    },
    seafood: {
      label: "Seafood",
      note: "Fresh coastal catch, prepared Malvani-style.",
      dishes: ["Stuffed Bombil", "Pomfret Fry"],
    },
    chicken: { label: "Chicken", note: "", dishes: [] },
    mutton: { label: "Mutton", note: "", dishes: [] },
    starters: {
      label: "Starters",
      note: "To begin the meal.",
      dishes: ["Chicken Lollipop"],
    },
    soups: {
      label: "Soups",
      note: "",
      dishes: ["Crab Manchow Soup"],
    },
    rice: { label: "Rice & Biryani", note: "", dishes: [] },
    vegetarian: { label: "Vegetarian", note: "", dishes: [] },
    beverages: { label: "Beverages", note: "", dishes: [] },
  },

  /* ---------- GALLERY ----------
     One entry per real photograph. Categories: food / interior / exterior / branding */
  gallery: [
    {
      key: "hero",
      cat: "food",
      ratio: "landscape",
      alt: "House of Tendulkar's seafood spread — thalis, crab, fried fish and coastal sides served on brass",
      caption: "The House of Tendulkar's seafood spread",
    },
    {
      key: "main",
      cat: "interior",
      ratio: "landscape",
      alt: "House of Tendulkar's restaurant interior with carved wooden railings and warm lighting",
      caption: "The ground-floor dining room",
    },
    {
      key: "main1",
      cat: "interior",
      ratio: "portrait",
      alt: "House of Tendulkar's restaurant interior — two-level wooden architecture and comfortable seating",
      caption: "The loft and carved wooden facade",
    },
    {
      key: "thali",
      cat: "food",
      ratio: "portrait",
      alt: "House of Tendulkar's signature thali with idiyappam, papad and chutneys on brass",
      caption: "A signature thali, served on brass",
    },
    {
      key: "exterior",
      cat: "exterior",
      ratio: "square",
      alt: "House of Tendulkar's restaurant exterior with illuminated signboard at Gharda Circle, Dombivli East",
      caption: "Find us at Gharda Circle, Dombivli East",
    },
    {
      key: "logo",
      cat: "branding",
      ratio: "wide",
      alt: "House of Tendulkar's official logo — crab emblem with Devanagari lettering",
      caption: "हाउस ऑफ तेंदुलकर'स — the House of Tendulkar's emblem",
    },
  ],

  /* ---------- REVIEW THEMES ----------
     Paraphrased themes from public Google reviews. No fabricated
     names, quotations, dates or ratings. */
  reviewThemes: [
    { theme: "Good ambience", text: "Guests consistently mention the warm, traditional interiors and the feeling of dining somewhere special." },
    { theme: "Comfortable seating", text: "Spacious, comfortable seating is a recurring highlight — suited to long, relaxed meals." },
    { theme: "Good service", text: "Visitors describe the service as attentive and welcoming, from greeting to the last course." },
    { theme: "Food quality", text: "The food is praised for its authentic taste and consistent preparation across visits." },
    { theme: "Food variety", text: "A wide spread across thalis, seafood, chicken and mutton gives every table plenty to choose from." },
    { theme: "Family dining", text: "A popular choice for family lunches and dinners — hearty portions and a comfortable setting." },
  ],
};
