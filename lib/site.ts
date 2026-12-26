export const siteUrl = "https://chuckbaryames.com";
/** Every page Google should list. A test fails if a new page is missing here. */
export const pages = ["/", "/websites", "/video", "/work/soup-spoon", "/privacy"] as const;
/** Makes structured data safe to put inside a script tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
