import { permanentRedirect } from "next/navigation";

/** The old order page. Google still lists it, so it sends people to the current prices. */
export default function OrderVideoPage() { permanentRedirect("/video#prices"); }
