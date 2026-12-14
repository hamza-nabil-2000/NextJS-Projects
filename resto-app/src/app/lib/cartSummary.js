import { DELIVERY_CHARGES, TAX } from "./constants";

export const deliveryCharge = DELIVERY_CHARGES * 100;

const priceFormatter = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 2,
});

export const formatPrice = (paisa) =>
  priceFormatter.format(paisa / 100).replace("Rs", "Rs.");

export const formatWholeRupees = (paisa) => formatPrice(Math.round(paisa / 100) * 100);

export function getCartSummary(cart) {
  const items = new Map();
  let itemCount = 0;
  let subtotal = 0;

  for (const item of cart ?? []) {
    if (!item?._id) continue;

    const previous = items.get(item._id);
    const unitPrice = Math.round((Number(item.price) || 0) * 100);
    items.set(item._id, {
      ...item,
      quantity: (previous?.quantity ?? 0) + 1,
      unitPrice,
      lineTotal: (previous?.lineTotal ?? 0) + unitPrice,
    });
    itemCount += 1;
    subtotal += unitPrice;
  }

  const salesTax = Math.round((subtotal * TAX) / 100);
  return { items, itemCount, subtotal, salesTax };
}
