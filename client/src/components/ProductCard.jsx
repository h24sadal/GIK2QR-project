import { addToCart, deleteProduct } from "../services/api";
import { useLanguage } from "../i18n";

function ProductCard({
  product,
  openProduct,
  onCartUpdated,
  onDeleteProduct,
  onEditProduct,
}) {
  const { t } = useLanguage();

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      await onCartUpdated?.();
      alert(t("product.addedToCart"));
    } catch (error) {
      console.error("Add to cart error:", error);
      alert(t("product.addFailed"));
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      t("product.confirmDelete", { name: product.name })
    );
    if (!confirmed) return;

    try {
      await deleteProduct(product.id);
      alert(t("product.deleted"));
      await onDeleteProduct?.();
    } catch (error) {
      console.error("Delete error:", error);
      alert(t("product.deleteFailed"));
    }
  };

  return (
    <div className="col-sm-6 col-md-4 col-lg-3">
      <div className="card h-100 shadow-sm border-0">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="card-img-top"
            style={{ height: "220px", objectFit: "cover" }}
          />
        )}

        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold">{product.name}</h5>
          <p className="card-text text-muted">{product.description}</p>
          <p className="fw-bold fs-5">
            {product.price} {t("common.currency")}
          </p>

          <div className="mt-auto d-grid gap-2">
            <button
              className="btn btn-outline-dark"
              onClick={() => openProduct?.(product.id)}
            >
              {t("product.details")}
            </button>

            <button className="btn btn-dark" onClick={handleAddToCart}>
              {t("product.addToCart")}
            </button>

            <button
              className="btn btn-outline-secondary"
              onClick={() => onEditProduct?.(product.id)}
            >
              {t("product.edit")}
            </button>

            <button className="btn btn-outline-danger" onClick={handleDelete}>
              {t("product.delete")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
