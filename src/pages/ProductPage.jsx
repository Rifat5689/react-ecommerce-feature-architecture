import { useNavigate } from "react-router-dom";
import ProductCard from "../features/product/components/ProductCard";
import { useProducts } from "../features/product/hooks/useProducts";
import { useCart } from "../features/cart/hooks/useCart";

const ProductPage = () => {
  const { data, isLoading } = useProducts();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (id) => {
    const product = data?.find((item) => item._id === id);
    if (!product) return;
    addToCart(product);
  };

  if (isLoading) return <p>Loading products...</p>;

  return (
    <div>
      <h1>All Products</h1>

      <button type="button" onClick={() => navigate("/cart")}>Go to Cart</button>

      <div style={{ display: "grid", gap: 20 }}>
        {data?.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={handleAddToCart}
            onClick={() => navigate(`/products/${product._id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
