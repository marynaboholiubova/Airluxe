import axios from "axios";
import type { AirConditioner } from "../types/airConditioner";

interface ApiResponse {
  products: any[];
}

export const fetchAC = async (query: string): Promise<AirConditioner[]> => {
  const response = await axios.get<ApiResponse>(
    `https://dummyjson.com/products/search?q=${query}`
  );

  return response.data.products.map((item) => ({
    id: item.id,
    title: item.title,
    brand: getBrand(item.title),
    price: item.price,
    power: item.stock, // умовно
    image: item.thumbnail,
    description: item.description,
  }));
};

// просте визначення бренду
function getBrand(title: string) {
  if (title.includes("Toshiba")) return "Toshiba";
  if (title.includes("Daikin")) return "Daikin";
  if (title.includes("Mitsubishi")) return "Mitsubishi";
  if (title.includes("Sinclair")) return "Sinclair";
  return "Toshiba";
}