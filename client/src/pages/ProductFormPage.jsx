import { useEffect, useState } from "react";
import { createProduct, getProduct, updateProduct } from "../services/api";
import { useLanguage } from "../i18n";

function ProductFormPage({ productId, goBack }) {
  const isEdit = Boolean(productId);
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
  });

  useEffect(() => {
    const loadProduct = async () => {
      if (!isEdit) return;

      try {
        const data = await getProduct(productId);
        setForm({
          name: data.name || "",
          description: data.description || "",
          price: data.price || "",
          imageUrl: data.imageUrl || "",
        });
      } catch (error) {
        console.error(error);
      }
    };

    loadProduct();
  }, [isEdit, productId]);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const productData = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      imageUrl: form.imageUrl,
    };

    try {
      if (isEdit) {
        await updateProduct(productId, productData);
        alert(t("form.updated"));
      } else {
        await createProduct(productData);
        alert(t("form.created"));
      }
      goBack();
    } catch (error) {
      console.error(error);
      alert(t("form.saveFailed"));
    }
  };

  return (
    <div className="container mt-4 text-white">
      <button className="btn btn-outline-light mb-4" onClick={goBack}>
        ← {t("common.back")}
      </button>

      <h1 className="mb-4">
        {isEdit ? t("form.editProduct") : t("form.newProduct")}
      </h1>

      <form onSubmit={handleSubmit} className="card p-4 text-dark">
        <div className="mb-3">
          <label className="form-label" htmlFor="product-name">
            {t("form.name")}
          </label>
          <input
            id="product-name"
            className="form-control"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="product-description">
            {t("form.description")}
          </label>
          <textarea
            id="product-description"
            className="form-control"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="product-price">
            {t("form.price")}
          </label>
          <input
            id="product-price"
            className="form-control"
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="product-image-url">
            {t("form.imageUrl")}
          </label>
          <input
            id="product-image-url"
            className="form-control"
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-dark" type="submit">
          {isEdit ? t("form.update") : t("form.create")}
        </button>
      </form>
    </div>
  );
}

export default ProductFormPage;
