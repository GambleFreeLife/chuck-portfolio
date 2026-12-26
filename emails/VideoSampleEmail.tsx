import { Body, Container, Head, Heading, Html, Preview, Text } from "@react-email/components";
import type { LeadContext } from "@/lib/lead-context";
import { purposes, type SampleRequest } from "@/lib/video-sample";

export default function VideoSampleEmail({ request, due, context }: { request: SampleRequest; due: string; context: LeadContext }) {
  return <Html><Head /><Preview>{`Free sample due ${due}`}</Preview><Body style={{ background: "#f2f1ef", fontFamily: "Arial, sans-serif" }}><Container style={{ padding: "28px", background: "#fff" }}>
    <Heading>New free video sample</Heading>
    <Text style={{ fontSize: "18px" }}><strong>Due:</strong> {due}</Text>
    <Text style={{ fontSize: "18px", whiteSpace: "pre-wrap" }}><strong>{request.kind === "clip" ? "Clip:" : "Make a video about:"}</strong> {request.idea}</Text>
    <Text><strong>For:</strong> {purposes[request.purpose]}<br /><strong>Email:</strong> {request.email}<br /><strong>Newsletter:</strong> Yes. The form told them they would get it.</Text>
    <Text>Source: {context.source || "Direct / unknown"}<br />Medium: {context.medium || "Unknown"}<br />Campaign: {context.campaign || "None"}</Text>
    <Text>Reply to this email to send them their sample.</Text>
  </Container></Body></Html>;
}
