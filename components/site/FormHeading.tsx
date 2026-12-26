"use client";
import { useEffect, useState } from "react";
import { getLeadContext } from "@/lib/lead-context";
import { formChoice, serviceLabels } from "@/lib/services";

/** The words beside the contact form. They follow the button someone pressed, so "Start a website" doesn't land on "free review". */
export function FormHeading() {
  const [offer, setOffer] = useState("free-review");
  useEffect(() => {
    const sync = () => setOffer(formChoice(getLeadContext().offer));
    sync(); window.addEventListener("portfolio-offer", sync); window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("portfolio-offer", sync); window.removeEventListener("popstate", sync); };
  }, []);
  const review = offer === "free-review";
  return <>
    <h2 id="contact-title" tabIndex={-1}>{review ? "Get a free website review" : "Tell me about your project"}</h2>
    <p>{review ? "Send your website and I’ll email three things I’d fix within 2 business days. Or pick a service and tell me about your project." : `You picked ${serviceLabels[offer]}. Send a few details and I’ll reply within 2 business days. You’ll get the price in writing before you pay anything.`}</p>
  </>;
}
