import { useState } from "react";
import type { AirConditioner } from "../types/airConditioner";
import { fetchAC } from "../services/acService";

import SearchBar from "../components/SearchBar/SearchBar";
import FilterBar from "../components/FilterBar/FilterBar";
import AirGrid from "../components/AirConditionerGrid/AirConditionerGrid";
import AirModal from "../components/AirConditionerModal/AirConditionerModal";

export default function Catalog() {
  const [items, setItems] = useState<AirConditioner[]>([]);
  const [brand, setBrand] = useState<string>("");
  const [selected, setSelected] = useState<AirConditioner | null>(null);

  // 🔍 пошук
  const handleSearch = async (query: string) => {
    const data = await fetchAC(query);
    setItems(data);
  };

  // 🎛 фільтр
  const filteredItems = items.filter((i) =>
    brand ? i.brand === brand : true
  );

  return (
    <>
      <SearchBar onSubmit={handleSearch} />

      <FilterBar onFilter={setBrand} />

      <AirGrid
        items={filteredItems}
        onSelect={setSelected}
      />

      {selected && (
        <AirModal
          item={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}