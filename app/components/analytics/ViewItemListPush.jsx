import {useEffect} from 'react';

export default function ViewItemListPush({listId, listName, products, currency = 'USD'}) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];

    const items = (products || []).map((p, idx) => {
      const v =
        p?.selectedOrFirstAvailableVariant ??
        p?.variants?.nodes?.[0] ??
        null;

      const price = Number(v?.price?.amount || 0);
      return {
        // REQUIRED-ish GA4 fields you showed
        item_id: v?.sku || v?.id || p?.id,
        item_name: p?.title,
        item_brand: p?.vendor || undefined,
        item_variant: v?.title || undefined,
        price,
        quantity: 1,         // GA4 list views typically 1
        index: idx,          // position in the list

        // Optional demo fields you asked for; fill if you have them
        affiliation: undefined,
        coupon: undefined,
        discount: undefined,

        // Category mapping: adjust to your data model
        item_category: p?.productType || undefined,
        item_category2: undefined,
        item_category3: undefined,
        item_category4: undefined,
        item_category5: undefined,

        // List metadata per GA4 spec
        item_list_id: listId,
        item_list_name: listName,
      };
    });

    window.dataLayer.push({ecommerce: null}); // clear
    window.dataLayer.push({
      event: 'view_item_list',
      ecommerce: {
        item_list_id: listId,
        item_list_name: listName,
        currency,
        // Optional overall list value; GA4 doesn’t require it for list views
        // value: items.reduce((t, i) => t + (Number(i.price)||0), 0),
        items,
      },
    });
  }, [listId, listName, products, currency]);

  return null;
}
