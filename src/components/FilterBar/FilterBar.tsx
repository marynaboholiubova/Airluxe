import css from "./FilterBar.module.css";

export default function FilterBar({ onFilter }: any) {
  const brands = ["All", "Toshiba", "Daikin", "Mitsubishi", "Sinclair"];

  return (
    <div className={css.wrapper}>
      {brands.map((b) => (
        <button key={b} onClick={() => onFilter(b === "All" ? "" : b)}>
          {b}
        </button>
      ))}
    </div>
  );
}