const CartItemCard = ({ item, onRemove }) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: 10 }}>
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <p>Qty: {item.quantity || 1}</p>
      <button type="button" onClick={() => onRemove(item._id)}>
        Remove
      </button>
    </div>
  );
};

export default CartItemCard;
