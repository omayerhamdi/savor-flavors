/* Savor — catalogue data.
   All producers and products are fictional (design study). */

export const CATEGORIES = [
  { id: "oils", name: "Oils & Vinegars", tint: "#e6e4cf" },
  { id: "spices", name: "Spices & Salts", tint: "#f0dccd" },
  { id: "tea-coffee", name: "Tea & Coffee", tint: "#e2e6d6" },
  { id: "honey", name: "Honey & Preserves", tint: "#f3e1bf" },
  { id: "grains", name: "Grains & Pasta", tint: "#ece2cf" },
];

export const PRODUCERS = [
  {
    id: "kalyvia",
    name: "Kalyvia Grove",
    place: "Messinia, Greece",
    since: 1962,
    color: "#56622f",
    focus: ["Olive oil", "Vinegar"],
    story:
      "Three generations of one family pressing Koroneiki olives within hours of picking, on terraces that face the Ionian Sea.",
  },
  {
    id: "mist-ridge",
    name: "Mist Ridge Tea Garden",
    place: "Darjeeling, India",
    since: 1978,
    color: "#3f5a4a",
    focus: ["Black tea", "Oolong"],
    story:
      "A small high-elevation garden that plucks by hand and withers on bamboo racks. Spring first flush is their whole year.",
  },
  {
    id: "casa-ambar",
    name: "Casa Ámbar",
    place: "Oaxaca, Mexico",
    since: 2009,
    color: "#b7791f",
    focus: ["Raw honey"],
    story:
      "A beekeeping cooperative of eleven families moving hives between wildflower meadows and mesquite scrub through the year.",
  },
  {
    id: "herat",
    name: "Herat Saffron Women's Collective",
    place: "Herat, Afghanistan",
    since: 2014,
    color: "#a84b29",
    focus: ["Saffron"],
    story:
      "Around forty women harvest crocus flowers at dawn and separate each red stigma by hand before it is dried over low heat.",
  },
  {
    id: "bensa",
    name: "Bensa Hills Coffee",
    place: "Sidama, Ethiopia",
    since: 2011,
    color: "#5b3a29",
    focus: ["Coffee"],
    story:
      "A washing station buying cherries from 600 smallholders, paying a premium for ripe-only picking and drying on raised beds.",
  },
  {
    id: "marais",
    name: "Marais Salt Works",
    place: "Brittany, France",
    since: 1987,
    color: "#4a6274",
    focus: ["Sea salt"],
    story:
      "Salt raked by hand from clay-lined pans during dry summer weeks, then left to drain and dry slowly in the open air.",
  },
  {
    id: "sylhet",
    name: "Sylhet Hills Farm",
    place: "Sylhet, Bangladesh",
    since: 2016,
    color: "#7a2e2a",
    focus: ["Chillies", "Pickles"],
    story:
      "A hillside farm growing naga chillies and shatkora citrus between tea estates, preserving them in small batches with mustard oil.",
  },
  {
    id: "mulino-verde",
    name: "Mulino Verde",
    place: "Puglia, Italy",
    since: 1951,
    color: "#8a6d3b",
    focus: ["Pasta", "Durum wheat"],
    story:
      "A family mill that grows its own durum wheat, extrudes it through bronze dies and dries the pasta for up to two days.",
  },
];

/* shape: bottle | tin | jar | smalljar | pouch | box
   body/label/accent drive the packshot illustration */
export const PRODUCTS = [
  {
    id: "early-harvest-olive-oil",
    name: "Early Harvest Olive Oil",
    producer: "kalyvia",
    category: "oils",
    price: 28,
    size: "500 ml",
    shape: "bottle",
    colors: { body: "#56622f", label: "#f4efe6", accent: "#a84b29" },
    badge: "Bestseller",
    notes: "Green tomato, cut grass, a peppery finish",
    description:
      "Pressed from Koroneiki olives picked green in October. Grassy and sharp, best used raw over beans, bread and ripe tomatoes.",
    use: "Finish soups and salads, or pour into a shallow dish with sea salt for bread. Keep away from light and use within three months of opening.",
    featured: true,
  },
  {
    id: "everyday-olive-oil-tin",
    name: "Everyday Olive Oil",
    producer: "kalyvia",
    category: "oils",
    price: 34,
    size: "1 L tin",
    shape: "tin",
    colors: { body: "#c9b26b", label: "#1f1b16", accent: "#56622f" },
    notes: "Ripe olive, almond, soft",
    description:
      "Late-season fruit gives a rounder, gentler oil for daily cooking. Packed in a tin to keep it from light.",
    use: "Roasting, sautéing and dressings. Decant a little into a bottle and keep the tin closed and cool.",
  },
  {
    id: "aged-fig-vinegar",
    name: "Aged Fig Vinegar",
    producer: "kalyvia",
    category: "oils",
    price: 16,
    size: "250 ml",
    shape: "bottle",
    colors: { body: "#5a2f2a", label: "#ebe3d5", accent: "#c9b26b" },
    notes: "Dried fig, molasses, bright acidity",
    description:
      "Sun-dried figs fermented and aged in oak for two years. Sweet enough to sip, sharp enough to dress bitter leaves.",
    use: "Over roasted squash, soft cheese or strawberries. A few drops lift a pan sauce.",
  },
  {
    id: "first-flush-darjeeling",
    name: "First Flush Darjeeling",
    producer: "mist-ridge",
    category: "tea-coffee",
    price: 22,
    size: "100 g",
    shape: "tin",
    colors: { body: "#3f5a4a", label: "#f4efe6", accent: "#c9b26b" },
    badge: "New harvest",
    notes: "Muscatel, spring flowers, light",
    description:
      "Plucked in the first weeks of spring when the bushes wake up. A pale, floral cup that needs no milk.",
    use: "3 g per cup, water just off the boil at 85°C, steep three minutes. Good for a second infusion.",
    featured: true,
  },
  {
    id: "darjeeling-oolong",
    name: "Hill Oolong",
    producer: "mist-ridge",
    category: "tea-coffee",
    price: 19,
    size: "50 g",
    shape: "pouch",
    colors: { body: "#8a9a6b", label: "#fbf8f2", accent: "#3f5a4a" },
    notes: "Stone fruit, honey, toasted rice",
    description:
      "Partly oxidised leaves rolled by hand, sitting somewhere between green and black tea.",
    use: "4 g per cup at 90°C for two minutes. Infuse the same leaves up to four times.",
  },
  {
    id: "wildflower-honey",
    name: "Wildflower Honey",
    producer: "casa-ambar",
    category: "honey",
    price: 18,
    size: "350 g",
    shape: "jar",
    colors: { body: "#d9a441", label: "#fbf8f2", accent: "#7a4a14" },
    badge: "Bestseller",
    notes: "Orange blossom, caramel, floral",
    description:
      "Raw and unfiltered spring honey from mountain meadows. It will crystallise over time, which is a sign it hasn't been heated.",
    use: "Stir into yoghurt or tea, or spread on warm toast. To soften, stand the jar in warm water.",
    featured: true,
  },
  {
    id: "mesquite-honey",
    name: "Mesquite Honey",
    producer: "casa-ambar",
    category: "honey",
    price: 20,
    size: "350 g",
    shape: "jar",
    colors: { body: "#a8661e", label: "#fbf8f2", accent: "#3b2410" },
    notes: "Dark, smoky, brown butter",
    description:
      "Collected in late summer from mesquite scrub. Darker and more savoury than spring honey.",
    use: "Glaze roast carrots or chicken, or pair with aged cheese.",
  },
  {
    id: "negin-saffron",
    name: "Negin Saffron",
    producer: "herat",
    category: "spices",
    price: 14,
    size: "1 g",
    shape: "smalljar",
    colors: { body: "#a84b29", label: "#fbf8f2", accent: "#c9b26b" },
    badge: "Grade I",
    notes: "Honeyed, hay-like, long colour",
    description:
      "Whole red threads with no yellow style, the top grade. A gram colours and scents four to five pots of rice.",
    use: "Crush a pinch of threads and steep in two tablespoons of warm water for twenty minutes before adding to a dish.",
    featured: true,
  },
  {
    id: "naga-chilli-flakes",
    name: "Naga Chilli Flakes",
    producer: "sylhet",
    category: "spices",
    price: 11,
    size: "40 g",
    shape: "smalljar",
    colors: { body: "#7a2e2a", label: "#f4efe6", accent: "#d9a441" },
    notes: "Fruity, smoky, very hot",
    description:
      "Sun-dried naga chillies crushed with their seeds. Fragrant before the heat arrives, and the heat is serious.",
    use: "Start with a small pinch on eggs, dal or noodles. Wash your hands after handling.",
  },
  {
    id: "shatkora-pickle",
    name: "Shatkora Citrus Pickle",
    producer: "sylhet",
    category: "honey",
    price: 15,
    size: "300 g",
    shape: "jar",
    colors: { body: "#8f9a3a", label: "#fbf8f2", accent: "#7a2e2a" },
    badge: "Small batch",
    notes: "Bitter peel, mustard, green chilli",
    description:
      "Thick-skinned Sylheti citrus cooked down in mustard oil with panch phoron. Bitter, sour and savoury at once.",
    use: "Spoon beside rice and dal, or stir a little into a beef or lentil curry near the end of cooking.",
  },
  {
    id: "bensa-washed-coffee",
    name: "Bensa Washed Coffee",
    producer: "bensa",
    category: "tea-coffee",
    price: 19,
    size: "250 g",
    shape: "pouch",
    colors: { body: "#5b3a29", label: "#f4efe6", accent: "#d9a441" },
    notes: "Bergamot, peach, black tea",
    description:
      "Whole beans, washed and dried on raised beds, roasted light to keep the florals. Roasted weekly.",
    use: "Filter: 15 g coffee to 250 ml water at 94°C. Grind just before brewing.",
    featured: true,
  },
  {
    id: "bensa-natural-coffee",
    name: "Bensa Natural Coffee",
    producer: "bensa",
    category: "tea-coffee",
    price: 21,
    size: "250 g",
    shape: "pouch",
    colors: { body: "#a84b29", label: "#f4efe6", accent: "#1f1b16" },
    notes: "Blueberry, cacao, winey",
    description:
      "The same farms, dried whole in the cherry for a jammy, heavier cup.",
    use: "Works as filter or espresso. Rest a week after the roast date for espresso.",
  },
  {
    id: "fleur-de-sel",
    name: "Fleur de Sel",
    producer: "marais",
    category: "spices",
    price: 12,
    size: "125 g",
    shape: "tin",
    colors: { body: "#4a6274", label: "#fbf8f2", accent: "#c9b26b" },
    notes: "Delicate, moist, mineral",
    description:
      "The fine crust skimmed from the top of the salt pans on calm evenings. A finishing salt, never a cooking salt.",
    use: "Pinch over food just before serving: steak, tomatoes, chocolate, caramel.",
  },
  {
    id: "smoked-sea-salt",
    name: "Oak Smoked Sea Salt",
    producer: "marais",
    category: "spices",
    price: 13,
    size: "125 g",
    shape: "smalljar",
    colors: { body: "#3a3430", label: "#ebe3d5", accent: "#a84b29" },
    notes: "Campfire, savoury",
    description:
      "Grey sea salt cold-smoked over oak chips for two days.",
    use: "Eggs, roast potatoes, butter beans and anything grilled.",
  },
  {
    id: "orecchiette",
    name: "Bronze-cut Orecchiette",
    producer: "mulino-verde",
    category: "grains",
    price: 9,
    size: "500 g",
    shape: "box",
    colors: { body: "#e8d9b5", label: "#8a6d3b", accent: "#56622f" },
    notes: "Rough, chewy, holds sauce",
    description:
      "Little ears of durum semolina pressed through bronze dies so the surface stays rough and grabs sauce.",
    use: "Boil 11–12 minutes. Classic with broccoli rabe, garlic, chilli and anchovy.",
  },
  {
    id: "spaghettoni",
    name: "Spaghettoni",
    producer: "mulino-verde",
    category: "grains",
    price: 9,
    size: "500 g",
    shape: "box",
    colors: { body: "#d6c08e", label: "#1f1b16", accent: "#a84b29" },
    notes: "Thick, wheaty, firm bite",
    description:
      "A thicker spaghetti, slow-dried for 48 hours. Stands up to oil-based and tomato sauces.",
    use: "Boil 13 minutes. Finish in the pan with a ladle of pasta water.",
  },
];

export const FREE_SHIPPING = 60;
export const SHIPPING_FEE = 6;

export const byId = (list, id) => list.find((x) => x.id === id);
export const producerOf = (p) => byId(PRODUCERS, p.producer);
export const categoryOf = (p) => byId(CATEGORIES, p.category);
export const money = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
