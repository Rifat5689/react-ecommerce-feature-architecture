import { useLocation, useParams } from "react-router-dom";
import AuthRequired from "../features/auth/components/AuthRequired";
import { useAuth } from "../features/auth/hooks/useAuth";
import ProductDetails from "../features/product/components/ProductDetails";
import { useProduct } from "../features/product/hooks/useProduct";

const ProductDetailsPage = () => {
  const location = useLocation();
  const { id } = useParams();
  const { isAuthenticated, isLoading: isAuthLoading, login } = useAuth();
  const { data: product, isLoading } = useProduct(isAuthenticated ? id : null);

  if (!isAuthenticated) {
    return (
      <AuthRequired
        path={location.pathname}
        onLogin={login}
        isLoading={isAuthLoading}
      />
    );
  }

  if (isLoading) return <p>Loading product...</p>;

  return (
    <div>
      <ProductDetails product={product} />
    </div>
  );
};

export default ProductDetailsPage;
