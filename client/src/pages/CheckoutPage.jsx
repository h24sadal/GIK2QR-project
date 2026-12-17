import { useState } from "react";
import { useLanguage } from "../i18n";

function CheckoutPage({ cart, goBack }) {
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const { t } = useLanguage();

  const handleOrder = (event) => {
    event.preventDefault();
    alert(
      t("checkout.orderPlaced", {
        method: t(`checkout.${paymentMethod.toLowerCase()}`),
      })
    );
  };

  return (
    <div className="container mt-4 text-white">
      <button className="btn btn-outline-light mb-4" onClick={goBack}>
        ← {t("common.back")}
      </button>

      <h1 className="mb-4">{t("checkout.title")}</h1>

      <div className="row g-4">
        <div className="col-md-7">
          <form onSubmit={handleOrder} className="card p-4 text-dark">
            <div className="mb-3">
              <label className="form-label" htmlFor="checkout-name">
                {t("checkout.fullName")}
              </label>
              <input
                id="checkout-name"
                className="form-control"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="checkout-address">
                {t("checkout.address")}
              </label>
              <input
                id="checkout-address"
                className="form-control"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="payment-method">
                {t("checkout.paymentMethod")}
              </label>
              <select
                id="payment-method"
                className="form-select"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
              >
                <option value="Card">{t("checkout.card")}</option>
                <option value="Swish">{t("checkout.swish")}</option>
                <option value="PayPal">{t("checkout.paypal")}</option>
                <option value="Klarna">{t("checkout.klarna")}</option>
              </select>
            </div>

            <button className="btn btn-dark" type="submit">
              {t("checkout.placeOrder")}
            </button>
          </form>
        </div>

        <div className="col-md-5">
          <div className="card p-4 text-dark">
            <h2 className="h4">{t("checkout.summary")}</h2>
            {!cart?.items?.length ? (
              <p>{t("checkout.empty")}</p>
            ) : (
              <>
                {cart.items.map((item) => (
                  <div key={item.productId} className="mb-3">
                    <strong>{item.name}</strong>
                    <div>{t("cart.quantity", { quantity: item.quantity })}</div>
                    <div>
                      {t("cart.subtotal", {
                        sum: item.sum,
                        currency: t("common.currency"),
                      })}
                    </div>
                  </div>
                ))}
                <hr />
                <h3 className="h5">
                  {t("checkout.total", {
                    total: cart.total,
                    currency: t("common.currency"),
                  })}
                </h3>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
