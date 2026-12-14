"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { LuKeyRound, LuShieldAlert } from "react-icons/lu";

export default function RestaurantLogin() {
  const router = useRouter();
  const emailErrorId = useId();
  const passwordErrorId = useId();
  const [invalidEmail, setInvalidEmail] = useState(false);
  const [invalidPassword, setInvalidPassword] = useState(false);
  const loginErrorDialog = useRef(null);
  const emailInput = useRef(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    if (pending) return;

    const form = new FormData(event.currentTarget);
    setError("");
    const emailIsInvalid = !emailInput.current.validity.valid;
    const passwordIsInvalid = !form.get("password");
    setInvalidEmail(emailIsInvalid);
    setInvalidPassword(passwordIsInvalid);
    if (emailIsInvalid || passwordIsInvalid) return;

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
      if (response.status >= 500) {
        setError("Unable to log in. Please try again.");
        return;
      }

      const { result, success } = await response.json();
      if (!success || !result) {
        setError("Email or password is incorrect.");
        loginErrorDialog.current?.showModal();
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
      <h2 className="restaurant-auth-title">Restaurant Log In</h2>
      <form onSubmit={handleLogin} noValidate>
        <div className="input-wrapper login-field-row">
          <input
            type="email"
            ref={emailInput}
            name="email"
            aria-label="Email"
            placeholder="Enter Email"
            autoComplete="email"
            aria-invalid={invalidEmail}
            aria-describedby={invalidEmail ? emailErrorId : undefined}
            onChange={(event) => {
              if (event.target.validity.valid) setInvalidEmail(false);
              setError("");
            }}
            className="input-field"
            required
          />
          {invalidEmail && (
            <span id={emailErrorId} className="input-error" role="alert">
              Please Enter Valid Email!
            </span>
          )}
        </div>
        <div className="input-wrapper login-field-row">
          <input
            type="password"
            name="password"
            aria-label="Password"
            placeholder="Enter Password"
            autoComplete="current-password"
            aria-invalid={invalidPassword}
            aria-describedby={invalidPassword || error ? passwordErrorId : undefined}
            onChange={(event) => {
              if (event.target.value) setInvalidPassword(false);
              setError("");
            }}
            className="input-field"
            required
          />
          {(invalidPassword || error) && (
            <span id={passwordErrorId} className="input-error" role="alert">
              {invalidPassword ? "Please Enter Valid Password!" : error}
            </span>
          )}
        </div>
        <div className="input-wrapper">
          <button
            type="submit"
            disabled={pending}
            className="button form-action-button button-primary"
          >
            <LuKeyRound aria-hidden="true" />
            {pending ? "Logging in…" : "Login"}
          </button>
        </div>
      </form>
      <dialog
        ref={loginErrorDialog}
        className="restaurant-login-dialog"
        aria-labelledby="restaurant-login-dialog-title"
        aria-describedby="restaurant-login-dialog-description"
        onClose={() => emailInput.current?.focus()}
      >
        <div className="restaurant-login-dialog-icon" aria-hidden="true">
          <LuShieldAlert />
        </div>
        <h3 id="restaurant-login-dialog-title">Login Unsuccessful</h3>
        <p id="restaurant-login-dialog-description">
          Email or password is incorrect. Check your details and try again.
        </p>
        <form method="dialog">
          <button type="submit" className="form-action-button button-primary">
            Try again
          </button>
        </form>
      </dialog>
    </>
  );
}
