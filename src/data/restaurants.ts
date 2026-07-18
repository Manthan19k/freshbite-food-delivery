export type DietTag = "Veg" | "Non-Veg" | "Vegan" | "Gluten-Free";

export type MenuItem = {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: DietTag[];
  ingredients: string[];
  nutrition: { calories: number; protein: number; carbs: number; fat: number };
  rating: number;
  featured?: boolean;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  priceLevel: 1 | 2 | 3;
  deliveryTime: string;
  image: string;
  description: string;
};

export const categories = [
  { id: "pizza", name: "Pizza", emoji: "🍕" },
  { id: "burger", name: "Burgers", emoji: "🍔" },
  { id: "sushi", name: "Sushi", emoji: "🍣" },
  { id: "salad", name: "Salads", emoji: "🥗" },
  { id: "dessert", name: "Desserts", emoji: "🍰" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
  { id: "indian", name: "Indian", emoji: "🍛" },
  { id: "mexican", name: "Mexican", emoji: "🌮" },
];

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=800&q=70`;

export const restaurants: Restaurant[] = [
  {
    id: "bella-napoli",
    name: "Bella Napoli",
    cuisine: "Italian",
    rating: 4.7,
    priceLevel: 2,
    deliveryTime: "25-35 min",
    image: img("photo-1555396273-367ea4eb4db5"),
    description: "Wood-fired pizzas and handmade pasta from Naples.",
  },
  {
    id: "smash-house",
    name: "Smash House",
    cuisine: "American",
    rating: 4.5,
    priceLevel: 2,
    deliveryTime: "20-30 min",
    image: img("photo-1568901346375-23c9450c58cd"),
    description: "Juicy smash burgers, crispy fries, milkshakes.",
  },
  {
    id: "sakura",
    name: "Sakura Sushi",
    cuisine: "Japanese",
    rating: 4.8,
    priceLevel: 3,
    deliveryTime: "30-40 min",
    image: img("photo-1579584425555-c3ce17fd4351"),
    description: "Fresh nigiri, rolls and ramen crafted by master chefs.",
  },
  {
    id: "green-bowl",
    name: "Green Bowl",
    cuisine: "Healthy",
    rating: 4.6,
    priceLevel: 2,
    deliveryTime: "15-25 min",
    image: img("photo-1512621776951-a57141f2eefd"),
    description: "Vibrant salads, grain bowls and cold-pressed juices.",
  },
  {
    id: "spice-route",
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.7,
    priceLevel: 2,
    deliveryTime: "30-40 min",
    image: img("photo-1585937421612-70a008356fbe"),
    description: "Rich curries, tandoori flames and fresh naan.",
  },
  {
    id: "el-corazon",
    name: "El Corazón",
    cuisine: "Mexican",
    rating: 4.4,
    priceLevel: 1,
    deliveryTime: "20-30 min",
    image: img("photo-1565299585323-38d6b0865b47"),
    description: "Street tacos, burritos and salsas made from scratch.",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "margherita",
    restaurantId: "bella-napoli",
    name: "Margherita Classica",
    description: "San Marzano tomato, buffalo mozzarella, fresh basil, olive oil.",
    price: 14.5,
    image: img("photo-1604382354936-07c5d9983bd3"),
    tags: ["Veg"],
    ingredients: ["Tomato", "Mozzarella", "Basil", "Olive oil", "Sea salt"],
    nutrition: { calories: 780, protein: 28, carbs: 92, fat: 30 },
    rating: 4.8,
    featured: true,
  },
  {
    id: "truffle-pasta",
    restaurantId: "bella-napoli",
    name: "Truffle Tagliatelle",
    description: "Hand-rolled pasta, black truffle, parmigiano cream.",
    price: 22,
    image: img("photo-1621996346565-e3dbc646d9a9"),
    tags: ["Veg"],
    ingredients: ["Pasta", "Truffle", "Parmesan", "Cream", "Butter"],
    nutrition: { calories: 910, protein: 24, carbs: 78, fat: 52 },
    rating: 4.9,
  },
  {
    id: "smash-double",
    restaurantId: "smash-house",
    name: "Double Smash Burger",
    description: "Two smashed patties, American cheese, house sauce, brioche bun.",
    price: 12.9,
    image: img("photo-1568901346375-23c9450c58cd"),
    tags: ["Non-Veg"],
    ingredients: ["Beef", "Cheese", "Brioche", "Pickles", "Onion"],
    nutrition: { calories: 860, protein: 44, carbs: 48, fat: 55 },
    rating: 4.7,
    featured: true,
  },
  {
    id: "crispy-fries",
    restaurantId: "smash-house",
    name: "Crispy Golden Fries",
    description: "Twice-fried, sea salt, herb dust, chipotle aioli.",
    price: 5.5,
    image: img("photo-1573080496219-bb080dd4f877"),
    tags: ["Veg", "Vegan"],
    ingredients: ["Potato", "Sea salt", "Herbs", "Chipotle aioli"],
    nutrition: { calories: 480, protein: 5, carbs: 60, fat: 22 },
    rating: 4.5,
  },
  {
    id: "salmon-nigiri",
    restaurantId: "sakura",
    name: "Salmon Nigiri (6 pcs)",
    description: "Sashimi-grade salmon over seasoned sushi rice.",
    price: 16,
    image: img("photo-1579584425555-c3ce17fd4351"),
    tags: ["Non-Veg", "Gluten-Free"],
    ingredients: ["Salmon", "Sushi rice", "Wasabi", "Rice vinegar"],
    nutrition: { calories: 420, protein: 28, carbs: 52, fat: 10 },
    rating: 4.9,
    featured: true,
  },
  {
    id: "rainbow-roll",
    restaurantId: "sakura",
    name: "Rainbow Roll",
    description: "California roll wrapped in tuna, salmon, avocado.",
    price: 18.5,
    image: img("photo-1611143669185-af224c5e3252"),
    tags: ["Non-Veg"],
    ingredients: ["Tuna", "Salmon", "Avocado", "Crab", "Rice"],
    nutrition: { calories: 560, protein: 32, carbs: 60, fat: 18 },
    rating: 4.8,
  },
  {
    id: "buddha-bowl",
    restaurantId: "green-bowl",
    name: "Buddha Grain Bowl",
    description: "Quinoa, roasted veg, chickpeas, tahini dressing.",
    price: 13,
    image: img("photo-1512621776951-a57141f2eefd"),
    tags: ["Vegan", "Veg", "Gluten-Free"],
    ingredients: ["Quinoa", "Chickpeas", "Kale", "Sweet potato", "Tahini"],
    nutrition: { calories: 620, protein: 22, carbs: 74, fat: 24 },
    rating: 4.7,
    featured: true,
  },
  {
    id: "caesar",
    restaurantId: "green-bowl",
    name: "Kale Caesar",
    description: "Baby kale, parmesan crisp, sourdough croutons.",
    price: 11,
    image: img("photo-1546793665-c74683f339c1"),
    tags: ["Veg"],
    ingredients: ["Kale", "Parmesan", "Croutons", "Anchovy dressing"],
    nutrition: { calories: 380, protein: 14, carbs: 22, fat: 24 },
    rating: 4.5,
  },
  {
    id: "butter-chicken",
    restaurantId: "spice-route",
    name: "Butter Chicken",
    description: "Tandoori chicken in silky tomato-cream gravy.",
    price: 16.5,
    image: img("photo-1585937421612-70a008356fbe"),
    tags: ["Non-Veg", "Gluten-Free"],
    ingredients: ["Chicken", "Tomato", "Cream", "Butter", "Spices"],
    nutrition: { calories: 720, protein: 42, carbs: 22, fat: 48 },
    rating: 4.8,
    featured: true,
  },
  {
    id: "paneer-tikka",
    restaurantId: "spice-route",
    name: "Paneer Tikka",
    description: "Charred cottage cheese, bell peppers, mint chutney.",
    price: 13.5,
    image: img("photo-1626200419199-391ae4be7a41"),
    tags: ["Veg", "Gluten-Free"],
    ingredients: ["Paneer", "Yogurt", "Bell peppers", "Spices"],
    nutrition: { calories: 520, protein: 28, carbs: 18, fat: 36 },
    rating: 4.6,
  },
  {
    id: "al-pastor",
    restaurantId: "el-corazon",
    name: "Tacos al Pastor (3)",
    description: "Marinated pork, pineapple, cilantro, corn tortillas.",
    price: 10.5,
    image: img("photo-1565299585323-38d6b0865b47"),
    tags: ["Non-Veg", "Gluten-Free"],
    ingredients: ["Pork", "Pineapple", "Cilantro", "Onion", "Corn tortilla"],
    nutrition: { calories: 540, protein: 30, carbs: 42, fat: 24 },
    rating: 4.6,
    featured: true,
  },
  {
    id: "veggie-burrito",
    restaurantId: "el-corazon",
    name: "Veggie Burrito",
    description: "Black beans, rice, guacamole, pico, chipotle salsa.",
    price: 9.5,
    image: img("photo-1626700051175-6818013e1d4f"),
    tags: ["Veg", "Vegan"],
    ingredients: ["Beans", "Rice", "Guacamole", "Salsa", "Tortilla"],
    nutrition: { calories: 640, protein: 18, carbs: 88, fat: 20 },
    rating: 4.4,
  },
];

export const offers = [
  { code: "WELCOME10", title: "10% off your first order", desc: "New here? Save on your welcome meal.", discount: 0.1 },
  { code: "FREESHIP", title: "Free delivery over ₹2000", desc: "Bigger orders, zero delivery fee.", discount: 0 },
  { code: "WEEKEND20", title: "20% off weekends", desc: "Saturday & Sunday feasts on us.", discount: 0.2 },
];

export const reviews = [
  { name: "Amelia R.", text: "FreshBite is my Friday night ritual. The truffle pasta arrived hot and perfect.", rating: 5 },
  { name: "Marcus T.", text: "Fastest delivery in town. The Buddha bowl is legit.", rating: 5 },
  { name: "Priya S.", text: "Love the variety — went from butter chicken to sushi in one week.", rating: 4 },
];

export const findItem = (id: string) => menuItems.find((m) => m.id === id);
export const findRestaurant = (id: string) => restaurants.find((r) => r.id === id);
export const itemsByRestaurant = (id: string) =>
  menuItems.filter((m) => m.restaurantId === id);
