import { useState } from "react";

function DataFilter() {
  const data = ["Apple", "Banana", "Mango", "Grapes", "Orange"];
  const [search, setSearch] = useState("");

  const filtered = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h3>Live Data Filtering</h3>
      <input
        type="text"
        placeholder="Search fruit"
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="list-group">
        {filtered.map((item, index) => (
          <li key={index} className="list-group-item">{item}</li>
        ))}
      </ul>
    </div>
  );
}
export default DataFilter;
