import { Body, Container, Head, Heading, Html, Link, Preview, Text } from "@react-email/components";
import type { VideoPurchase } from "@/lib/server/video-checkout";
import { dollars, packageName } from "@/lib/video-offer";

/** Tells Chuck someone paid, what they want and when it is due. */
export default function VideoPurchaseEmail({ purchase, due }: { purchase: VideoPurchase; due: string }) {
  const { pack } = purchase;
  return <Html><Head /><Preview>{`First video due ${due}`}</Preview><Body style={{ background: "#f2f1ef", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "28px", background: "#fff" }}>
    <Heading>{`Someone bought ${packageName(pack)}`}</Heading>
    <Text style={{ fontSize: "18px" }}><strong>{pack.videos === 1 ? "Due:" : "First one due:"}</strong> {due}</Text>
    <Text style={{ fontSize: "18px", whiteSpace: "pre-wrap" }}><strong>What they want:</strong> {purchase.idea || "They left this blank. Reply and ask."}</Text>
    <Text><strong>Paid:</strong> {dollars(purchase.cents)}<br /><strong>Name:</strong> {purchase.name || "Not given"}<br /><strong>Email:</strong> {purchase.email || "Not given"}<br /><strong>Came from:</strong> {purchase.source || "Direct / unknown"}</Text>
    {pack.videos > 1 && <Text>{`They have ${pack.videos - 1} more to use after this one. Their confirmation email asks them to reply with the rest of their ideas.`}</Text>}
    <Text>Reply to this email to write to them.{purchase.paymentId && <> <Link href={`https://dashboard.stripe.com/payments/${purchase.paymentId}`}>See the payment in Stripe</Link>.</>}</Text>
  </Container></Body></Html>;
}
