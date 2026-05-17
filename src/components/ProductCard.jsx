export default function ProductCard({ coffee, onDelete }) {
  return (
    <div className="card">
      <h3>{coffee.name}</h3>

      <p>{coffee.description}</p>

      <p>
        <strong>Origin:</strong> {coffee.origin}
      </p>

      <p>
        <strong>Price:</strong> ${coffee.price}
      </p>

      <button
        className="delete-btn"
        onClick={() => onDelete(coffee.id)}
      >
        Delete
      </button>
    </div>
  );
}