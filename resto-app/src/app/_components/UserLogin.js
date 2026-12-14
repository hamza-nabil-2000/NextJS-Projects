"use client";

import { useId, useRef, useState } from "react";
import { LuKeyRound } from "react-icons/lu";

export default function UserLogin() {
  const emailErrorId = useId();
  const passwordErrorId = useId();
  const [invalidEmail, setInvalidEmail] = useState(false);
  const [invalidPassword, setInvalidPassword] = useState(false);
  const emailInput = useRef(null);

  const handleLogin = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    setInvalidEmail(!emailInput.current.validity.valid);
    setInvalidPassword(!form.get("password"));
  };

  return (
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
      <div className="input-wrapper">
        <button type="submit" className="button form-action-button auth-signup">
          <LuKeyRound aria-hidden="true" />
          Login
        </button>
      </div>
    </form>
  );
}
