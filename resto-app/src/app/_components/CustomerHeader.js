"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function readCart() {
  try {
    const cart = JSON.parse(window.localStorage.getItem("cart"));
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

const CustomerHeader = ({ cartData, removeCartData, onCartChange }) => {
  const [cartNumber, setCartNumber] = useState(0);
  const lastCartData = useRef(null);

  useEffect(() => {
    let cart = readCart();

    if (cartData && cartData !== lastCartData.current) {
      if (cart.length > 0 && cart[0]?.resto_id !== cartData.resto_id) {
        cart = [cartData];
      } else {
        cart.push(cartData);
      }

      window.localStorage.setItem("cart", JSON.stringify(cart));
    }

    lastCartData.current = cartData;
    setCartNumber(cart.length);
    onCartChange?.(cart);
  }, [cartData, onCartChange]);

  useEffect(() => {
    if (!removeCartData) return;

    const cart = readCart();
    const { id, all } = removeCartData;
    const index = cart.findLastIndex((item) => item?._id === id);
    const remainingItems = all
      ? cart.filter((item) => item?._id !== id)
      : cart.filter((_, position) => position !== index);

    if (remainingItems.length === 0) {
      window.localStorage.removeItem("cart");
    } else if (remainingItems.length !== cart.length) {
      window.localStorage.setItem("cart", JSON.stringify(remainingItems));
    }

    setCartNumber(remainingItems.length);
    onCartChange?.(remainingItems);
  }, [removeCartData, onCartChange]);

  return (
    <header className="header-wrapper">
      <div className="logo">
        <Link href="/" aria-label="Home">
          <img
            style={{ width: 100 }}
            src="/header.png"
            alt="Food Delivery Logo"
          />
        </Link>
      </div>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/">Login</Link>
        </li>
        <li>
          <Link href="/">SignUp</Link>
        </li>
        <li>
          <Link href="/cart">Cart({cartNumber})</Link>
        </li>
        <li>
          <Link href="/restaurant">Add Restaurant</Link>
        </li>
      </ul>
    </header>
  );
};

export default CustomerHeader;
