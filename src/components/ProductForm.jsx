import { useState } from "react";

export default function ProductForm({ addCoffee }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    origin: "",
    price: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:3001/coffee", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        price: Number(formData.price)
      })
    })
      .then((res) => res.json())
      .then((data) => {
        addCoffee(data);
        setFormData({ name: "", description: "", origin: "", price: "" });
      });
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} value={formData.name} />
      <input name="description" placeholder="Description" onChange={handleChange} value={formData.description} />
      <input name="origin" placeholder="Origin" onChange={handleChange} value={formData.origin} />
      <input name="price" placeholder="Price" onChange={handleChange} value={formData.price} />

      <button className="btn" type="submit">Add Coffee</button>
    </form>
  );
}