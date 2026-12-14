"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LuUserRoundPlus } from "react-icons/lu";

const UserSignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const router = useRouter();
  const [error, setError] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const handleSignUp = async () => {
    setSubmitError("");
    if (password !== confirmPassword) {
      setPasswordError(true);
      return;
    }
    setPasswordError(false);

    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword ||
      !city ||
      !address ||
      !mobile
    ) {
      setError(true);
      return;
    }
    setError(false);

    try {
      const response = await fetch("/api/user", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          city,
          address,
          mobile,
        }),
      });
      const { result, success } = await response.json();
      if (!response.ok || !success || !result) {
        setSubmitError("Unable to sign up. Please try again.");
        return;
      }

      delete result.password;
      localStorage.setItem("user", JSON.stringify(result));
      router.push("/");
    } catch {
      setSubmitError("Unable to sign up. Please try again.");
    }
  };

  return (
    <div>
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter Name"
        />
        {error && !name && (
          <span className="input-error">Please Enter Valid Name!</span>
        )}
      </div>

      <div className="input-wrapper">
        <input
          type="email"
          className="input-field"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter Email"
        />
        {error && !email && (
          <span className="input-error">Please Enter Valid Email!</span>
        )}
      </div>

      <div className="input-wrapper">
        <input
          type="password"
          className="input-field"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter Password"
        />
        {error && !password && (
          <span className="input-error">Please Enter Valid Password!</span>
        )}
      </div>

      <div className="input-wrapper">
        <input
          type="password"
          className="input-field"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Enter Confirm Password"
          aria-invalid={
            (passwordError && password !== confirmPassword) ||
            (error && !confirmPassword)
          }
        />
        {passwordError && password !== confirmPassword && (
          <span className="input-error" role="alert">
            Passwords do not match.
          </span>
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
          className="input-field"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Enter City"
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
          value={mobile}
          onChange={(event) =>
            setMobile(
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
          pattern="(?:[+]92 3[0-9]{2} [0-9]{7}|03[0-9]{2} [0-9]{7}|[+](?!92)[1-9](?: ?[0-9]){6,10})"
        />
        {error && !mobile && (
          <span className="input-error">
            Please Enter Valid Contact Number!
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
          type="button"
          onClick={handleSignUp}
          className="button form-action-button auth-signup"
        >
          <LuUserRoundPlus aria-hidden="true" />
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default UserSignUp;
