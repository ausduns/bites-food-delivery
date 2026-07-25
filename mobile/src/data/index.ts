import { Category, Restaurant, MenuItem, Order } from "@/types";

export const categories: Category[] = [
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "burgers", name: "Burgers", icon: "🍔" },
  { id: "healthy", name: "Healthy", icon: "🥗" },
  { id: "mexican", name: "Mexican", icon: "🌮" },
  { id: "chinese", name: "Chinese", icon: "🥡" },
  { id: "italian", name: "Italian", icon: "🍝" },
  { id: "indian", name: "Indian", icon: "🍛" },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Truffle & Thyme",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    rating: 4.8,
    reviewCount: 2341,
    deliveryTime: "20-30 min",
    deliveryFee: "$1.99",
    categories: ["italian", "pizza"],
    distance: "0.8 mi",
    isPromoted: true,
    promotion: "Free delivery over $20",
  },
  {
    id: "2",
    name: "Sakura House",
    image:
      "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600&h=400&fit=crop",
    rating: 4.7,
    reviewCount: 1856,
    deliveryTime: "25-35 min",
    deliveryFee: "$2.49",
    categories: ["sushi"],
    distance: "1.2 mi",
  },
  {
    id: "3",
    name: "Burger Republic",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 3220,
    deliveryTime: "15-25 min",
    deliveryFee: "$0.99",
    categories: ["burgers"],
    distance: "0.5 mi",
  },
  {
    id: "4",
    name: "Green Bowl Co.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 943,
    deliveryTime: "20-30 min",
    deliveryFee: "$1.49",
    categories: ["healthy"],
    distance: "0.9 mi",
    promotion: "New: Summer menu",
  },
  {
    id: "5",
    name: "Taqueria El Fuego",
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
    rating: 4.4,
    reviewCount: 1678,
    deliveryTime: "20-35 min",
    deliveryFee: "$1.99",
    categories: ["mexican"],
    distance: "1.5 mi",
  },
  {
    id: "6",
    name: "Dragon Wok",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop",
    rating: 4.3,
    reviewCount: 2100,
    deliveryTime: "25-40 min",
    deliveryFee: "$2.99",
    categories: ["chinese"],
    distance: "1.8 mi",
  },
  {
    id: "7",
    name: "Curry Kingdom",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop",
    rating: 4.6,
    reviewCount: 1234,
    deliveryTime: "30-45 min",
    deliveryFee: "$2.49",
    categories: ["indian"],
    distance: "2.1 mi",
  },
  {
    id: "8",
    name: "Pasta Paradise",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop",
    rating: 4.5,
    reviewCount: 1567,
    deliveryTime: "20-30 min",
    deliveryFee: "$1.99",
    categories: ["italian", "pizza"],
    distance: "1.1 mi",
  },
];

export const menuItems: Record<string, MenuItem[]> = {
  "1": [
    {
      id: "t1",
      name: "Truffle Mushroom Risotto",
      description:
        "Arborio rice with wild mushrooms, truffle oil, parmesan crisp",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "t2",
      name: "Margherita Classica",
      description:
        "San Marzano tomatoes, fresh mozzarella, basil, extra virgin olive oil",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "t3",
      name: "Burrata & Prosciutto",
      description:
        "Creamy burrata, aged prosciutto, arugula, balsamic glaze",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=200&h=200&fit=crop",
      category: "Starters",
    },
    {
      id: "t4",
      name: "Wild Mushroom Tagliatelle",
      description:
        "Handmade pasta, porcini cream, truffle pecorino, chive oil",
      price: 21.99,
      image:
        "https://images.unsplash.com/photo-1556761223-4c4282c73f77?w=200&h=200&fit=crop",
      category: "Mains",
    },
    {
      id: "t5",
      name: "Tiramisu Classico",
      description:
        "Espresso-soaked ladyfingers, mascarpone, cocoa, dark chocolate",
      price: 10.99,
      image:
        "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&h=200&fit=crop",
      category: "Desserts",
    },
    {
      id: "t6",
      name: "Italian Lemonade",
      description: "Fresh-squeezed lemons, mint, sparkling water",
      price: 6.99,
      image:
        "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200&h=200&fit=crop",
      category: "Drinks",
    },
  ],
  "2": [
    {
      id: "s1",
      name: "Omakase Sushi Set",
      description: "Chef's selection 12-piece nigiri, miso soup",
      price: 32.99,
      image:
        "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "s2",
      name: "Spicy Tuna Roll",
      description: "Bluefin tuna, spicy mayo, cucumber, tobiko",
      price: 15.99,
      image:
        "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "s3",
      name: "Edamame & Sea Salt",
      description: "Steamed soybeans, Maldon sea salt, yuzu zest",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&h=200&fit=crop",
      category: "Starters",
    },
    {
      id: "s4",
      name: "Salmon Teriyaki Bowl",
      description: "Grilled salmon, teriyaki glaze, steamed rice, pickled ginger",
      price: 19.99,
      image:
        "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=200&h=200&fit=crop",
      category: "Mains",
    },
    {
      id: "s5",
      name: "Mochi Ice Cream Trio",
      description: "Matcha, mango, strawberry mochi",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop",
      category: "Desserts",
    },
    {
      id: "s6",
      name: "Matcha Latte",
      description: "Ceremonial grade matcha, oat milk, honey",
      price: 5.99,
      image:
        "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=200&h=200&fit=crop",
      category: "Drinks",
    },
  ],
  "3": [
    {
      id: "b1",
      name: "The Republic Burger",
      description:
        "Double smash patty, aged cheddar, caramelized onion, special sauce",
      price: 13.99,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "b2",
      name: "Truffle Fries",
      description: "Crispy fries, truffle oil, parmesan, garlic aioli dip",
      price: 8.99,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200&h=200&fit=crop",
      category: "Starters",
    },
    {
      id: "b3",
      name: "Fried Chicken Sandwich",
      description:
        "Buttermilk fried chicken, slaw, pickles, spicy honey on brioche",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&h=200&fit=crop",
      category: "Mains",
    },
    {
      id: "b4",
      name: "Milkshake Stack",
      description: "Vanilla bean, chocolate fudge, strawberry — pick two",
      price: 7.99,
      image:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=200&fit=crop",
      category: "Desserts",
    },
  ],
  "4": [
    {
      id: "g1",
      name: "Goddess Bowl",
      description:
        "Quinoa, avocado, roasted sweet potato, kale, tahini dressing",
      price: 14.99,
      image:
        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "g2",
      name: "Acai Power Bowl",
      description: "Blended acai, banana, granola, fresh berries, honey drizzle",
      price: 12.99,
      image:
        "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200&h=200&fit=crop",
      category: "Popular",
      isPopular: true,
    },
    {
      id: "g3",
      name: "Green Detox Smoothie",
      description: "Spinach, kale, pineapple, ginger, coconut water",
      price: 9.99,
      image:
        "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=200&h=200&fit=crop",
      category: "Drinks",
    },
  ],
};

function generateItemsForRestaurant(
  restaurantId: string,
  restaurantName: string
): MenuItem[] {
  const categories = ["Popular", "Starters", "Mains", "Desserts", "Drinks"];
  const items: MenuItem[] = [];
  let idx = 0;

  const templates: Omit<MenuItem, "id" | "category" | "image" | "price">[] = [
    {
      name: "Signature Dish",
      description: "Our chef's signature creation with seasonal ingredients",
      isPopular: true,
    },
    {
      name: "Crispy Calamari",
      description: "Lightly battered, served with spicy marinara and lemon aioli",
      isPopular: false,
    },
    {
      name: "Grilled Entrée",
      description: "Fire-grilled to perfection, served with roasted vegetables",
      isPopular: false,
    },
    {
      name: "Chocolate Lava Cake",
      description: "Warm molten center, vanilla bean ice cream, berry compote",
      isPopular: false,
    },
    {
      name: "Signature Cocktail",
      description: "House-made infusion, fresh citrus, premium spirits",
      isPopular: false,
    },
  ];

  for (const cat of categories) {
    const template = templates[idx % templates.length];
    items.push({
      id: `${restaurantId}-${idx}`,
      name:
        cat === "Popular"
          ? template.name
          : `${template.name} ${idx + 1}`,
      description: template.description,
      price: 8.99 + idx * 3,
      image: `https://images.unsplash.com/photo-15460${String(10770 + idx).slice(
        0,
        5
      )}?w=200&h=200&fit=crop`,
      category: cat,
      isPopular: cat === "Popular",
    });
    idx++;
  }

  return items;
}

for (const r of restaurants) {
  if (!menuItems[r.id]) {
    menuItems[r.id] = generateItemsForRestaurant(r.id, r.name);
  }
}

export const mockOrder: Order = {
  id: "ORD-8291",
  restaurantName: "Truffle & Thyme",
  items: [
    {
      id: "t1",
      name: "Truffle Mushroom Risotto",
      description:
        "Arborio rice with wild mushrooms, truffle oil, parmesan crisp",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&h=200&fit=crop",
      category: "Mains",
      quantity: 1,
      restaurantId: "1",
      restaurantName: "Truffle & Thyme",
    },
    {
      id: "t3",
      name: "Burrata & Prosciutto",
      description:
        "Creamy burrata, aged prosciutto, arugula, balsamic glaze",
      price: 16.99,
      image:
        "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=200&h=200&fit=crop",
      category: "Starters",
      quantity: 2,
      restaurantId: "1",
      restaurantName: "Truffle & Thyme",
    },
  ],
  total: 58.96,
  status: "on-the-way",
  estimatedDelivery: "12:45 PM",
  progress: 0.65,
};
