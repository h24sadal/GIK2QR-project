import { useLanguage } from "../i18n";

function HomePage({ goToProducts, goToCategoryProducts }) {
  const { t } = useLanguage();
  const categories = [
    { key: "category.skincare", value: "skincare" },
    { key: "category.bodycare", value: "bodycare" },
    { key: "category.perfume", value: "perfume" },
    { key: "category.facecare", value: "facecare" },
  ];

  return (
    <div className="text-white">
      <section
        className="py-5"
        style={{ background: "linear-gradient(135deg, #171d2b, #2c3142)" }}
      >
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">Glow &amp; Care</h1>
              <p className="lead mb-4">{t("home.intro")}</p>

              <button
                className="btn btn-light btn-lg px-4 py-2 shadow-sm"
                onClick={goToProducts}
              >
                {t("home.shopNow")}
              </button>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
                alt={t("home.heroImageAlt")}
                className="img-fluid rounded shadow"
                style={{ maxHeight: "420px", objectFit: "cover", width: "100%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-dark">
        <div className="container">
          <h2 className="text-center mb-4">{t("home.categories")}</h2>

          <div className="row g-4">
            {categories.map((category) => (
              <div className="col-6 col-md-3" key={category.value}>
                <div
                  className="card h-100 text-center border-0 shadow-sm category-card"
                  onClick={() => goToCategoryProducts(category.value)}
                  style={{ cursor: "pointer", borderRadius: "12px" }}
                >
                  <div className="card-body d-flex align-items-center justify-content-center">
                    <h5 className="card-title mb-0">{t(category.key)}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
