"use client";

import Link from "next/link";
import { useState } from "react";
import { TbShoppingBagCheck } from "react-icons/tb";
import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
import RequireCustomer from "../_components/RequireCustomer";
import { useCustomerSession } from "../_components/useCustomerSession";

import { TAX } from "../lib/constants";
import {
  deliveryCharge,
  formatPrice,
  formatWholeRupees,
  getCartSummary,
} from "../lib/cartSummary";

const Order = () => {
  const [cart, setCart] = useState(null);
  const { items, itemCount, subtotal, salesTax } = getCartSummary(cart);
  const totalPaisa = subtotal + salesTax + deliveryCharge;
  const customer = useCustomerSession();
  const customerDetails = [
    ["Name", customer?.name],
    ["Email", customer?.email],
    ["Address", customer?.address],
    ["City", customer?.city],
    [
      "Contact Number",
      customer?.contact || customer?.mobile || customer?.phone,
    ],
  ];

  const orderNow = async () => {
    if (!customer) return;
    const user_id = customer._id;
    let cart = JSON.parse(localStorage.getItem("cart"));
    let foodItemIds = cart.map((item) => item._id).toString();
    let resto_id = cart[0].resto_id;
    let deliveryBoy_id = "9d92aa0d3a3645c084f925da";

    let collection = {
      user_id,
      resto_id,
      foodItemIds,
      deliveryBoy_id,
      status: "confirm",
      amount: Math.round(totalPaisa / 100),
    };

    let response = await fetch("/api/order", {
      method: "POST",
      body: JSON.stringify(collection),
    });
    response = await response.json();

    if (response.success) {
      alert("Order Confirmed");
    } else {
      alert("Order Failed!");
    }

    console.log(collection);
  };

  return (
    <div className="cart-page">
      <CustomerHeader onCartChange={setCart} />
      <main className="cart-main cart-layout">
        {cart === null ? (
          <p role="status">Loading your cart…</p>
        ) : itemCount === 0 ? (
          <section className="cart-empty">
            <h2>Your cart is empty</h2>
            <Link href="/" className="cart-browse cart-empty-browse">
              Browse restaurants
            </Link>
          </section>
        ) : (
          <>
            <section className="cart-summary order-customer-details">
              <h2 id="order-customer-title">Customer Details</h2>
              <div className="cart-summary-table">
                <table aria-labelledby="order-customer-title">
                  <tbody>
                    {customerDetails.map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        <td>{value || "Not provided"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <aside className="cart-summary">
              <h2 id="cart-summary-title">Order Summary</h2>
              <div className="cart-summary-table">
                <table aria-labelledby="cart-summary-title">
                  <thead>
                    <tr>
                      <th scope="col">Item</th>
                      <th scope="col">Quantity</th>
                      <th scope="col">Unit Price</th>
                      <th scope="col">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from(items.values(), (item) => (
                      <tr key={item._id}>
                        <th scope="row">{item.name}</th>
                        <td>{item.quantity}</td>
                        <td>{formatPrice(item.unitPrice)}</td>
                        <td>{formatPrice(item.lineTotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan={3}>
                        Total Items
                      </th>
                      <td>{itemCount} Items</td>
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
                      <td>{formatWholeRupees(totalPaisa)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </aside>
            <section className="cart-summary order-payment-method">
              <h2 id="payment-method-title">Payment Method</h2>
              <fieldset
                className="order-payment-options"
                aria-labelledby="payment-method-title"
              >
                <label className="order-payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash-on-delivery"
                    defaultChecked
                  />
                  <span className="order-payment-option-copy">
                    <strong>Cash on Delivery</strong>
                    <small>Pay when your order arrives.</small>
                  </span>
                </label>
              </fieldset>
            </section>
            <button
              className="cart-order-button order-page-cta"
              type="button"
              onClick={orderNow}
            >
              <TbShoppingBagCheck aria-hidden="true" size={19} />
              Place Your Order Now
            </button>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default function Page() {
  return (
    <RequireCustomer>
      <Order />
    </RequireCustomer>
  );
}
