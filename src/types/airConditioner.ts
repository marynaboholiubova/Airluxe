export interface AirConditioner {
  id: number;
  title: string;
  brand: "Toshiba" | "Daikin" | "Mitsubishi" | "Sinclair";
  price: number;
  power: number;
  image: string;
  description: string;
}