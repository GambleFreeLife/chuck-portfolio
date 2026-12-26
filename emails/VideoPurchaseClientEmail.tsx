import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { VideoPurchase } from "@/lib/server/video-checkout";
import { dollars, packageName } from "@/lib/video-offer";

const line = { fontSize: "18px", lineHeight: "1.5" };

/** Confirms a paid order and says exactly what happens next. */
export default function VideoPurchaseClientEmail({ purchase, due }: { purchase: VideoPurchase; due: string }) {
  const { pack } = purchase, first = purchase.name.split(" ")[0];
  return <Html><Head /><Preview>{`Your ${pack.videos === 1 ? "" : "first "}video arrives by ${due}.`}</Preview><Body style={{ background: "#f2f1ef", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "28px", background: "#fff" }}>
    <Heading>I got your order</Heading>
    <Text style={line}>{first ? `Hi ${first}, thanks` : "Thanks"} for ordering {packageName(pack)}. Your payment of {dollars(purchase.cents)} went through.</Text>
    <Text style={line}>Your {pack.videos === 1 ? "" : "first "}video will be in your inbox by the end of <strong>{due}</strong>.</Text>
    {purchase.idea && <Text style={{ ...line, whiteSpace: "pre-wrap" }}><strong>What you asked for:</strong> {purchase.idea}</Text>}
    {pack.videos > 1 && <Text style={line}>{`You have ${pack.videos - 1} more. Reply with your other ideas now, or send them one at a time over the next 12 months.`}</Text>}
    <Text style={line}>Want to add or change something? Just reply to this email.</Text>
    <Text style={line}>Chuck Baryames<br />One Prompt Video</Text>
  </Container></Body></Html>;
}
