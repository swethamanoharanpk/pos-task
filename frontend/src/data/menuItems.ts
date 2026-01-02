export interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Margherita Pizza",
    price: 8.99,
    image: "https://placehold.co/300x200/ff6b6b/ffffff?text=Pizza",
    category: "Food"
  },
  {
    id: 2,
    name: "Cheeseburger",
    price: 6.49,
    image: "https://placehold.co/300x200/ffa502/ffffff?text=Burger",
    category: "Food"
  },
  {
    id: 3,
    name: "Caesar Salad",
    price: 5.99,
    image: "https://placehold.co/300x200/7bed9f/ffffff?text=Salad",
    category: "Food"
  },
  {
    id: 4,
    name: "Chicken Alfredo",
    price: 12.99,
    image: "https://placehold.co/300x200/70a1ff/ffffff?text=Pasta",
    category: "Food"
  },
  {
    id: 5,
    name: "Sushi Roll",
    price: 10.99,
    image: "https://placehold.co/300x200/5352ed/ffffff?text=Sushi",
    category: "Food"
  },
  {
    id: 6,
    name: "Tacos",
    price: 4.99,
    image: "https://placehold.co/300x200/ff4757/ffffff?text=Tacos",
    category: "Food"
  },
  {
    id: 7,
    name: "Pancakes",
    price: 7.49,
    image: "https://placehold.co/300x200/eccc68/ffffff?text=Pancakes",
    category: "Food"
  },
  {
    id: 8,
    name: "Spaghetti Bolognese",
    price: 11.99,
    image: "https://placehold.co/300x200/ff6348/ffffff?text=Spaghetti",
    category: "Food"
  },
  {
    id: 9,
    name: "Grilled Cheese",
    price: 3.99,
    image: "https://placehold.co/300x200/f1c40f/ffffff?text=Cheese",
    category: "Food"
  },
  {
    id: 10,
    name: "Steak",
    price: 18.99,
    image: "https://placehold.co/300x200/2f3542/ffffff?text=Steak",
    category: "Food"
  },
  {
    id: 11,
    name: "Chicken Wings",
    price: 9.49,
    image: "https://placehold.co/300x200/c0392b/ffffff?text=Wings",
    category: "Food"
  },
  {
    id: 12,
    name: "French Fries",
    price: 2.99,
    image: "https://placehold.co/300x200/f39c12/ffffff?text=Fries",
    category: "Food"
  }
];
