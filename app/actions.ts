"use server";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Adds the submitted email address to the Buttondown list.
 * Needs BUTTONDOWN_API_KEY in the server environment (.env.local); the key never reaches the browser.
 */
export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // Honeypot: real people never see or fill this field, so quietly accept bot submissions.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Thank you. Check your inbox to confirm." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) {
    return { status: "error", message: "That doesn't look like a valid email address." };
  }

  const key = process.env.BUTTONDOWN_API_KEY;
  if (!key) {
    console.error("BUTTONDOWN_API_KEY is not set; cannot add subscriber.");
    return { status: "error", message: "Sign-ups are not available right now. Please try again soon." };
  }

  try {
    const res = await fetch("https://api.buttondown.com/v1/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Token ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email_address: email, metadata: { source: "marketing-site-waitlist" } }),
      cache: "no-store",
    });

    if (res.ok) {
      return { status: "success", message: "Thank you. Check your inbox to confirm your place." };
    }

    const body = await res.json().catch(() => ({}));
    if (res.status === 400 && body?.code === "email_already_exists") {
      return { status: "success", message: "You're already on the list. We'll be in touch." };
    }

    console.error("Buttondown rejected the subscription", res.status, body?.code ?? "");
    return { status: "error", message: "Something went wrong. Please try again in a moment." };
  } catch (err) {
    console.error("Could not reach Buttondown", err);
    return { status: "error", message: "We couldn't reach the sign-up service. Please try again." };
  }
}
