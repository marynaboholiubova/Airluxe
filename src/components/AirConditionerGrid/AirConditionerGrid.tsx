import type { AirConditioner } from "../../types/airConditioner";
import css from "./AirConditionerGrid.module.css";

export default function AirGrid({ items, onSelect }: {
  items: AirConditioner[];
  onSelect: (i: AirConditioner) => void;
}) {
  return (
    <ul className={css.grid}>
      {items.map((i) => (
        <li key={i.id}>
          <div className={css.card} onClick={() => onSelect(i)}>
            <img src={i.image} className={css.image} />
            <h3>{i.title}</h3>
            <p>{i.price} €</p>
          </div>
        </li>
      ))}
    </ul>
  );
}