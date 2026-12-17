import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import { useLanguage } from "../i18n";

function ProductsPage({ selectedCategory, openProduct, onCartUpdated }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => setHasError(true))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter(
        (product) =>
          product.category &&
          product.category.toLowerCase().trim() ===
            selectedCategory.toLowerCase().trim()
      )
    : products;

  if (loading) {
    return (
      <div className="container-fluid px-4 mt-4 text-white">
        <h1>{t("products.title")}</h1>
        <p>{t("products.loading")}</p>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="container-fluid px-4 mt-4 text-white">
        <h1>{t("products.title")}</h1>
        <p>{t("products.loadError")}</p>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 mt-4">
      <h1 className="mb-4 text-white">{t("products.title")}</h1>

      {selectedCategory && (
        <p className="text-white">
          {t("products.categoryShowing")} {" "}
          <strong>{t(`category.${selectedCategory}`)}</strong>
        </p>
      )}

      <div className="row g-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              openProduct={openProduct}
              onCartUpdated={onCartUpdated}
            />
          ))
        ) : (
          <p className="text-white">{t("products.noneInCategory")}</p>
        )}
      </div>
    </div>
  );
}

export default ProductsPage;
