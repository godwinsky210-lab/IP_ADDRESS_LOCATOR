"use server";

import { redirect } from "next/navigation";
import { getUser } from "@/services/auth";

export async function initializePayment(formData) {
  const user = await getUser();

  if (!user) {
    throw new Error("You must be logged in to make a payment");
  }

  if (user.paid) {
    redirect("/payments?success=true");
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL;

  if (!origin) {
    throw new Error("NEXT_PUBLIC_SITE_URL is not configured");
  }

  const response = await fetch(
    "https://api.paystack.co/transaction/initialize",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: user.email,
        amount: 50000,
        callback_url: `${origin}/api/payments`,
        metadata: { userEmail: user.email },
      }),
    }
  );

  const data = await response.json();

  if (!data.status) {
    throw new Error(data.message || "Payment initialization failed");
  }

  redirect(data.data.authorization_url);
}
