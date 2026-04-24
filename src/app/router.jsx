import { BrowserRouter, Route, Routes } from "react-router-dom";

import AppProviders from "./providers";
import CartPage from "../pages/CartPage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import ProductPage from "../pages/ProductPage";

const AppRouter = () => {
  return (
    <AppProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/products" element={<ProductPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </AppProviders>
  );
};

export default AppRouter;
