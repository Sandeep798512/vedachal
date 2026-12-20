export type MenuCategory =
  | "All"
  | "Vedic Starters"
  | "Royal Mains & Thalis"
  | "International Fusion"
  | "Artisanal Coffee"
  | "Molecular Mocktails"
  | "Royal Mithai & Desserts";

export type DietaryTag = "Signature" | "Jain Option" | "Sattvic";

export interface MenuItem {
  id: string;
  code: string;
  title: string;
  origin: string;
  category: Exclude<MenuCategory, "All">;
  price: number;
  tastingNote: string;
  story: string;
  dietary: DietaryTag[];
  image: string;
  featured?: boolean;
}

export interface SacredRootItem {
  id: string;
  name: string;
  sanskritTag: string;
  region: string;
  code: string;
  summary: string;
  pairing: string;
  image: string;
}

export interface SpaceZone {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  image: string;
}

export interface SpotlightCard {
  id: string;
  fig: string;
  tag: string;
  title: string;
  caption: string;
  detail: string;
  image: string;
}

export const SACRED_ROOTS: SacredRootItem[] = [
  {
    id: "annapurna-thali",
    name: "Kansa Royal Thali",
    sanskritTag: "अन्नपूर्णा • Annapurna",
    region: "Gwalior & Bundelkhand Heritage",
    code: "VED • 01",
    summary:
      "Served exclusively in hand-beaten kansa bronze vessels that naturally alkalize and honor ancient Ayurvedic dining discipline.",
    pairing: "Paired with Smoked Kokum & Jeera Mist",
    image: "/images/signature-thali.jpg",
  },
  {
    id: "saffron-paneer",
    name: "Pampore Saffron Tikka",
    sanskritTag: "केसर • Kashmiri Saffron",
    region: "Pampore, Kashmir",
    code: "VED • 02",
    summary:
      "Artisanal chhena marinated in single-origin Mongra saffron, cardamom ash, and slow-charred over fruitwood embers.",
    pairing: "Finished with 24K edible gold vark",
    image: "/images/signature-thali.jpg",
  },
  {
    id: "brass-espresso",
    name: "Hammered Brass Espresso",
    sanskritTag: "ऊर्जा • Chikmagalur Roast",
    region: "Baba Budangiri, Karnataka",
    code: "VED • 03",
    summary:
      "Single-estate shade-grown Arabica pulled on our bespoke copper-clad espresso bar and served in hammered brass cups.",
    pairing: "Notes of roasted jaggery, nutmeg & dark cacao",
    image: "/images/coffee-bar.jpg",
  },
  {
    id: "molecular-rose",
    name: "Gulkand Smoke Coupe",
    sanskritTag: "सुगन्ध • Pushkar Damask Rose",
    region: "Pushkar, Rajasthan",
    code: "VED • 04",
    summary:
      "Clarified damask rose elixir crowned with an aromatic saffron-cardamom vapor sphere that bursts tableside.",
    pairing: "Zero-proof molecular botanical alchemy",
    image: "/images/molecular-mocktail.jpg",
  },
  {
    id: "sandstone-relief",
    name: "Carved Sandstone Murals",
    sanskritTag: "शिल्प • Living Walls",
    region: "Gwalior Stonecraft",
    code: "VED • 05",
    summary:
      "Every dining alcove sits beneath hand-carved Vedic bas-relief panels depicting sages, Annapurna, and sacred hospitality.",
    pairing: "Where every wall tells a story",
    image: "/images/wall-mural.jpg",
  },
  {
    id: "rabri-baklava",
    name: "Saffron Pistachio Baklava",
    sanskritTag: "मधुर • Royal Confections",
    region: "Braj & Awadh Tradition",
    code: "VED • 06",
    summary:
      "Forty crisp hand-brushed phyllo layers folded with roasted Iranian pistachio, slow-reduced rabri, and rosewater nectar.",
    pairing: "Served alongside Cardamom Gold Kahwa",
    image: "/images/artisan-dessert.jpg",
  },
  {
    id: "truffle-kulcha",
    name: "Wild Mushroom & Truffle Kulcha",
    sanskritTag: "धरा • Earth Harvest",
    region: "Himachal Morels & Tandoor",
    code: "VED • 07",
    summary:
      "Fermented sourdough leavened in clay tandoor, stuffed with forest gucchi mushrooms, aged cheddar, and white truffle butter.",
    pairing: "Paired with Smoked Dal Vedachal",
    image: "/images/signature-thali.jpg",
  },
  {
    id: "onyx-sanctuary",
    name: "The Backlit Onyx Bar",
    sanskritTag: "तेजस् • Evening Lounge",
    region: "Vedachal Flagship, Gwalior",
    code: "VED • 08",
    summary:
      "As dusk settles over Gwalior, the sunlit courtyard transforms into a candlelit hall anchored by glowing honey onyx.",
    pairing: "Live molecular infusions till midnight",
    image: "/images/hero-sanctuary.jpg",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "royal-kansa-thali",
    code: "PL • 01",
    title: "The Vedachal Kansa Thali",
    origin: "Gwalior & Sacred Heritage",
    category: "Royal Mains & Thalis",
    price: 1650,
    tastingNote: "Saffron Paneer • Slow-Simmered Dal • Forest Morels • Phulka & Missi",
    story:
      "Our flagship ceremonial platter served on pure bell-metal kansa. Inspired by Ayurvedic balance of six rasas—sweet, sour, salty, pungent, bitter, and astringent.",
    dietary: ["Signature", "Jain Option"],
    image: "/images/signature-thali.jpg",
    featured: true,
  },
  {
    id: "pampore-saffron-paneer",
    code: "VS • 02",
    title: "Kesar Malai Chhena",
    origin: "Pampore, Kashmir",
    category: "Vedic Starters",
    price: 740,
    tastingNote: "Mongra Saffron • White Pepper • Edible Gold Vark",
    story:
      "House-pressed paneer cured for 12 hours in saffron-infused hung curd and charred gently for a melt-in-mouth texture.",
    dietary: ["Signature", "Jain Option", "Sattvic"],
    image: "/images/signature-thali.jpg",
  },
  {
    id: "gucchi-truffle-kulcha",
    code: "VS • 03",
    title: "Gucchi & Truffle Kulchette",
    origin: "Chamba & Clay Tandoor",
    category: "Vedic Starters",
    price: 820,
    tastingNote: "Wild Himalayan Morels • Shaved Black Truffle • Cultured Butter",
    story:
      "Bite-sized blistered tandoori kulchas bursting with slow-braised morel mushrooms and aromatic herb oil.",
    dietary: ["Signature"],
    image: "/images/signature-thali.jpg",
  },
  {
    id: "lotus-stem-crisps",
    code: "VS • 04",
    title: "Kamal Kakdi & Tamarind Glaze",
    origin: "Chambal Riverbelt",
    category: "Vedic Starters",
    price: 590,
    tastingNote: "Lotus Stem • Jaggery Reduction • Toasted Sesame",
    story:
      "Crisp lotus stem medallions tossed in smoky roasted cumin, organic jaggery, and heirloom tamarind.",
    dietary: ["Sattvic"],
    image: "/images/wall-mural.jpg",
  },
  {
    id: "vedachal-dal",
    code: "RM • 05",
    title: "36-Hour Rudraksha Dal",
    origin: "Malwa Black Lentils",
    category: "Royal Mains & Thalis",
    price: 780,
    tastingNote: "Charcoal Dhungar • Bilona Ghee • Heirloom Tomato",
    story:
      "Simmered overnight over dying embers in brass degs without onion or garlic, enriched with Vedic A2 bilona ghee.",
    dietary: ["Signature", "Jain Option", "Sattvic"],
    image: "/images/signature-thali.jpg",
  },
  {
    id: "malai-kofta-nargisi",
    code: "RM • 06",
    title: "Chandi Kofta-e-Vedachal",
    origin: "Royal Awadhi Kitchen",
    category: "Royal Mains & Thalis",
    price: 860,
    tastingNote: "Fig & Cashew Heart • Cardamom Velouté • Silver Leaf",
    story:
      "Velvety potato-chhena dumplings filled with spiced Afghan figs and cashews, resting in a silky saffron-almond gravy.",
    dietary: ["Jain Option"],
    image: "/images/signature-thali.jpg",
  },
  {
    id: "copper-brass-espresso",
    code: "AC • 07",
    title: "Hammered Brass Cortado",
    origin: "Chikmagalur Single Estate",
    category: "Artisanal Coffee",
    price: 380,
    tastingNote: "72% Cacao • Palm Jaggery • Velvet Microfoam",
    story:
      "Pulled fresh on our copper-clad espresso bar and served in artisanal hammered brass that retains ideal crema warmth.",
    dietary: ["Signature", "Sattvic"],
    image: "/images/coffee-bar.jpg",
  },
  {
    id: "saffron-cardamom-latte",
    code: "AC • 08",
    title: "Kesar Elaichi Velvet Pour",
    origin: "Idukki Cardamom & Mysore Roast",
    category: "Artisanal Coffee",
    price: 420,
    tastingNote: "Green Cardamom • Almond Milk Option • Saffron Dust",
    story:
      "Bridges South Indian coffee estates with North Indian royal spice chests in a balanced, lightly sweetened pour.",
    dietary: ["Jain Option", "Sattvic"],
    image: "/images/coffee-bar.jpg",
  },
  {
    id: "gulkand-smoke-coupe",
    code: "MM • 09",
    title: "Pushkar Rose Smoke Bubble",
    origin: "Pushkar & Molecular Bar",
    category: "Molecular Mocktails",
    price: 560,
    tastingNote: "Distilled Rose • White Peach • Saffron Vapor Dome",
    story:
      "Our signature zero-proof theatre: chilled damask rose nectar topped with an edible mist bubble infused with cardamom smoke.",
    dietary: ["Signature", "Jain Option", "Sattvic"],
    image: "/images/molecular-mocktail.jpg",
  },
  {
    id: "vedic-elixir-kokum",
    code: "MM • 10",
    title: "Smoked Kokum & Vetiver Sour",
    origin: "Konkan Coast & Khus Roots",
    category: "Molecular Mocktails",
    price: 520,
    tastingNote: "Clarified Kokum • Khus Mist • Botanical Foam",
    story:
      "Earthy vetiver distillate balanced with sun-dried kokum reduction and aquafaba velvet foam.",
    dietary: ["Jain Option", "Sattvic"],
    image: "/images/molecular-mocktail.jpg",
  },
  {
    id: "saffron-baklava",
    code: "MD • 11",
    title: "Pistachio & Rabri Baklava",
    origin: "Live Dessert Counter",
    category: "Royal Mithai & Desserts",
    price: 620,
    tastingNote: "Roasted Pistachio • Saffron Rabri • Rose Petals",
    story:
      "Warm crisp phyllo sheets layered with clotted milk rabri, crushed pistachios, and aromatic honey-rose syrup.",
    dietary: ["Signature", "Jain Option", "Sattvic"],
    image: "/images/artisan-dessert.jpg",
  },
  {
    id: "gold-rabri-tart",
    code: "MD • 12",
    title: "24K Cardamom Rabri Tart",
    origin: "Gwalior Patisserie",
    category: "Royal Mithai & Desserts",
    price: 580,
    tastingNote: "Almond Sablé • Slow-Reduced Milk • Silver & Gold Vark",
    story:
      "Classic mithai textures reimagined in a delicate French-style almond tart shell finished with gold leaf.",
    dietary: ["Jain Option", "Sattvic"],
    image: "/images/artisan-dessert.jpg",
  },
  {
    id: "kashmiri-nadru-mezzaluna",
    code: "IF • 13",
    title: "Kashmiri Nadru & Ricotta Mezzaluna",
    origin: "Dal Lake to Milan • Fusion",
    category: "International Fusion",
    price: 890,
    tastingNote: "Lotus Stem Confit • Saffron Beurre Blanc • Pine Nuts",
    story:
      "Hand-folded artisanal pasta marrying Kashmiri lotus stem and house-churned ricotta with delicate Pampore saffron emulsion.",
    dietary: ["Signature", "Jain Option"],
    image: "/images/signature-thali.jpg",
  },
  {
    id: "kanyakumari-pepper-arancini",
    code: "IF • 14",
    title: "Kanyakumari Tellicherry Arancini",
    origin: "Southern Coast • Fusion",
    category: "International Fusion",
    price: 760,
    tastingNote: "Cracked Black Pepper • Curry Leaf Pesto • Aged Cheddar",
    story:
      "From Kashmir to Kanyakumari reimagined: crisp golden risotto spheres infused with Malabar black pepper and roasted coconut velvet.",
    dietary: ["Signature"],
    image: "/images/signature-thali.jpg",
  },
];

export const SPACE_ZONES: SpaceZone[] = [
  {
    number: "01",
    title: "The Carved Sanctuary Entrance",
    subtitle: "Maa Annapurna Relief & Timber Doors",
    description:
      "Stepping past monumental carved wooden doors and sandstone columns, guests are greeted by a glowing bas-relief of Mata Annapurna offering sacred nourishment.",
    highlight: "Hand-carved stone & warm brass sconces",
    image: "/images/wall-mural.jpg",
  },
  {
    number: "02",
    title: "The Copper & Brass Coffee Pavilion",
    subtitle: "Sunlit Daytime Espresso & Patisserie",
    description:
      "Beneath vaulted timber trusses and perforated stone jaalis, our bespoke copper-clad espresso bar pours single-origin roasts into hammered brass vessels.",
    highlight: "Artisanal coffee & live baklava counter",
    image: "/images/coffee-bar.jpg",
  },
  {
    number: "03",
    title: "The Grand Dining Colonnade",
    subtitle: "Double-Height Chandeliers & Velvet Alcoves",
    description:
      "Framed by towering carved arches and intimate maroon velvet booths, every table is set with hammered kansa plates and warm brass table lamps.",
    highlight: "100% Pure Vegetarian & Jain-friendly kitchen",
    image: "/images/hero-sanctuary.jpg",
  },
  {
    number: "04",
    title: "The Backlit Onyx Molecular Bar",
    subtitle: "Botanical Alchemy & Smoke Infusions",
    description:
      "Anchored by a luminous honey-onyx bar counter, mixologists craft zero-proof molecular elixirs using saffron vapor, vetiver smoke, and botanical distillates.",
    highlight: "Theatrical tableside mocktail rituals",
    image: "/images/molecular-mocktail.jpg",
  },
];

export const SPOTLIGHT_CARDS: SpotlightCard[] = [
  {
    id: "spot-1",
    fig: "STUDY N°1",
    tag: "ARCHITECTURE",
    title: "Where Every Wall Tells a Story",
    caption: "Hand-carved Vedic bas-reliefs illuminating heritage hospitality.",
    detail:
      "Commissioned sandstone artisans spent months sculpting stories from the Vedas, Puranas, and Upanishads directly into Vedachal's dining walls.",
    image: "/images/wall-mural.jpg",
  },
  {
    id: "spot-2",
    fig: "STUDY N°2",
    tag: "COFFEE BAR",
    title: "Hammered Brass & Golden Crema",
    caption: "Single-estate Indian coffee poured on a copper-clad bar.",
    detail:
      "Inspired by traditional brassware, our custom coffee cups preserve crema heat while pairing effortlessly with warm jaggery and cardamom infusions.",
    image: "/images/coffee-bar.jpg",
  },
  {
    id: "spot-3",
    fig: "STUDY N°3",
    tag: "MOLECULAR BAR",
    title: "Botanical Smoke & Damask Rose",
    caption: "Zero-proof craft mocktails elevated with theatrical vapor domes.",
    detail:
      "Every elixir begins with whole Indian botanicals—Pushkar rose, saffron threads, kokum, and khus—transformed through modern culinary science.",
    image: "/images/molecular-mocktail.jpg",
  },
  {
    id: "spot-4",
    fig: "STUDY N°4",
    tag: "THE KITCHEN",
    title: "Sacred Thalis & Contemporary Vision",
    caption: "Timeless vegetarian flavours plated in kansa and obsidian stone.",
    detail:
      "From 36-hour slow-simmered lentils to saffron-glazed chhena and forest morel kulchas, every course honors purity without compromise.",
    image: "/images/signature-thali.jpg",
  },
  {
    id: "spot-5",
    fig: "STUDY N°5",
    tag: "PATISSERIE",
    title: "Saffron Baklava & Gold Vark",
    caption: "Handcrafted mithai confections reimagined for modern palates.",
    detail:
      "Crisp phyllo baklava layered with slow-reduced rabri and crushed pistachio, served fresh from our signature dessert counter.",
    image: "/images/artisan-dessert.jpg",
  },
  {
    id: "spot-6",
    fig: "STUDY N°6",
    tag: "GWALIOR",
    title: "Gwalior's Royal New Address",
    caption: "An inaugural sanctuary overlooking centuries of architectural grace.",
    detail:
      "Opening soon in Gwalior with private dining rooms, an all-day specialty coffee pavilion, and an unforgettable evening culinary theatre.",
    image: "/images/gwalior-fort.jpg",
  },
];
