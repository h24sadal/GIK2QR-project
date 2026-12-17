import { useState } from "react";
import { useLanguage } from "../i18n";

function Navbar({ goHome, goToProducts, goToCart, goToCheckout, cartCount }) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-3 shadow-sm position-relative">
      <button
        className="navbar-brand btn btn-link text-decoration-none text-white p-0 m-0"
        onClick={() => {
          goHome();
          setOpen(false);
        }}
      >
        Glow &amp; Care
      </button>

      <div className="ms-auto d-flex align-items-center gap-2">
        <label className="visually-hidden" htmlFor="language-select">
          {t("language.label")}
        </label>
        <select
          id="language-select"
          className="form-select form-select-sm language-select"
          aria-label={t("language.label")}
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
        >
          <option value="sv">🇸🇪 {t("language.swedish")}</option>
          <option value="en">🇬🇧 {t("language.english")}</option>
        </select>

        <div className="position-relative">
          <button
            className="btn btn-outline-light"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {t("nav.menu")}
          </button>

          {open && (
            <div
              className="card position-absolute end-0 mt-2 shadow"
              style={{ minWidth: "220px", zIndex: 1000 }}
            >
              <div className="list-group list-group-flush">
                <button
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    goToProducts();
                    setOpen(false);
                  }}
                >
                  {t("nav.products")}
                </button>

                <button
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    goToCart();
                    setOpen(false);
                  }}
                >
                  {t("nav.cart", { count: cartCount })}
                </button>

                <button
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    goToCheckout();
                    setOpen(false);
                  }}
                >
                  {t("nav.checkout")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
