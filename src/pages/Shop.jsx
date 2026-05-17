import { useEffect, useState } from "react";

export default function Shop() {
  const [coffee, setCoffee] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/coffee")
      .then((res) => res.json())
      .then((data) => setCoffee(data));
  }, []);

  return (
    <div className="page">
      <h1>Our Coffee Collection</h1>

      <div className="grid">
        {coffee.map((item) => (
          <div className="card" key={item.id}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p>Origin: {item.origin}</p>
            <p className="price">KES {item.price}</p>

            <button className="btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}