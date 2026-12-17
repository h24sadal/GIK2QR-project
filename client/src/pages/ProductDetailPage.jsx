import { useEffect, useState } from "react";
import {
  addToCart,
  createReview,
  deleteProduct,
  getProduct,
} from "../services/api";
import { useLanguage } from "../i18n";

function ProductDetailPage({
  productId,
  goBack,
  onCartUpdated,
  onEditProduct,
}) {
  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const { t } = useLanguage();

  const loadProduct = async () => {
    const data = await getProduct(productId);
    setProduct(data);
  };

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const handleSubmitReview = async () => {
    await createReview({ rating: Number(rating), comment, productId });
    setComment("");
    setRating(5);
    loadProduct();
  };

  const handleAddToCart = async () => {
    await addToCart(product.id);
    await onCartUpdated?.();
  };

  const handleDelete = async () => {
    if (!window.confirm(t("product.confirmDelete", { name: product.name }))) {
      return;
    }

    try {
      await deleteProduct(product.id);
      alert(t("product.deleted"));
      goBack();
    } catch (error) {
      console.error(error);
      alert(t("product.deleteFailed"));
    }
  };

  if (!product) {
    return (
      <div className="container mt-4 text-white">
        <p>{t("product.loading")}</p>
      </div>
    );
  }

  return (
    <div className="container mt-4 text-white">
      <button className="btn btn-outline-light mb-4" onClick={goBack}>
        ← {t("common.back")}
      </button>

      <div className="row g-4">
        <div className="col-md-5">
          {product.imageUrl && (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="img-fluid rounded shadow-sm"
              style={{ width: "100%", maxHeight: "420px", objectFit: "cover" }}
            />
          )}
        </div>

        <div className="col-md-7">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h3>
            {product.price} {t("common.currency")}
          </h3>
          <h4 className="mb-3">
            {t("product.averageRating")}: ⭐ {Number(product.avgRating).toFixed(1)}
          </h4>

          <div className="d-flex gap-2 mb-4">
            <button className="btn btn-dark" onClick={handleAddToCart}>
              {t("product.addToCart")}
            </button>
            <button
              className="btn btn-warning"
              onClick={() => onEditProduct?.(product.id)}
            >
              {t("product.edit")}
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              {t("product.delete")}
            </button>
          </div>
        </div>
      </div>

      <hr className="my-4" />

      <h2>{t("reviews.title")}</h2>
      {product.Reviews.length === 0 && <p>{t("reviews.none")}</p>}
      {product.Reviews.map((review) => (
        <div key={review.id} className="card mb-3 shadow-sm border-0">
          <div className="card-body text-dark">
            <p className="mb-2">⭐ {review.rating}</p>
            <p className="mb-0">{review.comment}</p>
          </div>
        </div>
      ))}

      <hr className="my-4" />
      <h2>{t("reviews.add")}</h2>

      <div className="mb-3">
        <label className="form-label">{t("reviews.rating")}</label>
        <select
          className="form-select"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        >
          {[5, 4, 3, 2, 1].map((value) => (
            <option value={value} key={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">{t("reviews.comment")}</label>
        <textarea
          className="form-control"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder={t("reviews.commentPlaceholder")}
        />
      </div>

      <button className="btn btn-primary" onClick={handleSubmitReview}>
        {t("reviews.submit")}
      </button>
    </div>
  );
}

export default ProductDetailPage;
