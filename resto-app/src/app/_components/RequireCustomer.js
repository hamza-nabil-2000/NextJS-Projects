"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect } from "react";
import { useCustomerSession } from "./useCustomerSession";

export default function RequireCustomer({ children }) {
  const customer = useCustomerSession();
  const router = useRouter();

  useEffect(() => {
    if (customer === null) router.replace("/user-auth");
  }, [customer, router]);

  return customer ? <Fragment key={customer._id}>{children}</Fragment> : null;
}
