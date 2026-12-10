"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LuLogIn } from "react-icons/lu";

export default function RestaurantLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    if (pending) return;

    const form = new FormData(event.currentTarget);
    setError("");
    setPending(true);

    try {
      const response = await fetch("/api/restaurant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          login: true,
        }),
      });
      const { result, success } = await response.json();
      if (!success || !result) {
        setError("Email or password is incorrect.");
        return;
      }

      delete result.password;
      localStorage.setItem("restaurantUser", JSON.stringify(result));
      router.push("/restaurant/dashboard");
    } catch {
      setError("Unable to log in. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h2 className="restaurant-auth-heading">Log In</h2>
      <form onSubmit={handleLogin}>
        <div className="input-wrapper">
          <input
            type="email"
            name="email"
            aria-label="Email"
            placeholder="Enter Email"
            autoComplete="email"
            className="input-field"
            required
          />
        </div>
        <div className="input-wrapper">
          <input
            type="password"
            name="password"
            aria-label="Password"
            placeholder="Enter Password"
            autoComplete="current-password"
            className="input-field"
            required
          />
        </div>
        {error && (
          <p className="input-error" role="alert">
            {error}
          </p>
        )}
        <div className="input-wrapper">
          <button type="submit" disabled={pending} className="button form-action-button button-primary">
            <LuLogIn aria-hidden="true" />
            {pending ? "Logging in…" : "Login"}
          </button>
        </div>
      </form>
    </>
  );
}
