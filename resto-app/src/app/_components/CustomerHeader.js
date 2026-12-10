"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LuHouse,
  LuLogIn,
  LuLogOut,
  LuShoppingBag,
  LuStore,
  LuUserRound,
  LuUserRoundPlus,
} from "react-icons/lu";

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
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      setUser(JSON.parse(window.localStorage.getItem("user")));
    } catch {
      setUser(null);
    }
  }, []);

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

  const logout = () => {
    window.localStorage.removeItem("user");
    setUser(null);
    router.push("/user-auth");
  };

  return (
    <header className="customer-header">
      <div className="customer-header-inner">
        <Link href="/" className="customer-header-brand" aria-label="Food Delivery home">
          <Image src="/header.png" alt="" width={76} height={40} />
        </Link>

        <nav className="customer-header-nav" aria-label="Customer navigation">
          <div className="customer-header-links">
            {user && (
              <Link
                href="/"
                className="customer-header-link"
                aria-current={pathname === "/" ? "page" : undefined}
              >
                <LuHouse aria-hidden="true" />
                Home
              </Link>
            )}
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
                  <LuLogOut aria-hidden="true" />
                  Logout
                </button>
                <Link
                  href="/cart"
                  className="customer-header-cart"
                  aria-current={pathname === "/cart" ? "page" : undefined}
                >
                  <LuShoppingBag aria-hidden="true" />
                  Cart <span className="customer-header-count">{cartNumber}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/user-auth/login"
                  className="customer-header-login button-primary"
                >
                  <LuLogIn aria-hidden="true" />
                  Login
                </Link>
                <Link
                  href="/user-auth"
                  className="customer-header-signup auth-signup"
                  aria-current={pathname === "/user-auth" ? "page" : undefined}
                >
                  <LuUserRoundPlus aria-hidden="true" />
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default CustomerHeader;
