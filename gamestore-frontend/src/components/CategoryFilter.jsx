import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function CategoryFilter({ onCategoryChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    API.get("/categorias/")
      .then((res) => setCategories(res.data))
      .catch(() => console.log("Error al cargar categorías"));
  }, []);

  return (
    <div style={{ marginBottom: "20px" }}>
      <label htmlFor="category-select">Filtrar por Categoría:</label>
      <select
        id="category-select"
        onChange={(e) => onCategoryChange(e.target.value)}
        style={{ marginLeft: "10px", padding: "5px" }}
      >
        <option value="">Todas</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}
