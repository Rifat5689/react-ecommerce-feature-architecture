const ProductCard = ({ product, onAddToCart, onClick }) => {
  return (
    <div
      style={{ border: "1px solid #ddd", padding: 10, cursor: "pointer" }}
      onClick={onClick}
    >
      <h3>{product.name}</h3>
      <p>Price: ${product.price}</p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product._id);
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
