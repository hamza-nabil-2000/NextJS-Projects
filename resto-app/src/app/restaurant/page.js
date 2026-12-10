import Link from "next/link";
import { LuLogIn, LuUserRoundPlus } from "react-icons/lu";

import RestaurantHeader from "../_components/RestaurantHeader";
import RestaurantLogin from "../_components/RestaurantLogin";
import RestaurantSignUp from "../_components/RestaurantSignUp";
import Footer from "../_components/Footer";

const Restaurant = async ({ searchParams }) => {
  const login = (await searchParams).mode !== "signup";
  return (
    <div className="restaurant-page">
      <div className="container">
        <RestaurantHeader />
        <h1 className="restaurant-auth-title">
          Restaurant Login &amp; Sign Up
        </h1>
        {login ? <RestaurantLogin /> : <RestaurantSignUp />}
        <Link
          className="auth-form-switch"
          href={login ? "/restaurant?mode=signup" : "/restaurant"}
        >
          <span>{login ? "Don’t have an account?" : "Already have an account?"}</span>
          <strong>
            {login ? (
              <LuUserRoundPlus aria-hidden="true" />
            ) : (
              <LuLogIn aria-hidden="true" />
            )}
            {login ? "Sign Up" : "Log In"}
          </strong>
        </Link>
      </div>
      <Footer />
    </div>
  );
};

export default Restaurant;
