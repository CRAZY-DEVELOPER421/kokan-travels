const L = (n: string) => `/images/${n}`;
const px = (id: number, w = 1100) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const WA_NUMBER = "919999999999"; // replace with the real KokanGhar WhatsApp number
export const EMERGENCY = "+91 99999 99999";

let waNumber = WA_NUMBER;
/** Called when the admin-managed WhatsApp number loads from the backend. */
export const setWaNumber = (n?: string) => {
  const digits = (n ?? "").replace(/\D/g, "");
  if (digits.length >= 10) waNumber = digits.length === 10 ? "91" + digits : digits;
};
export const waLink = (text: string) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

export const IMG = {
  hero: L("hero-house.jpg"),
  night: L("courtyard-night.jpg"),
  veranda: L("stay-veranda.jpg"),
  chulha: L("chulha-kitchen.jpg"),
  aaji: L("aaji.jpg"),
  fisherman: L("fisherman.jpg"),
  solkadhi: L("solkadhi.jpg"),
  temple: L("temple.jpg"),
  village: L("village-aerial.jpg"),
  sea: L("sea-hodi.jpg"),
  tiledHouse: px(35289099, 1400),
  palms: px(36222318),
  palmsRiver: px(12564750),
  palmGrove: px(34059975),
  paddyRain: px(32928919),
  paddyFarmer: px(13061059),
  paddyWoman: px(20212135),
  oxen: px(11583062),
  bullockCart: px(1583571),
  fishingSunset: px(39574635),
  boatsPalm: px(17111245),
  mango: px(28939331),
  mangoCart: px(37614596, 800),
  cookOutdoor: px(8380203),
  cookHut: px(11347737),
  cookStove: px(14596422),
  cookParatha: px(11011089),
};

/* ---- Image overrides: the admin panel can replace any IMG slot (stored in the database) ---- */
let overrides: Record<string, string> = {};
export const setImageOverrides = (o: unknown) => {
  overrides = o && typeof o === "object" ? (o as Record<string, string>) : {};
};
const SLOT_BY_URL = new Map(Object.entries(IMG).map(([slot, url]) => [url, slot]));
/** Resolve a built-in image URL to the admin-chosen replacement, if any. */
export const img = (url: string) => {
  const slot = SLOT_BY_URL.get(url);
  const v = slot ? overrides[slot] : undefined;
  return typeof v === "string" && v ? v : url;
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Experiences", href: "/experiences" },
  { label: "3-Day Itinerary", href: "/itinerary" },
  { label: "Stay & Food", href: "/stay-food" },
  { label: "Gallery", href: "/gallery" },
  { label: "Plan Trip", href: "/plan" },
  { label: "Contact", href: "/contact" },
];

/* ---------- Experiences ---------- */
export const EXPERIENCES = [
  { e: "🏡", mr: "कौलारू घर", en: "Tiled-roof home", line: "उंबरठ्यावर पाऊल ठेवलं की घराला तुमचं नाव कळतं.", img: IMG.tiledHouse, pos: "center" },
  { e: "🌾", mr: "शेती", en: "Farming", line: "चिखलात पाय, मनात शांतता.", img: IMG.paddyFarmer, pos: "center" },
  { e: "🌴", mr: "नारळ-सुपारीच्या बागा", en: "Coconut & supari groves", line: "माडांच्या सावलीत दुपार हळूच मोठी होते.", img: IMG.palms, pos: "center" },
  { e: "🐄", mr: "गाय-बैल", en: "Cows & bullocks", line: "गोठ्यातली सकाळ, दूध, घंटा आणि माया.", img: IMG.oxen, pos: "center" },
  { e: "🎣", mr: "मासेमारी", en: "Fishing", line: "जाळं टाकताना समुद्र काहीतरी सांगतो.", img: IMG.fishingSunset, pos: "center" },
  { e: "🍛", mr: "चुलीवरचं जेवण", en: "Chulha cooking", line: "धुराचा वास आणि भाकरीची ऊब.", img: IMG.chulha, pos: "center" },
  { e: "🌊", mr: "समुद्र", en: "The sea", line: "लाटा रोज तीच गोष्ट नव्याने सांगतात.", img: IMG.sea, pos: "center" },
  { e: "🛶", mr: "होडी", en: "Hodi ride", line: "नावाड्याच्या वल्ह्यासोबत वेळ संथ होतो.", img: IMG.boatsPalm, pos: "center" },
  { e: "🛕", mr: "मंदिरं", en: "Village temples", line: "घंटेचा आवाज, दगडी दीपमाळ आणि शांत संध्याकाळ.", img: IMG.temple, pos: "center" },
  { e: "🎭", mr: "दशावतार", en: "Dashavatar", line: "रात्र चढते… आणि रंगमंच जिवंत होतो.", img: IMG.night, pos: "20% 50%" },
  { e: "🎶", mr: "भजन", en: "Bhajan", line: "टाळ-मृदंगाच्या तालावर गाव एक होतं.", img: IMG.veranda, pos: "center" },
  { e: "🔥", mr: "शेकोटी", en: "Shekoti", line: "ठिणग्या वर जातात, गप्पा खाली उतरतात.", img: IMG.night, pos: "70% 60%" },
  { e: "👵", mr: "आजीच्या गप्पा", en: "Aaji's stories", line: "कथा संपत नाहीत… फक्त रात्र होते.", img: IMG.aaji, pos: "center 30%" },
  { e: "🌿", mr: "रानभेरी", en: "Forest walk", line: "रानात पावलोपावली एक नवी गोष्ट.", img: IMG.palmGrove, pos: "center" },
];

/* ---------- 3 Days ---------- */
export type DayItem = { e: string; mr: string; en?: string };
export const DAYS: {
  n: string;
  mr: string;
  en: string;
  theme: string;
  img: string;
  img2: string;
  items: DayItem[];
}[] = [
  {
    n: "01",
    mr: "घरात या.",
    en: "Come home.",
    theme: "Warm afternoon to golden evening",
    img: IMG.veranda,
    img2: IMG.cookOutdoor,
    items: [
      { e: "🚗", mr: "आगमन", en: "Arrival" },
      { e: "🪔", mr: "आरती", en: "Aarti at the doorstep" },
      { e: "💐", mr: "नैसर्गिक फुलांचा गुच्छ", en: "Natural flower bouquet" },
      { e: "🍹", mr: "कोकम / लिंबू सरबत", en: "Kokum / lemon sharbat" },
      { e: "🏡", mr: "पारंपरिक घर", en: "Meet your traditional house" },
      { e: "🍚", mr: "गावरान जेवण", en: "Local lunch" },
      { e: "🚶", mr: "गावात फेरफटका", en: "Village walk" },
      { e: "🌴", mr: "नारळ-सुपारीची बाग", en: "Coconut & supari plantation" },
      { e: "🌱", mr: "शेतीचा अनुभव", en: "Farm experience" },
      { e: "🛕", mr: "मंदिर", en: "Temple visit" },
      { e: "🌇", mr: "सूर्यास्त", en: "Sunset" },
      { e: "🔥", mr: "चुलीवरचं रात्रीचं जेवण", en: "Chulha dinner" },
      { e: "🪑", mr: "अंगणातल्या गप्पा", en: "Courtyard conversations" },
    ],
  },
  {
    n: "02",
    mr: "गाव आणि समुद्रात या.",
    en: "Come to the village & the sea.",
    theme: "Green fields, blue sea, orange sunset, night",
    img: IMG.paddyRain,
    img2: IMG.sea,
    items: [
      { e: "☕", mr: "सकाळचा चहा", en: "Morning chai" },
      { e: "🥞", mr: "घावन-चटणी नाश्ता", en: "Ghavan breakfast" },
      { e: "🌾", mr: "शेतातलं काम", en: "Farm work" },
      { e: "🐂", mr: "गाय-बैल अनुभव", en: "Cow / bullock experience" },
      { e: "🎣", mr: "मासेमारी गाव", en: "Fishing village" },
      { e: "🕸️", mr: "पारंपरिक मासेमारी", en: "Traditional fishing" },
      { e: "🍛", mr: "गावरान जेवण", en: "Local lunch" },
      { e: "🌿", mr: "रानभेरी / निसर्ग फेरी", en: "Raan-bheri / nature walk" },
      { e: "🌳", mr: "झाडं आणि वनस्पतींच्या गोष्टी", en: "Tree & plant stories" },
      { e: "🛶", mr: "होडी सफर", en: "Hodi ride" },
      { e: "🌊", mr: "समुद्र", en: "The sea" },
      { e: "🌅", mr: "सूर्यास्त", en: "Sunset" },
      { e: "🛕", mr: "संध्याकाळची आरती", en: "Temple" },
      { e: "🍗", mr: "BBQ / चुलीवरचं चिकन", en: "BBQ / chulha chicken" },
      { e: "🫓", mr: "भाकरी", en: "Bhakri" },
      { e: "🥛", mr: "सोलकढी", en: "Solkadhi" },
      { e: "🔥", mr: "शेकोटी", en: "Shekoti" },
      { e: "🎶", mr: "गाणी", en: "Songs" },
      { e: "👵", mr: "आजीच्या गोष्टी", en: "Aaji's stories" },
    ],
  },
  {
    n: "03",
    mr: "कोकण घेऊन जा.",
    en: "Take Konkan with you.",
    theme: "Sunrise and a quiet farewell",
    img: IMG.village,
    img2: IMG.mango,
    items: [
      { e: "🌄", mr: "सूर्योदय", en: "Sunrise" },
      { e: "☕", mr: "चहा", en: "Chai" },
      { e: "🥞", mr: "घावन", en: "Ghavan" },
      { e: "🪣", mr: "विहीर / पारंपरिक पाणी अनुभव", en: "Well & traditional water experience" },
      { e: "🥭", mr: "हंगामी शेती कामं", en: "Seasonal farm activity" },
      { e: "🏘️", mr: "गावचं जीवन", en: "Village life" },
      { e: "🧺", mr: "स्थानिक अन्न / उत्पादनं", en: "Local food & product experience" },
      { e: "📸", mr: "फोटो / रील", en: "Photography / reel" },
      { e: "🤝", mr: "निरोप", en: "Farewell" },
      { e: "🚗", mr: "प्रस्थान", en: "Departure" },
    ],
  },
];

/* ---------- Packages ---------- */
export type Pkg = {
  id: string;
  name: string;
  tag: string;
  mr: string;
  price: number; // per adult for 3 days / 2 nights
  img: string;
  includes: string[];
  cta: string;
  accent: string;
};
export const PACKAGES: Pkg[] = [
  {
    id: "family", name: "FAMILY", tag: "कुटुंब", mr: "कुटुंबासोबत गाव जगायचं.", price: 5500,
    img: IMG.paddyWoman, cta: "Explore Family", accent: "#2f4b34",
    includes: ["Farm", "Animals", "Food", "Village", "Safe family experiences"],
  },
  {
    id: "couple", name: "COUPLE", tag: "जोडी", mr: "दोन माणसं. तीन दिवस. भरपूर कोकण.", price: 7500,
    img: IMG.fishingSunset, cta: "Explore Couple", accent: "#b4482b",
    includes: ["Peaceful stay", "Sunset", "Private moments", "Local dinner", "Sea"],
  },
  {
    id: "friends", name: "FRIENDS", tag: "मित्र", mr: "मित्रांसोबत कोकणाची खरी मजा.", price: 5000,
    img: IMG.night, cta: "Explore Friends", accent: "#274454",
    includes: ["Fishing", "Farm", "Sea", "BBQ", "Shekoti", "Songs"],
  },
  {
    id: "solo", name: "SOLO", tag: "एकटं", mr: "एकटं या. स्वतःला थोडं गावात हरवून बघा.", price: 8500,
    img: IMG.palmsRiver, cta: "Explore Solo", accent: "#6b1f2d",
    includes: ["Slow living", "Nature", "Reading", "Village walk", "Local stories", "Sea"],
  },
];

/* ---------- Add-ons ---------- */
export const CONTENT_ADDONS = [
  { id: "none", name: "No content pack", mr: "आठवणी मनात ठेवीन", price: 0 },
  { id: "reel", name: "1 Reel", mr: "तुमची कोकण रील", price: 1999 },
  { id: "photos", name: "5 Photos", mr: "५ निवडक फोटो", price: 1499 },
  { id: "pack", name: "Full Content Pack", mr: "रील + फोटो + कथा", price: 3999 },
];
export const EXTRA_ADDONS = [
  { id: "gift", name: "Kokum, cashew & spice gift box", price: 799, pp: false },
  { id: "modak", name: "Aaji's cooking session (ukadiche modak / bhakri)", price: 499, pp: true },
  { id: "extranight", name: "One extra night at the house", price: 2200, pp: true },
];
export const PICKUPS = [
  { id: "self", name: "Own vehicle", note: "Come directly. We'll share the live location.", price: 0 },
  { id: "station", name: "Station pickup", note: "Kudal / Sindhudurg / Sawantwadi Road station.", price: 1200 },
  { id: "mumbai", name: "Mumbai pickup & drop", note: "Private vehicle from Mumbai (up to 4 guests).", price: 14000 },
];

/* ---------- Map locations ---------- */
export type Place = {
  id: string;
  name: string;
  mr: string;
  x: number;
  y: number;
  story: string;
  imgs: string[];
  exp: string[];
  dist: string;
  time: string;
  step: string;
};
export const PLACES: Place[] = [
  {
    id: "mumbai", name: "Mumbai", mr: "मुंबई", x: 255, y: 92,
    story: "इथून प्रवास सुरू होतो. गजबज मागे राहते, आणि प्रत्येक किलोमीटरसोबत हिरवा रंग गडद होत जातो.",
    imgs: [IMG.fishingSunset, IMG.boatsPalm],
    exp: ["Konkan Railway", "NH66 road trip", "Pickup available"],
    dist: "Start", time: "Departure point", step: "सुरुवात",
  },
  {
    id: "kudal", name: "Kudal", mr: "कुडाळ", x: 372, y: 318,
    story: "रेल्वे स्थानकावर उतरताच मातीचा वास येतो. कुडाळ हे कोकणाचं प्रवेशद्वार, इथूनच गाव जवळ येऊ लागतं.",
    imgs: [IMG.palmGrove, IMG.oxen],
    exp: ["Station pickup", "Village roads", "Farm visit", "Local market"],
    dist: "~ 460 km from Mumbai", time: "~ 9 hrs by road · ~ 8 hrs by train", step: "प्रवेशद्वार",
  },
  {
    id: "vengurla", name: "Vengurla", mr: "वेंगुर्ला", x: 235, y: 478,
    story: "काजू, समुद्र आणि होड्या. वेंगुर्ल्याची सकाळ मासळीच्या आवाजाने आणि जाळ्यांच्या गंधाने उजाडते.",
    imgs: [IMG.sea, IMG.fisherman],
    exp: ["Fishing village", "Hodi ride", "Beach sunset", "Cashew orchards"],
    dist: "~ 50 km from Kudal", time: "~ 1 hr 15 min", step: "समुद्राची ओढ",
  },
  {
    id: "tulas", name: "Tulas", mr: "तुळस", x: 292, y: 566,
    story: "आमचं गाव. तुळशीच्या अंगणासारखं शांत, कौलारू घर, माडांच्या बागा आणि आजीच्या गोष्टी.",
    imgs: [IMG.hero, IMG.veranda],
    exp: ["KokanGhar homestay", "Chulha dinner", "Aaji's stories", "Shekoti night"],
    dist: "~ 8 km from Vengurla", time: "~ 20 min", step: "आपलं घर",
  },
  {
    id: "redi", name: "Redi", mr: "रेडी", x: 188, y: 668,
    story: "डोंगर आणि समुद्र जिथे एकमेकांशी बोलतात. रेडीचा किनारा आणि गणपतीचं मंदिर, शांत, जुनं आणि मनाला भिडणारं.",
    imgs: [IMG.temple, IMG.boatsPalm],
    exp: ["Ganpati temple", "Quiet beach", "Sunset point", "Bhajan evening"],
    dist: "~ 20 km from Tulas", time: "~ 40 min", step: "किनारा आणि देव",
  },
  {
    id: "sawantwadi", name: "Sawantwadi", mr: "सावंतवाडी", x: 385, y: 760,
    story: "लाकडी खेळण्यांचं, तलावाकाठच्या संध्याकाळींचं गाव. सह्याद्रीच्या कुशीत, जिथे कोकण आपली कला जपतं.",
    imgs: [IMG.paddyRain, IMG.cookHut],
    exp: ["Wooden toy craft", "Moti talav walk", "Forest walk", "Local artists"],
    dist: "~ 25 km from Redi", time: "~ 50 min", step: "कला आणि रान",
  },
];

/* ---------- People ---------- */
export const PEOPLE = [
  { id: "aaji", role: "आजी", en: "Aaji", line: "72 वर्षं, गावची गोष्टींची पेटी.", sub: "रात्री अंगणात तिच्या कथा सुरू झाल्या की मोबाईल आपोआप खिशात जातो.", img: IMG.aaji, pos: "center 25%" },
  { id: "kaka", role: "काका", en: "Fisherman", line: "तीन पिढ्यांपासून मासेमारी.", sub: "लाटांचा स्वभाव त्यांना तुमच्या नावाइतका पाठ आहे.", img: IMG.fisherman, pos: "center 30%" },
  { id: "mai", role: "माई", en: "The cook", line: "चुलीवरचं जेवण अजूनही हातानेच बनवतात.", sub: "मसाला वाटताना ती कधीच प्रमाण मोजत नाही, चव तिच्या बोटांना माहीत आहे.", img: IMG.cookOutdoor, pos: "center" },
  { id: "dada", role: "दादा", en: "Farmer", line: "माती त्यांच्याशी बोलते.", sub: "पहाटे चार वाजता शेतात असतात. तुम्हाला पहिली पेरणी तेच शिकवतील.", img: IMG.paddyFarmer, pos: "center" },
  { id: "host", role: "यजमान कुटुंब", en: "Host family", line: "घर आमचं, पाहुणे आमचे.", sub: "तीन पिढ्या एका अंगणात. तुम्ही येता तेव्हा आणखी एक पिढी वाढते.", img: IMG.cookStove, pos: "center" },
  { id: "nava", role: "नावाडी", en: "Boatman", line: "वल्हं हातात, समुद्र ओळखीचा.", sub: "होडी चालवताना फारसं बोलत नाहीत, पण जे बोलतात ते लक्षात राहतं.", img: IMG.boatsPalm, pos: "center" },
  { id: "kala", role: "कलाकार", en: "Local artist", line: "दशावतारातला राजा, दिवसा चित्रकार.", sub: "रंगवलेल्या मुखवट्यांमागे रात्रीच्या खेळाची हजार वर्षांची परंपरा आहे.", img: IMG.night, pos: "20% 50%" },
];

/* ---------- Gallery ---------- */
export const GALLERY_FILTERS = ["All", "Home", "Food", "Farm", "Sea", "People", "Culture", "Guests"];
export const GALLERY: { src: string; cat: string; cap: string; ratio: string }[] = [
  { src: IMG.hero, cat: "Home", cap: "सकाळचं अंगण", ratio: "aspect-[4/3]" },
  { src: IMG.aaji, cat: "People", cap: "आजी", ratio: "aspect-[4/5]" },
  { src: IMG.solkadhi, cat: "Food", cap: "सोलकढी आणि कोकण थाळी", ratio: "aspect-[3/2]" },
  { src: IMG.paddyRain, cat: "Farm", cap: "पावसातली लावणी", ratio: "aspect-[4/5]" },
  { src: IMG.sea, cat: "Sea", cap: "सोनेरी संध्याकाळ", ratio: "aspect-[4/3]" },
  { src: IMG.temple, cat: "Culture", cap: "दीपमाळेचा उजेड", ratio: "aspect-[3/2]" },
  { src: IMG.veranda, cat: "Home", cap: "ओटी आणि झोपाळा", ratio: "aspect-[3/2]" },
  { src: IMG.fisherman, cat: "People", cap: "जाळं विणणारे काका", ratio: "aspect-[4/5]" },
  { src: IMG.chulha, cat: "Food", cap: "चुलीवरची भाकरी", ratio: "aspect-[3/2]" },
  { src: IMG.oxen, cat: "Farm", cap: "बैलजोडी", ratio: "aspect-[3/2]" },
  { src: IMG.night, cat: "Guests", cap: "शेकोटीभोवती", ratio: "aspect-[4/3]" },
  { src: IMG.fishingSunset, cat: "Sea", cap: "होडी किनाऱ्याला", ratio: "aspect-[3/2]" },
  { src: IMG.palms, cat: "Farm", cap: "माडांची बाग", ratio: "aspect-[4/5]" },
  { src: IMG.cookOutdoor, cat: "People", cap: "माई", ratio: "aspect-[3/2]" },
  { src: IMG.mango, cat: "Food", cap: "हापूसचा हंगाम", ratio: "aspect-[3/2]" },
  { src: IMG.tiledHouse, cat: "Home", cap: "कौलारू छप्परं", ratio: "aspect-[3/2]" },
  { src: IMG.village, cat: "Home", cap: "वरून गाव", ratio: "aspect-[4/3]" },
  { src: IMG.paddyWoman, cat: "Guests", cap: "पहिली लावणी", ratio: "aspect-[3/2]" },
  { src: IMG.boatsPalm, cat: "Sea", cap: "किनाऱ्यावरच्या होड्या", ratio: "aspect-[4/3]" },
  { src: IMG.cookStove, cat: "Culture", cap: "चूल पेटते तेव्हा", ratio: "aspect-[3/2]" },
  { src: IMG.bullockCart, cat: "Culture", cap: "बैलगाडीची वाट", ratio: "aspect-[3/2]" },
  { src: IMG.cookParatha, cat: "Food", cap: "तव्यावरची गरम भाकरी", ratio: "aspect-[3/2]" },
];

/* ---------- Seasons ---------- */
export const SEASONS = [
  {
    id: "monsoon", e: "🌧️", name: "MONSOON", mr: "पावसाळा", img: IMG.paddyRain, bg: "#1f3a2b", fg: "#f1ead7",
    line: "सगळं कोकण हिरवं गार. डोंगरातून पाणी वाहतं, आणि घराच्या ओसरीवर चहा.",
    pts: ["Green Konkan", "Paddy planting", "Rain on tiled roof", "Streams & waterfalls", "Hot bhajji & chai"],
    food: ["गरमागरम कांदा भजी", "आळूवडी", "रानभाज्या (टाकळा, कुर्डू)", "तांदळाची भाकरी + पिठलं", "आलं-वेलचीचा चहा"],
  },
  {
    id: "winter", e: "🌴", name: "WINTER", mr: "हिवाळा", img: IMG.village, bg: "#274454", fg: "#f1ead7",
    line: "निरभ्र आकाश, सकाळचं धुकं आणि किनाऱ्यावरच्या सोनेरी संध्याकाळी.",
    pts: ["Clear skies", "Village walks", "Fishing", "Beach evenings", "Bonfire nights"],
    food: ["ताजी मासळी (सुरमई, पापलेट)", "वालाचं बिरडं", "नाचणीची भाकरी", "तांदळाची उकड", "गरम सोलकढी"],
  },
  {
    id: "summer", e: "🥭", name: "SUMMER", mr: "उन्हाळा", img: IMG.mango, bg: "#8f3520", fg: "#fbf1de",
    line: "हापूसचा सुगंध, काजूच्या बिया, कोकमाचा रंग आणि गावोगावच्या जत्रा.",
    pts: ["Mango (Hapus)", "Cashew", "Kokum", "Sea", "Village festivals & jatra"],
    food: ["हापूस आमरस + पुरी", "फणसाची भाजी", "कैरीचं पन्हं", "काजूगराची उसळ", "कोकम सरबत"],
  },
];

export const TRUST = [
  { t: "Verified hosts", mr: "ओळखीचे, पडताळलेले यजमान" },
  { t: "Clean stay", mr: "स्वच्छ बिछाने, स्वच्छ स्नानगृह" },
  { t: "Safe transport", mr: "अनुभवी चालक, सुरक्षित प्रवास" },
  { t: "Local guides", mr: "गावातलीच माणसं वाट दाखवतात" },
  { t: "Water safety", mr: "समुद्रात लाईफ जॅकेट, नेहमी सोबत कोणीतरी" },
  { t: "Food hygiene", mr: "ताजं, गरम, स्वच्छ हाताचं जेवण" },
  { t: "Emergency support", mr: "२४×७ फोन आणि जवळचा दवाखाना" },
  { t: "Weather-based decisions", mr: "हवामान पाहूनच ठरतो दिवसाचा कार्यक्रम" },
];
