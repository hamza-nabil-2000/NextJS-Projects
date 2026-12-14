"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  LuArrowLeft,
  LuMinus,
  LuPlus,
  LuShoppingBag,
  LuTrash2,
  LuUtensils,
} from "react-icons/lu";
import { TbShoppingBagCheck } from "react-icons/tb";
import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
import RequireCustomer from "../_components/RequireCustomer";

import { DELIVERY_CHARGES, TAX } from "../lib/constants";

const deliveryCharge = DELIVERY_CHARGES * 100;

const priceFormatter = new Intl.NumberFormat("en-PK", {
  style: "currency",
  currency: "PKR",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 2,
});

const formatPrice = (paisa) =>
  priceFormatter.format(paisa / 100).replace("Rs", "Rs.");

const formatWholeRupees = (paisa) => formatPrice(Math.round(paisa / 100) * 100);

function Cart() {
  const [cart, setCart] = useState(null);
  const [cartData, setCartData] = useState();
  const [removeCartData, setRemoveCartData] = useState();

  const [restaurant, setRestaurant] = useState(null);
  const restaurantId = cart?.[0]?.resto_id;
  const savedRestaurantName = cart?.find(
    (item) => item?.restaurantName,
  )?.restaurantName;
  const restaurantName =
    savedRestaurantName ??
    (restaurant?.id === restaurantId ? restaurant?.name : null);

  useEffect(() => {
    if (!restaurantId || savedRestaurantName) return;

    const controller = new AbortController();

    async function loadRestaurant() {
      try {
        const response = await fetch(
          `/api/customer/${encodeURIComponent(restaurantId)}`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) return;

        const { details } = await response.json();
        if (!controller.signal.aborted && details?.name) {
          setRestaurant({ id: restaurantId, name: details.name });
        }
      } catch {
        // Older carts can still render if restaurant details are unavailable.
      }
    }

    loadRestaurant();
    return () => controller.abort();
  }, [restaurantId, savedRestaurantName]);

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

  const addPortion = (id) => {
    const item = cart.findLast((entry) => entry?._id === id);
    if (item) {
      setRemoveCartData(undefined);
      setCartData({ ...item });
    }
  };

  return (
    <div className="cart-page">
      <CustomerHeader
        cartData={cartData}
        onCartChange={setCart}
        removeCartData={removeCartData}
      />
      <div>
        <main className="cart-main">
          <Link href="/" className="cart-browse">
            <LuArrowLeft aria-hidden="true" />
            Browse restaurants
          </Link>

          <h1>Your Cart</h1>
          <p className="cart-count" role="status">
            <LuShoppingBag aria-hidden="true" />
            {cart === null ? (
              <span>Loading your cart…</span>
            ) : (
              <span>
                <strong>{itemCount}</strong>{" "}
                {itemCount === 1 ? "item" : "items"} in your cart
              </span>
            )}
          </p>

          {restaurantName && items.size > 0 && (
            <h2 className="cart-restaurant-name">{restaurantName}</h2>
          )}

          {items.size > 0 && (
            <div className="cart-layout">
              <ul className="cart-items" aria-label="Cart items">
                {Array.from(items.values(), (item) => (
                  <li className="cart-item" key={item._id}>
                    <div className="cart-photo" aria-hidden="true">
                      <LuUtensils />
                      {item.img_path && (
                        <img
                          src={item.img_path}
                          alt=""
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      )}
                    </div>
                    <div className="cart-details">
                      <h2>{item.name}</h2>
                      {item.description && <p>{item.description}</p>}
                      <p>Quantity {item.quantity}</p>
                    </div>
                    <strong className="cart-price">
                      {formatPrice(item.lineTotal)}
                    </strong>
                    <div className="cart-actions">
                      <button
                        className="cart-add"
                        type="button"
                        aria-label={`Add one portion of ${item.name} to cart`}
                        onClick={() => addPortion(item._id)}
                      >
                        <LuPlus aria-hidden="true" />
                        Add to Cart
                      </button>
                      <button
                        className="cart-remove"
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() =>
                          setRemoveCartData({ id: item._id, all: true })
                        }
                      >
                        <LuTrash2 aria-hidden="true" />
                        Remove from Cart
                      </button>
                      {item.quantity > 1 && (
                        <button
                          className="cart-remove"
                          type="button"
                          aria-label={`Remove one portion of ${item.name}`}
                          onClick={() => setRemoveCartData({ id: item._id })}
                        >
                          <LuMinus aria-hidden="true" />
                          Remove One
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="cart-summary">
                <h2 id="cart-summary-title">Order Summary</h2>
                <div className="cart-summary-table">
                  <table aria-labelledby="cart-summary-title">
                    <thead>
                      <tr>
                        <th scope="col">Item</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">
                          One Item Price
                        </th>
                        <th scope="col">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from(items.values(), (item) => (
                        <tr key={item._id}>
                          <th scope="row">{item.name}</th>
                          <td>
                            <span className="cart-quantity">
                              {item.quantity}
                            </span>
                          </td>
                          <td>
                            {formatPrice(item.unitPrice)}
                          </td>
                          <td>{formatPrice(item.lineTotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th scope="row" colSpan={3}>
                          Total Items
                        </th>
                        <td>{itemCount}</td>
                      </tr>
                      <tr>
                        <th scope="row" colSpan={3}>
                          Sub Total
                        </th>
                        <td>{formatPrice(subtotal)}</td>
                      </tr>
                      <tr>
                        <th scope="row" colSpan={3}>
                          Sales Tax ({TAX}%)
                        </th>
                        <td>{formatWholeRupees(salesTax)}</td>
                      </tr>
                      <tr>
                        <th scope="row" colSpan={3}>
                          Delivery Charges
                        </th>
                        <td>{formatPrice(deliveryCharge)}</td>
                      </tr>
                      <tr>
                        <th scope="row" colSpan={3}>
                          Total
                        </th>
                        <td>
                          {formatWholeRupees(
                            subtotal + salesTax + deliveryCharge,
                          )}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </aside>
              <button className="cart-order-button" type="button">
                <TbShoppingBagCheck aria-hidden="true" size={19} />
                Order Now
              </button>
            </div>
          )}

          {cart !== null && items.size === 0 && (
            <section className="cart-empty">
              <span className="cart-empty-icon">
                <LuShoppingBag aria-hidden="true" />
              </span>
              <h2>Your cart is empty</h2>
              <p>Find a restaurant and add something from its menu.</p>
              <Link href="/" className="cart-browse cart-empty-browse">
                <LuUtensils aria-hidden="true" />
                Browse restaurants
              </Link>
            </section>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function Page() {
  return (
    <RequireCustomer>
      <Cart />
    </RequireCustomer>
  );
}
