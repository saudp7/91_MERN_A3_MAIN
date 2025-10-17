import { useState } from "react";

function CrudFrontend() {
  const [items, setItems] = useState([
    { id: 1, name: "Sample Item 1" },
    { id: 2, name: "Sample Item 2" },
  ]);
  const [name, setName] = useState("");

  // Add item
  const addItem = () => {
    if (!name.trim()) return; // prevent empty items
    const newItem = { id: Date.now(), name };
    setItems([...items, newItem]);
    setName("");
  };

  // Delete item
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="container mt-4">
      <h3>CRUD Frontend (No Backend)</h3>

      <input
        type="text"
        placeholder="Enter item name"
        className="form-control mb-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        className="btn btn-primary mb-3"
        onClick={addItem}
        disabled={!name.trim()}
      >
        Add Item
      </button>

      <ul className="list-group">
        {items.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {item.name}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteItem(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CrudFrontend;
