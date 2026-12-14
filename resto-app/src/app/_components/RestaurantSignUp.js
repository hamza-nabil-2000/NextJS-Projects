"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LuUserRoundPlus } from "react-icons/lu";
import {
  isPakistaniMobile,
  PAKISTANI_MOBILE_ERROR,
  PAKISTANI_MOBILE_PATTERN,
} from "../lib/pakistaniMobile";

const RestaurantSignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const router = useRouter();
  const mobileIsValid = isPakistaniMobile(contact);
  const [error, setError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      setPasswordError(true);
      return false;
    } else {
      setPasswordError(false);
    }
    if (
      !email ||
      !password ||
      !confirmPassword ||
      !name ||
      !city ||
      !address ||
      !mobileIsValid
    ) {
      setError(true);
      return false;
    } else {
      setError(false);
    }

    const response = await fetch("/api/restaurant", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        confirmPassword,
        name,
        city,
        address,
        contact,
      }),
    });
    const { success } = await response.json();
    if (response.ok && success) {
      router.replace("/restaurant");
    }
  };

  return (
    <>
      <h1 className="restaurant-auth-title">Restaurant Sign Up</h1>

      <div>
        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Enter Email"
            className="input-field"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          {error && !email && (
            <span className="input-error">Please Enter Valid Email!</span>
          )}
        </div>

        <div className="input-wrapper">
          <input
            type="password"
            placeholder="Enter Password"
            className="input-field"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {error && !password && (
            <span className="input-error">Please Enter Valid Password!</span>
          )}
        </div>

        <div className="input-wrapper">
          <input
            type="password"
            placeholder="Confirm Password"
            className="input-field"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            aria-invalid={passwordError && password !== confirmPassword}
          />

          {passwordError && password !== confirmPassword && (
            <span className="input-error" role="alert">Passwords do not match.</span>
          )}

          {error && !confirmPassword && (
            <span className="input-error">
              Please Enter Valid Confirm Password!
            </span>
          )}
        </div>

        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Enter Restaurant Name"
            className="input-field"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          {error && !name && (
            <span className="input-error">
              Please Enter Valid Restaurant Name!
            </span>
          )}
        </div>

        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Enter City"
            className="input-field"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />

          {error && !city && (
            <span className="input-error">Please Enter Valid City Name!</span>
          )}
        </div>

        <div className="input-wrapper">
          <textarea
            placeholder="Enter Full Address"
            className="input-field"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            onInput={(event) => {
              const element = event.currentTarget;
              element.style.height = "auto";
              element.style.height =
                element.scrollHeight +
                (element.offsetHeight - element.clientHeight) +
                "px";
            }}
            rows={1}
            wrap="soft"
          />

          {error && !address && (
            <span className="input-error">Please Enter Valid Address!</span>
          )}
        </div>

        <div className="input-wrapper">
          <input
            type="tel"
            placeholder="Enter Contact No."
            className="input-field"
            value={contact}
            onChange={(event) =>
              setContact(
                event.target.value
                  .replace(/[^0-9+ ]/g, "")
                  .trimStart()
                  .replace(/(?!^)\+/g, "")
                  .replace(/ {2,}/g, " ")
                  .replace(/^(\+92)(\d)/, "$1 $2")
                  .replace(/^(\+92 \d{3})(\d)/, "$1 $2")
                  .replace(/^(03\d{2})(\d)/, "$1 $2")
                  .replace(/^(\+92(?: ?\d){10}).*$/, "$1")
                  .replace(/^((?!\+92)\+?(?: ?\d){11}).*$/, "$1"),
              )
            }
            pattern={PAKISTANI_MOBILE_PATTERN}
            aria-invalid={(error || Boolean(contact)) && !mobileIsValid}
          />

          {error && !mobileIsValid && (
            <span className="input-error" role="alert">{PAKISTANI_MOBILE_ERROR}</span>
          )}
        </div>

        <div className="input-wrapper">
          <button
            type="button"
            onClick={handleSignup}
            className="button form-action-button auth-signup"
          >
            <LuUserRoundPlus aria-hidden="true" />
            Sign Up
          </button>
        </div>
      </div>
    </>
  );
};

export default RestaurantSignUp;
