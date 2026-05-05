import { createPortal } from "react-dom";
import type { AirConditioner } from "../../types/airConditioner";
import css from "./AirConditionerModal.module.css";

export default function AirModal({ item, onClose }: {
  item: AirConditioner;
  onClose: () => void;
}) {
  return createPortal(
    <div className={css.backdrop} onClick={onClose}>
      <div className={css.modal}>
        <button onClick={onClose}>X</button>
        <img src={item.image} />
        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </div>
    </div>,
    document.body
  );
}