import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { LeadContext } from "@/lib/lead-context";
import { dollars, packages, videoArrives } from "@/lib/video-offer";
import { purposes, type SampleRequest } from "@/lib/video-sample";

const [one, three] = packages;
// The link says it came from a sample, so paid orders show which ones started that way.
const buyLink = "https://chuckbaryames.com/video?utm_source=sample&utm_medium=email#prices";

export default function VideoSampleEmail({ request, due, context }: { request: SampleRequest; due: string; context: LeadContext }) {
  return <Html><Head /><Preview>{`Free sample due ${due}`}</Preview><Body style={{ background: "#f2f1ef", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "28px", background: "#fff" }}>
    <Heading>New free video sample</Heading>
    <Text style={{ fontSize: "18px" }}><strong>Due:</strong> {due}</Text>
    <Text style={{ fontSize: "18px", whiteSpace: "pre-wrap" }}><strong>{request.kind === "clip" ? "Clip:" : "Make a video about:"}</strong> {request.idea}</Text>
    <Text><strong>For:</strong> {purposes[request.purpose]}<br /><strong>Email:</strong> {request.email}<br /><strong>Newsletter:</strong> Yes. The form told them they would get it.</Text>
    <Text>Source: {context.source || "Direct / unknown"}<br />Medium: {context.medium || "Unknown"}<br />Campaign: {context.campaign || "None"}</Text>
    <Text>When the sample is ready, reply to this email and attach it. You can paste this:</Text>
    <Text style={{ padding: "16px", background: "#f2f1ef", whiteSpace: "pre-wrap" }}>{`Here’s your free sample.

If you’d like the whole video, you can order it here: ${buyLink}

It’s ${dollars(one.cents)} for one video or ${dollars(three.cents)} for three. Your first full video arrives ${videoArrives} of your order. If you’d like something changed first, just reply and tell me.

Chuck`}</Text>
  </Container></Body></Html>;
}
