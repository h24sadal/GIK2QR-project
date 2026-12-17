import { useEffect, useState } from "react";
import {
  getCart,
  updateCartQuantity,
  removeFromCart,
} from "../services/api";
import { useLanguage } from "../i18n";

function CartProductImage({ item }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { t } = useLanguage();

  if (!item.imageUrl || imageFailed) {
    return (
      <div
        className="cart-product-image cart-product-image-placeholder"
        role="img"
        aria-label={t("cart.imageMissingFor", { name: item.name })}
      >
        <i className="bi bi-bag-heart" aria-hidden="true" />
        <span>{t("cart.noImage")}</span>
      </div>
    );
  }

  return (
    <img
      className="cart-product-image"
      src={item.imageUrl}
      alt={item.name}
      onError={() => setImageFailed(true)}
    />
  );
}

function CartPage({ onCartUpdated }) {
  const [cart, setCart] = useState(null);
  const [error, setError] = useState("");
  const [updatingProductId, setUpdatingProductId] = useState(null);
  const { t } = useLanguage();

  const loadCart = async () => {
    try {
      setError("");
      const data = await getCart(1);
      setCart(data);
      await onCartUpdated?.();
    } catch (err) {
      console.error("Cart error:", err);
      setError("cart.loadError");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const changeQuantity = async (item, quantity) => {
    try {
      setUpdatingProductId(item.productId);
      await updateCartQuantity(1, item.productId, quantity);
      await loadCart();
    } catch (err) {
      console.error("Cart quantity error:", err);
      setError("cart.updateError");
    } finally {
      setUpdatingProductId(null);
    }
  };

  const handleRemove = async (productId) => {
    try {
      setUpdatingProductId(productId);
      await removeFromCart(1, productId);
      await loadCart();
    } catch (err) {
      console.error("Cart removal error:", err);
      setError("cart.removeError");
    } finally {
      setUpdatingProductId(null);
    }
  };

  if (!cart) {
    return (
      <main className="container mt-4 text-white" aria-live="polite">
        <h1 className="mb-4">{t("cart.title")}</h1>
        <p>{error ? t(error) : t("cart.loading")}</p>
      </main>
    );
  }

  return (
    <main className="container mt-4 text-white">
      <h1 className="mb-4">{t("cart.title")}</h1>
      {error && <p className="alert alert-warning">{t(error)}</p>}

      {cart.items.length === 0 ? (
        <p>{t("cart.empty")}</p>
      ) : (
        <>
          <div className="d-flex flex-column gap-3">
            {cart.items.map((item) => {
              const isUpdating = updatingProductId === item.productId;

              return (
                <article className="card cart-item-card" key={item.productId}>
                  <div className="card-body d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                    <CartProductImage item={item} />

                    <div className="flex-grow-1 cart-item-details">
                      <h2 className="cart-item-name">{item.name}</h2>
                      <p className="mb-1">
                        {t("cart.perItem", {
                          price: item.price,
                          currency: t("common.currency"),
                        })}
                      </p>
                      <p className="mb-0">
                        {t("cart.quantity", { quantity: item.quantity })} ·{" "}
                        {t("cart.subtotal", {
                          sum: item.sum,
                          currency: t("common.currency"),
                        })}
                      </p>
                    </div>

                    <div className="d-flex align-items-center gap-2 ms-sm-auto">
                      <button
                        className="btn btn-outline-dark"
                        type="button"
                        aria-label={t("cart.decrease", { name: item.name })}
                        disabled={isUpdating || item.quantity <= 1}
                        onClick={() => changeQuantity(item, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className="cart-item-quantity">
                        {item.quantity}
                      </span>
                      <button
                        className="btn btn-outline-dark"
                        type="button"
                        aria-label={t("cart.increase", { name: item.name })}
                        disabled={isUpdating}
                        onClick={() => changeQuantity(item, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        type="button"
                        disabled={isUpdating}
                        onClick={() => handleRemove(item.productId)}
                      >
                        {t("cart.remove")}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="cart-total mt-4 text-end">
            <span>{t("cart.total")}</span>
            <strong>
              {cart.total} {t("common.currency")}
            </strong>
          </div>
        </>
      )}
    </main>
  );
}

export default CartPage;
