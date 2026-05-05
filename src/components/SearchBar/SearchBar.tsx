import css from "./SearchBar.module.css";

interface Props {
  onSubmit: (q: string) => void;
}

export default function SearchBar({ onSubmit }: Props) {
  return (
    <form
      className={css.form}
      onSubmit={(e) => {
        e.preventDefault();
        const q = (e.currentTarget.elements.namedItem("query") as HTMLInputElement).value;
        if (!q) return;
        onSubmit(q);
      }}
    >
      <input name="query" className={css.input} />
      <button className={css.button}>Search</button>
    </form>
  );
}