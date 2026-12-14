"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange) {
  window.addEventListener("storage", onChange);
  window.addEventListener("pageshow", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener("customer-session-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("pageshow", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("customer-session-change", onChange);
  };
}

function readSession() {
  try {
    return window.localStorage.getItem("user");
  } catch {
    return null;
  }
}

export function setCustomerSession(user) {
  if (user) {
    window.localStorage.setItem("user", JSON.stringify(user));
  } else {
    window.localStorage.removeItem("user");
  }
  window.dispatchEvent(new Event("customer-session-change"));
}

function parseCustomerSession(session) {
  try {
    const user = JSON.parse(session);
    return typeof user?._id === "string" && user._id ? user : null;
  } catch {
    return null;
  }
}

export function useCustomerSession() {
  const session = useSyncExternalStore(subscribe, readSession, () => undefined);
  return session === undefined ? undefined : parseCustomerSession(session);
}
