"use client";

import { useId } from "react";
import { LuShieldAlert } from "react-icons/lu";

export default function LoginErrorDialog({ dialogRef, onClose }) {
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={dialogRef}
      className="restaurant-login-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onClose}
    >
      <div className="restaurant-login-dialog-icon" aria-hidden="true">
        <LuShieldAlert />
      </div>
      <h3 id={titleId}>Login Unsuccessful</h3>
      <p id={descriptionId}>
        Email or password is incorrect. Check your details and try again.
      </p>
      <form method="dialog">
        <button type="submit" className="form-action-button button-primary">
          Try again
        </button>
      </form>
    </dialog>
  );
}
