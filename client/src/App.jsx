import HomePage from "./pages/HomePage";
import { useEffect, useState } from "react";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductFormPage from "./pages/ProductFormPage";
import CheckoutPage from "./pages/CheckoutPage";
import Navbar from "./components/Navbar";
import { getCart } from "./services/api";

function App() {
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [cartData, setCartData] = useState({ items: [], total: 0 });

  const loadCartCount = async () => {
    try {
      const cart = await getCart(1);
      setCartData(cart);
      const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.log(error);
      setCartCount(0);
      setCartData({ items: [], total: 0 });
    }
  };

  useEffect(() => {
    loadCartCount();
  }, []);

  const goToAllProducts = () => {
    setSelectedCategory(null);
    setPage("products");
  };

  const goToCategoryProducts = (category) => {
    setSelectedCategory(category);
    setPage("products");
  };

  return (
    <div>
      <Navbar
        goHome={() => setPage("home")}
        goToProducts={goToAllProducts}
        goToCart={() => setPage("cart")}
        goToCheckout={() => setPage("checkout")}
        cartCount={cartCount}
      />

      {page === "home" && (
        <HomePage
          goToProducts={goToAllProducts}
          goToCategoryProducts={goToCategoryProducts}
        />
      )}

      {page === "products" && (
        <ProductsPage
          selectedCategory={selectedCategory}
          openProduct={(id) => {
            setSelectedProduct(id);
            setPage("detail");
          }}
          onCartUpdated={loadCartCount}
          onEditProduct={(id) => {
            setSelectedProduct(id);
            setPage("edit");
          }}
        />
      )}

      {page === "cart" && <CartPage onCartUpdated={loadCartCount} />}

      {page === "detail" && selectedProduct && (
        <ProductDetailPage
          productId={selectedProduct}
          goBack={goToAllProducts}
          onCartUpdated={loadCartCount}
          onEditProduct={(id) => {
            setSelectedProduct(id);
            setPage("edit");
          }}
        />
      )}

      {page === "new" && <ProductFormPage goBack={goToAllProducts} />}

      {page === "edit" && selectedProduct && (
        <ProductFormPage
          productId={selectedProduct}
          goBack={goToAllProducts}
        />
      )}

      {page === "checkout" && (
        <CheckoutPage
          cart={cartData}
          goBack={() => setPage("cart")}
        />
      )}
    </div>
  );
}

export default App;
