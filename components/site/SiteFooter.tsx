import s from "./site.module.css";

export function SiteFooter({ children }: { children?: React.ReactNode }) {
  return <footer className={s.foot}>
    <p>Chuck Baryames, Lansing, Michigan<br />Working with businesses anywhere in the US<br />Rather email me? <a href="mailto:chuck@chuckbaryames.com" data-track="email_click" data-location="footer">chuck@chuckbaryames.com</a></p>
    <p className={s.footLinks}><a href="/">Home</a><a href="/websites">Websites and Google Ads</a><a href="/restaurant-website-design">Restaurant websites</a><a href="/video">One Prompt Video</a><a href="/work/soup-spoon">Soup Spoon case study</a><a href="/web-design-lansing-mi">Web design in Lansing</a><a href="/privacy">Privacy policy</a></p>
    <p>© 2026 Chuck Baryames</p>
    {children}
  </footer>;
}
