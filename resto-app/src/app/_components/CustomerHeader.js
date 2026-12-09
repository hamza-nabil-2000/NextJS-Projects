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

const CustomerHeader = ({ cartData, onCartChange }) => {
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
          <Link href="/">Cart({cartNumber ? cartNumber : 0})</Link>
        </li>
        <li>
          <Link href="/restaurant">Add Restaurant</Link>
        </li>
      </ul>
    </header>
  );
};

export default CustomerHeader;
