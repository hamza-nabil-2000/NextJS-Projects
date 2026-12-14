"use client";

import { useId, useRef, useState } from "react";
import { LuKeyRound } from "react-icons/lu";
import LoginErrorDialog from "./LoginErrorDialog";
import { setCustomerSession } from "./useCustomerSession";

export default function UserLogin() {
  const [submitError, setSubmitError] = useState("");
  const emailErrorId = useId();
  const passwordErrorId = useId();
  const [invalidEmail, setInvalidEmail] = useState(false);
  const [invalidPassword, setInvalidPassword] = useState(false);
  const loginErrorDialog = useRef(null);
  const [pending, setPending] = useState(false);
  const emailInput = useRef(null);

  const handleLogin = async (event) => {
    event.preventDefault();
    if (pending) return;

    const form = new FormData(event.currentTarget);
    const email = form.get("email");
    const password = form.get("password");
    const emailIsInvalid = !emailInput.current.validity.valid;
    const passwordIsInvalid = !password;

    setSubmitError("");
    setInvalidEmail(emailIsInvalid);
    setInvalidPassword(passwordIsInvalid);
    if (emailIsInvalid || passwordIsInvalid) return;

    setPending(true);

    try {
      const response = await fetch("/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      if (response.status === 401) {
        loginErrorDialog.current?.showModal();
        return;
      }

      const { result, success } = await response.json();
      if (!response.ok || !success || !result) {
        setSubmitError("Unable to log in. Please try again.");
        return;
      }

      setCustomerSession(result);
    } catch {
      setSubmitError("Unable to log in. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <>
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
            aria-describedby={invalidPassword ? passwordErrorId : undefined}
            onChange={(event) => {
              if (event.target.value) setInvalidPassword(false);
            }}
            className="input-field"
            required
          />
          {invalidPassword && (
            <span id={passwordErrorId} className="input-error" role="alert">
              Please Enter Valid Password!
            </span>
          )}
        </div>
        {submitError && (
          <p className="input-error" role="alert">
            {submitError}
          </p>
        )}
        <div className="input-wrapper">
          <button
            type="submit"
            disabled={pending}
            className="button form-action-button auth-signup"
          >
            <LuKeyRound aria-hidden="true" />
            {pending ? "Logging in…" : "Login"}
          </button>
        </div>
      </form>
      <LoginErrorDialog
        dialogRef={loginErrorDialog}
        onClose={() => emailInput.current?.focus()}
      />
    </>
  );
}
