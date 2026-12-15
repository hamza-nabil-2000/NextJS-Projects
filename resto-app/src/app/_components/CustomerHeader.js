"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { setCustomerSession, useCustomerSession } from "./useCustomerSession";
import { HiOutlineArrowRightOnRectangle } from "react-icons/hi2";
import {
  LuKeyRound,
  LuShoppingBag,
  LuStore,
  LuUserRound,
} from "react-icons/lu";

function readCart(cartKey) {
  try {
    const cart = JSON.parse(window.localStorage.getItem(cartKey));
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

const CustomerHeader = ({ cartData, removeCartData, onCartChange }) => {
  const [cartNumber, setCartNumber] = useState(0);
  const lastCartData = useRef(null);
  const user = useCustomerSession();
  const cartKey = user ? `cart:${user._id}` : null;
  const pathname = usePathname();

  useEffect(() => {
    if (!cartKey) return;

    const refreshCart = (event) => {
      if (event.type === "storage" && event.key && event.key !== cartKey) return;
      const current = readCart(cartKey);
      setCartNumber(current.length);
      onCartChange?.(current);
    };

    let cart = readCart(cartKey);

    if (cartData && cartData !== lastCartData.current) {
      if (cart.length > 0 && cart[0]?.resto_id !== cartData.resto_id) {
        cart = [cartData];
      } else {
        cart.push(cartData);
      }

      window.localStorage.setItem(cartKey, JSON.stringify(cart));
    }

    lastCartData.current = cartData;
    setCartNumber(cart.length);
    onCartChange?.(cart);

    window.addEventListener("storage", refreshCart);
    window.addEventListener("pageshow", refreshCart);
    return () => {
      window.removeEventListener("storage", refreshCart);
      window.removeEventListener("pageshow", refreshCart);
    };
  }, [cartKey, cartData, onCartChange]);

  useEffect(() => {
    if (!cartKey || !removeCartData) return;

    if (removeCartData.clearFor) {
      if (cartKey !== `cart:${removeCartData.clearFor}`) return;
      window.localStorage.removeItem(cartKey);
      setCartNumber(0);
      onCartChange?.([]);
      return;
    }

    const cart = readCart(cartKey);
    const { id, all } = removeCartData;
    const index = cart.findLastIndex((item) => item?._id === id);
    const remainingItems = all
      ? cart.filter((item) => item?._id !== id)
      : cart.filter((_, position) => position !== index);

    if (remainingItems.length === 0) {
      window.localStorage.removeItem(cartKey);
    } else if (remainingItems.length !== cart.length) {
      window.localStorage.setItem(cartKey, JSON.stringify(remainingItems));
    }

    setCartNumber(remainingItems.length);
    onCartChange?.(remainingItems);
  }, [cartKey, removeCartData, onCartChange]);

  const logout = () => {
    setCustomerSession(null);
    window.location.replace("/user-auth");
  };

  return (
    <header className="customer-header">
      <div className="customer-header-inner">
        <Link
          href="/"
          className="customer-header-brand"
          aria-label="Food Delivery home"
        >
          <Image
            src="/header.png"
            alt=""
            width={76}
            height={40}
            loading="eager"
          />
        </Link>

        <nav className="customer-header-nav" aria-label="Customer navigation">
          <div className="customer-header-links">
            <Link href="/restaurant" className="customer-header-link">
              <LuStore aria-hidden="true" />
              Add Restaurant
            </Link>
          </div>

          <div className="customer-header-actions">
            {user ? (
              <>
                <span className="customer-header-profile">
                  <LuUserRound aria-hidden="true" />
                  <span title={user.name}>{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="customer-header-logout"
                >
                  <HiOutlineArrowRightOnRectangle aria-hidden="true" />
                  Logout
                </button>
                <Link
                  href="/cart"
                  className="customer-header-cart"
                  aria-current={pathname === "/cart" ? "page" : undefined}
                >
                  <LuShoppingBag aria-hidden="true" />
                  Cart{" "}
                  <span className="customer-header-count">{cartNumber}</span>
                </Link>
              </>
            ) : (
              <Link
                href="/user-auth"
                className="customer-header-login button-primary"
                aria-current={pathname === "/user-auth" ? "page" : undefined}
              >
                <LuKeyRound aria-hidden="true" />
                Login / Sign Up
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default CustomerHeader;
