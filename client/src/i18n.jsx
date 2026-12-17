import { createContext, useContext, useEffect, useMemo, useState } from "react";

const messages = {
  sv: {
    "language.label": "Språk",
    "language.swedish": "Svenska",
    "language.english": "Engelska",
    "nav.menu": "Meny",
    "nav.products": "Produkter",
    "nav.cart": "Varukorg ({count})",
    "nav.checkout": "Kassa",
    "home.intro": "Upptäck hudvård, kroppsvård och skönhetsprodukter för din dagliga rutin.",
    "home.heroImageAlt": "Skönhetsprodukter",
    "home.shopNow": "Handla nu",
    "home.categories": "Kategorier",
    "category.skincare": "Hudvård",
    "category.bodycare": "Kroppsvård",
    "category.perfume": "Parfym",
    "category.facecare": "Ansiktsvård",
    "products.title": "Produkter",
    "products.loading": "Hämtar produkter…",
    "products.loadError": "Kunde inte hämta produkter.",
    "products.categoryShowing": "Visar kategori:",
    "products.noneInCategory": "Inga produkter hittades i den här kategorin.",
    "product.details": "Visa detaljer",
    "product.addToCart": "Lägg i varukorg",
    "product.addedToCart": "Produkten lades i varukorgen.",
    "product.addFailed": "Kunde inte lägga till produkten i varukorgen.",
    "product.edit": "Redigera",
    "product.delete": "Ta bort",
    "product.confirmDelete": "Vill du ta bort {name}?",
    "product.deleted": "Produkten togs bort.",
    "product.deleteFailed": "Kunde inte ta bort produkten.",
    "product.back": "Tillbaka",
    "product.loading": "Hämtar produkt…",
    "product.averageRating": "Genomsnittligt betyg",
    "reviews.title": "Recensioner",
    "reviews.none": "Inga recensioner ännu.",
    "reviews.add": "Skriv en recension",
    "reviews.rating": "Betyg",
    "reviews.comment": "Kommentar",
    "reviews.commentPlaceholder": "Skriv din kommentar",
    "reviews.submit": "Skicka recension",
    "form.newProduct": "Ny produkt",
    "form.editProduct": "Redigera produkt",
    "form.name": "Namn",
    "form.description": "Beskrivning",
    "form.price": "Pris",
    "form.imageUrl": "Bildadress",
    "form.create": "Skapa produkt",
    "form.update": "Spara ändringar",
    "form.created": "Produkten skapades.",
    "form.updated": "Produkten uppdaterades.",
    "form.saveFailed": "Det gick inte att spara produkten.",
    "cart.title": "Din varukorg",
    "cart.loading": "Hämtar varukorgen…",
    "cart.loadError": "Kunde inte hämta varukorgen. Försök igen.",
    "cart.updateError": "Kunde inte uppdatera antalet. Försök igen.",
    "cart.removeError": "Kunde inte ta bort varan. Försök igen.",
    "cart.empty": "Din varukorg är tom.",
    "cart.noImage": "Bild saknas",
    "cart.imageMissingFor": "Bild saknas för {name}",
    "cart.perItem": "{price} {currency} per styck",
    "cart.quantity": "Antal: {quantity}",
    "cart.subtotal": "Summa: {sum} {currency}",
    "cart.total": "Totalt",
    "cart.decrease": "Minska antal för {name}",
    "cart.increase": "Öka antal för {name}",
    "cart.remove": "Ta bort",
    "checkout.title": "Kassa",
    "checkout.fullName": "Fullständigt namn",
    "checkout.address": "Adress",
    "checkout.paymentMethod": "Betalsätt",
    "checkout.card": "Kort",
    "checkout.swish": "Swish",
    "checkout.paypal": "PayPal",
    "checkout.klarna": "Klarna",
    "checkout.placeOrder": "Lägg beställning",
    "checkout.orderPlaced": "Beställningen är lagd med {method}.",
    "checkout.summary": "Ordersammanfattning",
    "checkout.empty": "Varukorgen är tom.",
    "checkout.total": "Totalt: {total} {currency}",
    "common.back": "Tillbaka",
    "common.loading": "Laddar…",
    "common.currency": "kr",
  },
  en: {
    "language.label": "Language",
    "language.swedish": "Swedish",
    "language.english": "English",
    "nav.menu": "Menu",
    "nav.products": "Products",
    "nav.cart": "Cart ({count})",
    "nav.checkout": "Checkout",
    "home.intro": "Discover skincare, body care, and beauty products for your daily routine.",
    "home.heroImageAlt": "Beauty products",
    "home.shopNow": "Shop now",
    "home.categories": "Categories",
    "category.skincare": "Skincare",
    "category.bodycare": "Body care",
    "category.perfume": "Perfume",
    "category.facecare": "Face care",
    "products.title": "Products",
    "products.loading": "Loading products…",
    "products.loadError": "Could not load products.",
    "products.categoryShowing": "Showing category:",
    "products.noneInCategory": "No products were found in this category.",
    "product.details": "View details",
    "product.addToCart": "Add to cart",
    "product.addedToCart": "Product added to your cart.",
    "product.addFailed": "Could not add the product to your cart.",
    "product.edit": "Edit",
    "product.delete": "Delete",
    "product.confirmDelete": "Do you want to delete {name}?",
    "product.deleted": "Product deleted.",
    "product.deleteFailed": "Could not delete the product.",
    "product.back": "Back",
    "product.loading": "Loading product…",
    "product.averageRating": "Average rating",
    "reviews.title": "Reviews",
    "reviews.none": "No reviews yet.",
    "reviews.add": "Write a review",
    "reviews.rating": "Rating",
    "reviews.comment": "Comment",
    "reviews.commentPlaceholder": "Write your comment",
    "reviews.submit": "Submit review",
    "form.newProduct": "New product",
    "form.editProduct": "Edit product",
    "form.name": "Name",
    "form.description": "Description",
    "form.price": "Price",
    "form.imageUrl": "Image URL",
    "form.create": "Create product",
    "form.update": "Save changes",
    "form.created": "Product created.",
    "form.updated": "Product updated.",
    "form.saveFailed": "Could not save the product.",
    "cart.title": "Your cart",
    "cart.loading": "Loading your cart…",
    "cart.loadError": "Could not load your cart. Please try again.",
    "cart.updateError": "Could not update the quantity. Please try again.",
    "cart.removeError": "Could not remove the item. Please try again.",
    "cart.empty": "Your cart is empty.",
    "cart.noImage": "Image unavailable",
    "cart.imageMissingFor": "Image unavailable for {name}",
    "cart.perItem": "{price} {currency} each",
    "cart.quantity": "Quantity: {quantity}",
    "cart.subtotal": "Subtotal: {sum} {currency}",
    "cart.total": "Total",
    "cart.decrease": "Decrease quantity for {name}",
    "cart.increase": "Increase quantity for {name}",
    "cart.remove": "Remove",
    "checkout.title": "Checkout",
    "checkout.fullName": "Full name",
    "checkout.address": "Address",
    "checkout.paymentMethod": "Payment method",
    "checkout.card": "Card",
    "checkout.swish": "Swish",
    "checkout.paypal": "PayPal",
    "checkout.klarna": "Klarna",
    "checkout.placeOrder": "Place order",
    "checkout.orderPlaced": "Order placed with {method}.",
    "checkout.summary": "Order summary",
    "checkout.empty": "Your cart is empty.",
    "checkout.total": "Total: {total} {currency}",
    "common.back": "Back",
    "common.loading": "Loading…",
    "common.currency": "SEK",
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("glow-care-language") === "en" ? "en" : "sv";
    } catch {
      return "sv";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("glow-care-language", language);
    } catch {
      // The selected language still works if browser storage is unavailable.
    }
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const t = (key, variables = {}) => {
      const template = messages[language][key] ?? messages.en[key] ?? key;
      return template.replace(/\{(\w+)\}/g, (_, name) => variables[name] ?? "");
    };

    return { language, setLanguage, t };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
