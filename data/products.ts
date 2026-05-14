import { Product } from "@/types/products";

export const products: Product[] = [
   {
    id: 1,
    name: "Stronger With You Intensly",
    price: 11000,
    image: require("../assets/img/product/SWYI.png"),
    quantity: 1
  },
  {
    id: 2,
    name: "Creed Aventus 2013",
    price: 20000,
    image: require("../assets/img/product/creedaventus.png"),
    quantity: 1
  },

  {
    id: 3,
    name: "Blue Talisman",
    price: 7000,
    image: require("../assets/img/product/blue_talisman.png"),
    quantity: 1
  },

  {
    id: 4,
    name: "Invictus EDT",
    price: 5000,
    image: require("../assets/img/product/invictus.png"),
    quantity: 1
  },
]

