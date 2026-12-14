"use client";

import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
import UserLogin from "../_components/UserLogin";
import UserSignUp from "../_components/UserSignUp";
import { useState } from "react";
import { LuKeyRound, LuUserRoundPlus } from "react-icons/lu";

export default function UserAuth() {
  const [login, setLogin] = useState(true);

  return (
    <div className="user-auth-page">
      <CustomerHeader />
      <main className="container">
        <h1 className="restaurant-auth-title">
          {login ? "User Login" : "User Sign Up"}
        </h1>
        {login ? <UserLogin /> : <UserSignUp />}
        <button
          type="button"
          className="auth-form-switch"
          onClick={() => setLogin(!login)}
        >
          <span>{login ? "Don’t have an account?" : "Already have an account?"}</span>
          <strong>
            {login ? (
              <LuUserRoundPlus aria-hidden="true" />
            ) : (
              <LuKeyRound aria-hidden="true" />
            )}
            {login ? "Sign Up" : "Log In"}
          </strong>
        </button>
      </main>
      <Footer />
    </div>
  );
}
