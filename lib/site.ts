export const siteUrl = "https://chuckbaryames.com";
/** Every page Google should list. A test fails if a new page is missing here. */
export const pages = ["/", "/websites", "/restaurant-website-design", "/web-design-lansing-mi", "/video", "/work/soup-spoon", "/privacy"] as const;
/** The picture people see when a page is shared. */
export const sharePicture = { url: "/home/og.jpg?v=3", width: 1200, height: 630, alt: "Websites, Google Ads and videos built to bring in customers. Chuck Baryames, chuckbaryames.com." };
/** Makes structured data safe to put inside a script tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
