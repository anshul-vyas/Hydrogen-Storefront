// app/components/analytics/AddToCartListener.jsx
import {useEffect} from 'react';
import {dlEnsure, pushAddToCart} from '~/lib/datalayer';

export default function AddToCartListener() {
  useEffect(() => {
    dlEnsure();

    const handler = (e) => {
      const {product, variant, quantity = 1, listMeta = {}} = e.detail || {};
      const price = Number(variant?.price?.amount || 0);
      const currency = variant?.price?.currencyCode || 'USD';

      const item = {
        // Map as you like; GA4 example:
        item_id: variant?.sku || variant?.id || product?.id || '',
        item_name: product?.title || '',
        affiliation: listMeta.affiliation ?? 'Online Store',
        coupon: listMeta.coupon ?? undefined,
        discount: listMeta.discount ?? 0,
        index: listMeta.index ?? 0,
        item_brand: product?.vendor || '',
        item_category: listMeta.item_category || '',
        item_category2: listMeta.item_category2 || '',
        item_category3: listMeta.item_category3 || '',
        item_category4: listMeta.item_category4 || '',
        item_category5: listMeta.item_category5 || '',
        item_list_id: listMeta.item_list_id || '',
        item_list_name: listMeta.item_list_name || '',
        item_variant: variant?.title || '',
        price,
        quantity: Number(quantity),
      };

      pushAddToCart({currency, value: item.price * item.quantity, item});
      
      console.log('[TEST] add_to_cart detail:', e.detail);
    console.log('[TEST] Latest dataLayer entry:', window.dataLayer[window.dataLayer.length - 1]);
  
    };

    window.addEventListener('hydrogen:add_to_cart', handler);
    return () => window.removeEventListener('hydrogen:add_to_cart', handler);
  }, []);

  return null;
}
