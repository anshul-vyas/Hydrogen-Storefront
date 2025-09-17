// app/lib/datalayer.js
export function dlEnsure() {
  if (!window.dataLayer) window.dataLayer = [];
  return window.dataLayer;
}

export function pushAddToCart({ currency = 'USD', value, item }) {
  const dl = dlEnsure();
  dl.push({ ecommerce: null }); // Clear previous ecommerce object
  dl.push({
    event: 'add_to_cart',
    ecommerce: {
      currency,
      value,
      items: [item],
    },
  });
}
