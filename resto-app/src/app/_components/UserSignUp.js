"use client";

import { useRouter } from "next/navigation";
import CustomerHeader from "../_components/CustomerHeader";
import Footer from "../_components/Footer";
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

  const handleSignUp = async () => {
    let response = await fetch("/api/user", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
        city,
        address,
        mobile,
      }),
    });
    response = await response.json();
    if (response.success) {
      const { result } = response;
      delete result.password;
      localStorage.setItem("user", JSON.stringify(result));
      router.push("/");
    } else {
      alert("Failed");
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
      </div>

      <div className="input-wrapper">
        <input
          type="email"
          className="input-field"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter Email"
        />
      </div>

      <div className="input-wrapper">
        <input
          type="password"
          className="input-field"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter Password"
        />
      </div>

      <div className="input-wrapper">
        <input
          type="password"
          className="input-field"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Enter Confirm Password"
        />
      </div>

      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Enter City"
        />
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
      </div>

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
