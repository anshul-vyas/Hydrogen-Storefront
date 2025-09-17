// app/components/analytics/ViewItemPushExact.tsx
import {useEffect, useMemo} from 'react';

declare global {
  interface Window {
    dataLayer?: any[];
  }
}

type Item = {
  item_id: string;
  item_name: string;
  affiliation?: string;
  coupon?: string;
  discount?: number;
  index?: number;
  item_brand?: string;
  item_category?: string;
  item_category2?: string;
  item_category3?: string;
  item_category4?: string;
  item_category5?: string;
  item_list_id?: string;
  item_list_name?: string;
  item_variant?: string;
  price: number;
  quantity: number;
};

export function ViewItemPushExact({
  currency,
  value,
  item,
}: {
  currency: string;
  value: number;
  item: Item;
}) {
  const payload = useMemo(
    () => ({
      event: 'view_item',
      ecommerce: {currency, value, items: [item]},
    }),
    [currency, value, item]
  );

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ecommerce: null}); // clear previous
    window.dataLayer.push(payload);
  }, [payload]);

  return null;
}
