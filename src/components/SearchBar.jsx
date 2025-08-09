/** @jsxImportSource react */
import { useState, useEffect } from "react";
import {
  Select,
  Option,
} from "@material-tailwind/react";

export default function SearchBar({ onFilter }) {
  /* ---------------- state ---------------- */
  const [type, setType]   = useState("");   // "", "1", "2", "3"
  const [theme, setTheme] = useState("");   // id del tema
  const [q, setQ]         = useState("");

  /* ------------ helpers / querystring ------------- */
  const buildQS = () => {
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (type)     p.set("type", type);
    if (theme)    p.set("themeId", theme);
    return p.toString();
  };

  /* ---------- notify parent on every change ---------- */
  useEffect(() => {
    onFilter(buildQS());
  }, [q, type, theme]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(buildQS());
  };

  /* ---------- UI helpers ---------- */
  const Radio = (val, label, icon) => (
    <label
      key={val}
      className={`
        px-4 py-2 first:rounded-l-lg last:rounded-r-lg border
        ${type === val ? "bg-blue-600 text-white" : "bg-white text-blue-600"}
        cursor-pointer select-none
      `}
    >
      <input
        type="radio"
        className="sr-only"
        name="type"
        value={val}
        checked={type === val}
        onChange={(e) => setType(e.target.value)}
      />
      <span className="flex items-center gap-1">{icon}{label}</span>
    </label>
  );

  /* -------------- render --------------- */
  return (
  
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* radios */}
        <div
          className="inline-flex overflow-hidden border border-blue-600 rounded-lg"
          role="group"
          aria-label="Filtrar por tipo de canto"
        >
          {Radio("",  "General",    "🎵")}
          {Radio("1", "Himnos",     "📖")}
          {Radio("2", "Coros",      "🎶")}
          {Radio("3", "Especiales", "📄")}
        </div>

        {/* select + input + botón */}
        <div className="flex flex-wrap gap-2 items-center">
          <Select
            label="Temas"
            value={theme || undefined}   /* dejar undefined si está vacío */
            onChange={(val) => setTheme(val)}
            className="bg-white min-w-[8rem]"
            id="select-temas"
          >
            <Option value="">Todos</Option>
            <Option value="1">Adoración</Option>
            <Option value="2">Agradecimiento</Option>
            <Option value="3">Alabanza</Option>
            <Option value="13">Fe</Option>
          </Select>

          <input
            className="flex-1 border rounded px-2 py-1 min-w-[12rem]"
            placeholder="Buscar..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />

          <button
            type="submit"
            className="border border-green-600 text-green-600 px-4 py-1 rounded"
          >
            Buscar
          </button>
        </div>
      </form>
  );
}
