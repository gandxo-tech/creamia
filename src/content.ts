// Every string, price and piece of seed data for the Creamia yogurt shop.
// Edit here first; the pages only lay this out.

/** All imagery routes through this one helper. Swap the files in
 *  public/images (same names) for real photography, or point IMAGE_BASE at a CDN. */
const IMAGE_URLS: Record<string, string> = {
  "box-citrus": "https://i.ibb.co/27zny8HF/box-citrus.webp",
  "box-sanguinelle": "https://i.ibb.co/27zny8HF/box-citrus.webp",
  "farm-hill": "https://i.ibb.co/xtdq4RG3/farm-hill.webp",
  "harvest": "https://i.ibb.co/GQjw4yjC/harvest.webp",
  "jar-arance": "https://i.ibb.co/XZZC57X6/jar-arance.webp",
  "jar-basilico": "https://i.ibb.co/YBpmTtNF/jar-basilico.webp",
  "jar-caponata": "https://i.ibb.co/XrcVzvr1/jar-caponata.webp",
  "jar-fichi": "https://i.ibb.co/LDYsMz7S/jar-fichi.webp",
  "jar-gelsi": "https://i.ibb.co/1fvNpNw9/jar-gelsi.webp",
  "jar-limone": "https://i.ibb.co/dJbyBgSg/jar-limone.webp",
  "jar-rosso": "https://i.ibb.co/S8pk3G3/jar-rosso.webp",
  "jar-smeraldo": "https://i.ibb.co/V0n3LwZB/jar-smeraldo.webp",
  "kitchen": "https://i.ibb.co/XryX5q4n/kitchen.webp",
  "r-bruschetta": "https://i.ibb.co/2X1S87N/r-bruschetta.webp",
  "r-cake": "https://i.ibb.co/B2GnhRjD/r-cake.webp",
  "r-crostini": "https://i.ibb.co/GQTWBKPc/r-crostini.webp",
  "r-pasta": "https://i.ibb.co/Q7phb6nn/r-pasta.webp",
  "r-tart": "https://i.ibb.co/zVzPv1Kg/r-tart.webp",
}
export const img = (name: string) => IMAGE_URLS[name] ?? `/images/${name}.webp`

export const brand = {
  name: 'Creamia',
  word: 'Creamia',
  sub: 'Yogurt',
  tagline: 'Artisanal yogurts, cultured slowly and jarred by hand',
  place: 'La ferme Creamia, in the green valley',
  email: 'bonjour@creamia.example',
  phone: '+33 0000 000 000',
  founded: 1987,
}

export type Currency = 'EUR' | 'USD'
export const currencies: { id: Currency; symbol: string; label: string; rate: number }[] = [
  { id: 'EUR', symbol: '€', label: 'Prices in euro', rate: 1 },
  { id: 'USD', symbol: '$', label: 'Prices in US dollars', rate: 1.09 },
]

export const nav = [
  { to: '/shop', label: 'The dairy', note: 'All yogurts' },
  { to: '/farm', label: 'Our farm', note: 'Three generations' },
  { to: '/recipes', label: 'Recipes', note: 'Cook with a pot' },
  { to: '/bag', label: 'Your bag', note: 'Cart and checkout' },
]

export type Category = 'Plain' | 'Fruit' | 'Specialty'
export const categories: { id: Category; title: string; blurb: string; image: string; tint: string }[] = [
  { id: 'Plain', title: 'Plain', blurb: 'Slow-cultured, nothing added.', image: 'jar-smeraldo', tint: '#f6ece2' },
  { id: 'Fruit', title: 'Fruit', blurb: 'Real fruit, folded by hand.', image: 'jar-rosso', tint: '#f4b1a0' },
  { id: 'Specialty', title: 'Specialty', blurb: 'Honey, vanilla and the rest.', image: 'jar-limone', tint: '#f5e39a' },
]

export type Size = { id: string; label: string; price: number }
export type Product = {
  slug: string
  name: string
  kind: string
  category: Category
  image: string
  aspect: number
  label?: { y: number; color: string }
  tint: string
  tintInk: string
  ring: string
  sizes: Size[]
  short: string
  description: string
  ingredients: string
  pairings: string[]
  badges: string[]
  season: string
  recipes: string[]
}

export const products: Product[] = [
  {
    slug: 'nature', aspect: 0.539, label: { y: 72, color: '#f6ece2' },
    name: 'Nature', kind: 'Plain yogurt', category: 'Plain', image: 'jar-smeraldo',
    tint: '#f6ece2', tintInk: '#33141a', ring: 'NATURE · SLOW CULTURED · ',
    sizes: [{ id: '125', label: '125 g pot', price: 2.9 }, { id: '4x125', label: 'Four pots', price: 10.5 }],
    short: 'Whole milk, cultures and time. Nothing else.',
    description: 'Our daily yogurt. Whole milk from the valley herd, cultured slowly overnight at low temperature. Thick, tangy and clean. Eat it plain, with fruit, or as a base for everything.',
    ingredients: 'Whole cow milk, live cultures (L. bulgaricus, S. thermophilus).',
    pairings: ['Fresh fruit', 'Granola', 'Honey'], badges: ['Bestseller', 'Live cultures'], season: 'Year round', recipes: ['parfait'],
  },
  {
    slug: 'vanille', aspect: 0.562, label: { y: 55, color: '#f6ece2' },
    name: 'Vanille', kind: 'Vanilla yogurt', category: 'Specialty', image: 'jar-basilico',
    tint: '#f5e39a', tintInk: '#4f4006', ring: 'VANILLE · MADAGASCAR · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.4 }, { id: '4x125', label: 'Four pots', price: 12.5 }],
    short: 'Real vanilla bean, scraped by hand.',
    description: 'Madagascar vanilla pods split and scraped into our plain yogurt. The seeds speckle every spoonful. Sweetened only by the milk.',
    ingredients: 'Whole cow milk, vanilla bean, live cultures.', pairings: ['Berries', 'Shortbread', 'Coffee'], badges: ['Vegetarian'], season: 'Year round', recipes: [],
  },
  {
    slug: 'fraise', aspect: 0.569, label: { y: 66, color: '#ffffff' },
    name: 'Fraise', kind: 'Strawberry yogurt', category: 'Fruit', image: 'jar-rosso',
    tint: '#f4b1a0', tintInk: '#6a120c', ring: 'FRAISE · PICKED AT DAWN · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.2 }, { id: '4x125', label: 'Four pots', price: 11.9 }],
    short: 'Wild strawberries folded into thick yogurt.',
    description: 'Strawberries picked at dawn in June, cooked down with a little sugar and folded by hand into our yogurt. Pink, bright and not too sweet.',
    ingredients: 'Whole cow milk, strawberries 18%, cane sugar, live cultures.', pairings: ['Muesli', 'Pancakes', 'Mint'], badges: ['Seasonal', 'Live cultures'], season: 'Harvest in June', recipes: ['smoothie'],
  },
  {
    slug: 'myrtille', aspect: 0.564, label: { y: 55, color: '#ffffff' },
    name: 'Myrtille', kind: 'Blueberry yogurt', category: 'Fruit', image: 'jar-gelsi',
    tint: '#b9c0e6', tintInk: '#232a5c', ring: 'MYRTILLE · SAUVAGE · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.4 }, { id: '4x125', label: 'Four pots', price: 12.5 }],
    short: 'Wild blueberries from the high meadows.',
    description: 'Wild blueberries from the high meadows, cooked to a deep purple compote and swirled through our yogurt. Tart, dark and full of flavour.',
    ingredients: 'Whole cow milk, wild blueberries 16%, cane sugar, live cultures.', pairings: ['Walnuts', 'Oats', 'Lemon zest'], badges: ['Vegan option'], season: 'Harvest in August', recipes: [],
  },
  {
    slug: 'miel', aspect: 0.556, label: { y: 55, color: '#5c1724' },
    name: 'Miel', kind: 'Honey yogurt', category: 'Specialty', image: 'jar-limone',
    tint: '#f9d6a2', tintInk: '#5a3000', ring: 'MIEL · MONTAGNE · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.3 }, { id: '4x125', label: 'Four pots', price: 12.2 }],
    short: 'Mountain honey drizzled into thick yogurt.',
    description: 'Raw honey from hives above the valley, warmed gently and folded into our yogurt. Floral, golden and barely sweet.',
    ingredients: 'Whole cow milk, raw mountain honey 8%, live cultures.', pairings: ['Figs', 'Nuts', 'Cinnamon'], badges: ['Organic'], season: 'Year round', recipes: ['frozen'],
  },
  {
    slug: 'citron', aspect: 0.501, label: { y: 56, color: '#ffffff' },
    name: 'Citron', kind: 'Lemon yogurt', category: 'Specialty', image: 'jar-arance',
    tint: '#f6b98a', tintInk: '#6b2508', ring: 'CITRON · ZESTE · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.2 }, { id: '4x125', label: 'Four pots', price: 11.9 }],
    short: 'Bright lemon zest in creamy yogurt.',
    description: 'Unwaxed lemons zested and juiced into our yogurt with a little sugar. Sharp, sunny and refreshing.',
    ingredients: 'Whole cow milk, lemon 12%, cane sugar, live cultures.', pairings: ['Shortbread', 'Berries', 'Mint'], badges: ['Organic'], season: 'Harvest in March', recipes: [],
  },
  {
    slug: 'mangue', aspect: 0.553, label: { y: 54, color: '#fff6e6' },
    name: 'Mangue', kind: 'Mango and passion yogurt', category: 'Fruit', image: 'jar-fichi',
    tint: '#e8c27a', tintInk: '#4e3104', ring: 'MANGUE · PASSION · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.5 }, { id: '4x125', label: 'Four pots', price: 12.9 }],
    short: 'Ripe mango and passion fruit.',
    description: 'Ripe mango puree and fresh passion fruit folded into our yogurt. Tropical, bright and creamy.',
    ingredients: 'Whole cow milk, mango 15%, passion fruit 5%, cane sugar, live cultures.', pairings: ['Coconut', 'Lime', 'Granola'], badges: ['New'], season: 'Year round', recipes: [],
  },
  {
    slug: 'coco', aspect: 0.526, label: { y: 53, color: '#f6ece2' },
    name: 'Coco', kind: 'Coconut yogurt', category: 'Specialty', image: 'jar-caponata',
    tint: '#cdb2d6', tintInk: '#3e1946', ring: 'COCO · NOIX DE COCO · ',
    sizes: [{ id: '125', label: '125 g pot', price: 3.6 }, { id: '4x125', label: 'Four pots', price: 13.2 }],
    short: 'Coconut milk and coconut flakes.',
    description: 'A dairy-free option made from coconut milk, cultured slowly and finished with toasted coconut flakes. Rich, creamy and plant-based.',
    ingredients: 'Coconut milk, coconut flakes, live cultures.', pairings: ['Pineapple', 'Lime', 'Dark chocolate'], badges: ['Vegan', 'Dairy-free'], season: 'Year round', recipes: [],
  },
]

export const heroOrder = ['nature', 'fraise', 'vanille', 'miel', 'myrtille', 'citron', 'mangue', 'coco']

export type Course = 'Breakfast' | 'Snack' | 'Dessert'
export type Recipe = {
  slug: string; title: string; image: string; course: Course; minutes: number; serves: number
  intro: string; products: string[]; ingredients: string[]; steps: string[]
}
export const recipes: Recipe[] = [
  { slug: 'parfait', title: 'Yogurt parfait with granola', image: 'r-crostini', course: 'Breakfast', minutes: 10, serves: 2,
    intro: 'Layered in a glass, ready in minutes.', products: ['nature'],
    ingredients: ['2 pots Creamia Nature', '100 g granola', '1 handful berries', '1 tbsp honey', 'Fresh mint'],
    steps: ['Spoon yogurt into two glasses.', 'Add a layer of granola and berries.', 'Repeat and finish with honey and mint.'] },
  { slug: 'smoothie', title: 'Strawberry yogurt smoothie', image: 'r-pasta', course: 'Breakfast', minutes: 5, serves: 2,
    intro: 'Thick, pink and ready in a blender.', products: ['fraise'],
    ingredients: ['2 pots Creamia Fraise', '1 banana', '100 ml milk', 'Ice cubes'],
    steps: ['Blend all ingredients until smooth.', 'Pour into glasses and serve cold.'] },
  { slug: 'tzatziki', title: 'Tzatziki with yogurt', image: 'r-bruschetta', course: 'Snack', minutes: 15, serves: 4,
    intro: 'A cool dip for warm bread and grilled vegetables.', products: ['nature'],
    ingredients: ['1 pot Creamia Nature', '1 cucumber', '1 garlic clove', '1 tbsp olive oil', 'Dill, salt'],
    steps: ['Grate and drain the cucumber.', 'Mix with yogurt, garlic and oil.', 'Chill and serve with dill.'] },
  { slug: 'gateau', title: 'Yogurt cake', image: 'r-cake', course: 'Dessert', minutes: 60, serves: 8,
    intro: 'The simplest cake, made with a yogurt pot as measure.', products: ['nature'],
    ingredients: ['1 pot Creamia Nature', '2 pots sugar', '3 pots flour', '1 pot oil', '3 eggs', '1 lemon zest'],
    steps: ['Mix all ingredients in a bowl.', 'Pour into a greased tin.', 'Bake at 180°C for 40 minutes.'] },
  { slug: 'frozen', title: 'Frozen yogurt with honey', image: 'r-tart', course: 'Dessert', minutes: 120, serves: 4,
    intro: 'Churned in the freezer, no machine needed.', products: ['miel'],
    ingredients: ['4 pots Creamia Miel', '2 tbsp honey', '1 tsp vanilla'],
    steps: ['Mix all ingredients.', 'Freeze, stirring every 30 minutes.', 'Serve when scoopable.'] },
]

export const home = {
  ringFallback: 'EN FORME DE POT · ',
  discover: 'Discover the yogurt',
  scroll: 'Scroll to discover',
  statement: { eyebrow: 'Since 1987', lead: 'One valley, one herd, and a dairy that never rushes.',
    accent: 'We culture overnight and jar at dawn.', body: 'Everything we sell is cultured on the farm: whole milk, live cultures and time. We jar in small batches and ship straight from the dairy.' },
  bestsellers: { eyebrow: 'From the dairy', title: 'The yogurts we are known for', cta: 'See all yogurts' },
  categories: { eyebrow: 'Shop by shelf', title: 'Three shelves, one dairy' },
  story: { eyebrow: 'Our farm', title: 'The herd our grandfather started', body: 'Grand-père started with six cows in 1987. Today his grandchildren farm the same valley without additives, and culture every pot in the dairy he built.', cta: 'Read our story' },
  recipes: { eyebrow: 'In the kitchen', title: 'What to make with a pot', cta: 'All recipes' },
  promises: [
    { title: 'Made by us', body: 'Every yogurt cultured and jarred on the farm.' },
    { title: 'Small batches', body: 'Cultured in copper vats, 60 pots at a time.' },
    { title: 'Shipped from the dairy', body: 'Packed by hand and sent within two days.' },
    { title: 'Free over €40', body: 'Free tracked delivery across Europe above €40.' },
  ],
}

export const farm = {
  eyebrow: 'Our farm', title: 'Forty years in the same valley',
  intro: 'Creamia is a small family dairy on a green valley floor. Sixty cows, a dairy and a farmhouse kitchen where every pot is still cultured by hand.',
  timeline: [
    { year: '1987', title: 'The first cows', body: 'Grand-père buys six cows and a stone barn, and starts culturing yogurt for the village.' },
    { year: '1999', title: 'The dairy', body: 'A small dairy is built next to the barn. The recipes have not changed.' },
    { year: '2012', title: 'Organic, all the way', body: 'The whole farm is certified organic. The herd grazes on meadow grass all summer.' },
    { year: 'Today', title: 'The third generation', body: 'Marie and Paul run the farm and the dairy, and ship across Europe straight from the valley.' },
  ],
  stats: [{ value: '60', label: 'dairy cows' }, { value: '40', label: 'years of culture' }, { value: '60', label: 'pots per batch' }, { value: '0', label: 'additives' }],
  seasonsTitle: 'What grows when', seasons: [
    { month: 'Jan', crop: 'Winter milk, rich and creamy' }, { month: 'Mar', crop: 'First spring grass' },
    { month: 'Jun', crop: 'Strawberries, wild berries' }, { month: 'Jul', crop: 'Meadow flowers' },
    { month: 'Aug', crop: 'Blueberries, blackberries' }, { month: 'Sep', crop: 'Apples, pears' },
    { month: 'Nov', crop: 'Honey harvest' },
  ],
  kitchenTitle: 'The farmhouse dairy', kitchenBody: 'Our dairy is a converted stone barn at the bottom of the valley. We culture in copper vats, sixty pots at a time, and label every batch with the day it was made. Visitors are welcome on Saturday mornings from April to October.',
  visitCta: 'Write to arrange a visit',
}

export const recipesPage = { eyebrow: 'Recipes', title: 'Cook with a pot', intro: 'Simple dishes from the farmhouse table, each built around something from the dairy.', empty: 'No recipes in this course yet.' }
export const shop = { eyebrow: 'The dairy', title: 'Everything from the valley', intro: 'Plain, fruit and specialty yogurts, cultured and packed by hand at the farm.', searchLabel: 'Search the dairy', searchPlaceholder: 'Strawberry, honey, vanilla…', all: 'Everything', sortLabel: 'Sort by', sorts: [{ id: 'featured', label: 'Featured' }, { id: 'price-asc', label: 'Price, low to high' }, { id: 'price-desc', label: 'Price, high to low' }, { id: 'name', label: 'Name' }], empty: { title: 'Nothing on this shelf', body: 'Try another word or clear the filters.', cta: 'Clear filters' }, stockError: 'We could not check stock just now. Everything is shown as available.' }
export const productPage = { add: 'Add to bag', added: 'Added to bag', soldOut: 'Sold out', lowStock: (n: number) => `Only ${n} left this batch`, inStock: 'In stock, ships in 2 days', checking: 'Checking stock…', sizes: 'Size', quantity: 'Quantity', ingredients: 'Ingredients', pairings: 'Good with', recipes: 'Cook with it', related: 'From the same shelf', notFound: 'We could not find that pot.' }
export const bag = { title: 'Your bag', empty: { title: 'Your bag is empty', body: 'The dairy is full, though.', cta: 'Visit the dairy' }, summary: 'Order summary', subtotal: 'Subtotal', shipping: 'Delivery', discount: 'Discount', total: 'Total', free: 'Free', freeOver: 40, freeNote: (left: string) => `Add ${left} more for free delivery`, freeDone: 'You have free delivery', promoLabel: 'Promo code', promoHint: 'Try CREAMIA10', promoApply: 'Apply', shippingOptions: [{ id: 'standard', label: 'Standard, 3–5 days', price: 6.9 }, { id: 'express', label: 'Express, 1–2 days', price: 12.9 }, { id: 'pickup', label: 'Collect at the dairy', price: 0 }], detailsTitle: 'Delivery details', fields: { name: 'Full name', email: 'Email', address: 'Street address', city: 'Town or city', postcode: 'Postcode', country: 'Country', note: 'Gift note (optional)' }, countries: ['France', 'Belgium', 'Switzerland', 'Germany', 'Spain', 'Netherlands', 'Austria', 'United Kingdom', 'United States'], place: 'Place order', demo: 'This is a demo checkout. No payment is taken.' }
export const order = { title: 'Merci!', body: 'Your order is in. We will pack it by hand and email you when it leaves the dairy.', reference: 'Order reference', missing: 'We could not find that order on this device.', again: 'Keep browsing', history: 'Earlier orders on this device' }
export const footer = { newsletterTitle: 'Letters from the valley', newsletterBody: 'One email a season: what is fresh, what is new in the dairy, and a recipe.', newsletterPlaceholder: 'Your email', newsletterCta: 'Subscribe', newsletterDone: 'Thank you. The next letter goes out with the first spring milk.', columns: [{ title: 'Shop', links: [{ to: '/shop', label: 'All yogurts' }, { to: '/shop?c=Plain', label: 'Plain' }, { to: '/shop?c=Fruit', label: 'Fruit' }, { to: '/shop?c=Specialty', label: 'Specialty' }] }, { title: 'Farm', links: [{ to: '/farm', label: 'Our story' }, { to: '/recipes', label: 'Recipes' }, { to: '/farm#visit', label: 'Visit us' }] }, { title: 'Help', links: [{ to: '/bag', label: 'Your bag' }, { to: '/styleguide', label: 'Style guide' }] }], legal: '© 2026 Creamia. A demo template: names, products and photos are placeholders.' }
export const notFound = { eyebrow: '404', title: 'This path leads off the terrace', body: 'The page you were looking for is not here. Perhaps it was eaten.', cta: 'Back to the dairy' }