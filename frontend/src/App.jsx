import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
      });

      if (response.ok) {
        setName("");
        fetchItems();
      }
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const deleteItem = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        fetchItems();
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <main className="app-shell">
      <section className="app">
        <h1>Item Manager</h1>
        <form className="item-form" onSubmit={addItem}>
          <input
            type="text"
            placeholder="Enter item name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <button type="submit">Add Item</button>
        </form>

        {loading ? (
          <p>Loading items...</p>
        ) : items.length === 0 ? (
          <p>No items yet.</p>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item._id}>
                <span>{item.name}</span>
                <button type="button" onClick={() => deleteItem(item._id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
