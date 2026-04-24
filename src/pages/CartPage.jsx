import { useNavigate } from "react-router-dom";
import CartItemCard from "../features/cart/components/CartItemCard";
import { useCart } from "../features/cart/hooks/useCart";

const CartPage = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Your Cart</h1>

      {cartItems.length === 0 && <p>No items in cart</p>}

      {cartItems.map((item) => (
        <CartItemCard key={item._id} item={item} onRemove={removeFromCart} />
      ))}

      <button type="button" onClick={() => navigate("/products")}>
        Continue Shopping
      </button>
    </div>
  );
};

export default CartPage;
