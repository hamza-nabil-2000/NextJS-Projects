"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiHome, FiUser, FiLogOut } from "react-icons/fi";
import { LuKeyRound } from "react-icons/lu";

const RestaurantHeader = () => {
  const [details, setDetails] = useState(null);
  const pathName = usePathname();
  const router = useRouter();

  useEffect(() => {
    const data = localStorage.getItem("restaurantUser");

    if (!data && pathName === "/restaurant/dashboard") {
      router.replace("/restaurant");
    } else if (data && pathName === "/restaurant") {
      router.replace("/restaurant/dashboard");
    }

    setDetails(data ? JSON.parse(data) : null);
  }, [pathName, router]);

  const logout = () => {
    localStorage.removeItem("restaurantUser");
    setDetails(null);
    router.replace("/restaurant");
  };

  return (
    <header className="header-wrapper">
      <div className="logo">
        <Link
          href={details ? "/restaurant/dashboard" : "/restaurant"}
          aria-label="Restaurant home"
        >
          <img src="/header.png" alt="" />
        </Link>
      </div>

      <nav className="restaurant-navbar">
        <ul>
          <li>
            <Link
              href="/"
              className={`nav-link ${pathName === "/" ? "active" : ""}`}
            >
              <FiHome aria-hidden="true" />
              Home
            </Link>
          </li>

          {details && details.name ? (
            <>
              <li>
                <Link
                  href="/restaurant/profile"
                  className={`nav-link ${
                    pathName === "/restaurant/profile" ? "active" : ""
                  }`}
                >
                  <FiUser aria-hidden="true" />
                  Profile
                </Link>
              </li>

              <li>
                <button className="logout-btn" onClick={logout}>
                  <FiLogOut aria-hidden="true" />
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link href="/restaurant" className="login-btn button-primary">
                <LuKeyRound aria-hidden="true" />
                Login / Sign Up
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default RestaurantHeader;
