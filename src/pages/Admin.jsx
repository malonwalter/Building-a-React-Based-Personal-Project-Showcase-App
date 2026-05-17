import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";

export default function Admin() {
  const [coffee, setCoffee] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/coffee")
      .then((res) => res.json())
      .then((data) => setCoffee(data));
  }, []);

  function addCoffee(newItem) {
    setCoffee([...coffee, newItem]);
  }

  function deleteCoffee(id) {
    fetch(`http://localhost:3001/coffee/${id}`, {
      method: "DELETE",
    }).then(() => {
      setCoffee(coffee.filter((item) => item.id !== id));
    });
  }

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>

      <ProductForm addCoffee={addCoffee} />

      <div className="list">
        {coffee.map((item) => (
          <div className="list-item" key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <p>KES {item.price}</p>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteCoffee(item.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}