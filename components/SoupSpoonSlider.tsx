import { ArtPicture } from "@/components/ArtPicture";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { soupSpoon, soupSpoonShots as shot } from "@/lib/soup-spoon";
import s from "./SoupSpoonSlider.module.css";

/** Drag to compare the old and new Soup Spoon homepage. Phones get the phone screenshots. */
export function SoupSpoonSlider({ className, first = false, wideSizes = "(max-width: 1312px) 92vw, 1184px" }: { className?: string; first?: boolean; wideSizes?: string }) {
  const picture = (wide: typeof shot.desktopBefore | typeof shot.desktopAfter, narrow: typeof shot.phoneBefore | typeof shot.phoneAfter, priority: boolean) => <ArtPicture wide={wide} narrow={narrow} alt={wide.alt} eager={first} priority={priority} wideSizes={wideSizes} narrowSizes="(max-width: 700px) 92vw, 360px" />;
  return <figure className={`${s.figure} ${className ?? ""}`}>
    <BeforeAfterSlider start={26} className={s.slider} label="Compare the old and new Soup Spoon Cafe homepage" beforeLabel="Before" afterLabel="After" before={picture(shot.desktopBefore, shot.phoneBefore, false)} after={picture(shot.desktopAfter, shot.phoneAfter, first)} />
    <figcaption>Drag the line to compare. The new site went live {soupSpoon.launch}.</figcaption>
  </figure>;
}
