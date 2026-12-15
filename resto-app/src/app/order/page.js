"use client";

import { LuArrowRight, LuPizza, LuLeaf, LuSparkles } from "react-icons/lu";
import Link from "next/link";
import { useEffect, useState } from "react";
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
import { useRouter } from "next/navigation";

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
  const [removeCartData, setRemoveCartData] = useState(null);
  const [pending, setPending] = useState(false);
  const router = useRouter();

  const confirmed = removeCartData && removeCartData.clearFor === customer?._id;

  useEffect(() => {
    if (confirmed && cart?.length === 0) router.push("/myprofile");
  }, [confirmed, cart, router]);

  const orderNow = async () => {
    if (!customer || !cart?.length || pending || removeCartData) return;
    const collection = {
      user_id: customer._id,
      resto_id: cart[0].resto_id,
      foodItemIds: cart.map((item) => item._id).join(","),
      deliveryBoy_id: "9d92aa0d3a3645c084f925da",
      status: "confirm",
      amount: Math.round(totalPaisa / 100),
    };

    setPending(true);
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(collection),
      });
      if (!response.ok || !(await response.json()).success) {
        alert("Order failed. Your cart is unchanged.");
        return;
      }
      setRemoveCartData({ clearFor: customer._id });
    } catch {
      alert("Could not confirm your order. Your cart is unchanged.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="cart-page">
      <CustomerHeader removeCartData={removeCartData} onCartChange={setCart} />
      <main className="cart-main cart-layout">
        {cart === null ? (
          <p role="status">Loading your cart…</p>
        ) : confirmed || itemCount === 0 ? (
          <section className="cart-empty order-state">
            <div className="order-art" aria-hidden="true">
              <LuPizza />
              <LuLeaf />
              <LuSparkles />
              <svg width="160" height="144" viewBox="0 0 160 144" fill="none">
                <circle cx="80" cy="72" r="70" fill="#ffead9" />
                <ellipse cx="81" cy="126" rx="59" ry="6" fill="#edc2aa" />
                <g
                  stroke="#772e20"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M61 52V39a20 20 0 0 1 40 0v13" />
                  <path d="M48 46h66l12 73-14 6H37z" fill="#de6340" />
                  <path d="M44 46h63l5 79H33z" fill="#ffb770" />
                  <path d="M54 57v-2m42 2v-2" strokeWidth="6" />
                  {confirmed ? (
                    <path d="m57 88 12 12 23-28" strokeWidth="6" />
                  ) : (
                    <>
                      <path d="M56 81v4m34-4v4" strokeWidth="5" />
                      <path d="M65 98q8-10 16 0" />
                      <path
                        d="M48 91h7m36 0h7"
                        stroke="#ee7148"
                        strokeWidth="5"
                      />
                    </>
                  )}
                </g>
              </svg>
            </div>
            <h1 role="status">
              {confirmed ? "Order Confirmed" : "Your Cart is Empty"}
            </h1>
            <p>
              {confirmed
                ? "Thanks for your order! You can pay when it arrives."
                : "Explore nearby restaurants and add a dish you love."}
            </p>
            <Link href="/" className="cart-browse">
              Browse restaurants <LuArrowRight aria-hidden="true" size={18} />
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
              disabled={pending}
              onClick={orderNow}
            >
              <TbShoppingBagCheck aria-hidden="true" size={19} />
              {pending ? "Placing order…" : "Place Your Order Now"}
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
