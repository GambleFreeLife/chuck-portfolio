import { films, type Film } from "@/lib/video-films";
import { FilmButton } from "./FilmButton";
import { LivePreview } from "./LivePreview";
import s from "./films.module.css";

/** Finished videos side by side. Each one moves while it's on screen, and opens with sound. */
export function FilmWall({ show = films, location, children }: { show?: Film[]; location: string; children?: React.ReactNode }) {
  return <ul className={s.wall} data-count={show.length}>
    {show.map(film => <li key={film.id}><FilmButton film={film.id} location={location} label={`${film.kind}: ${film.title}. Watch with sound`}>
      <span className={s.frame}><LivePreview film={film} sizes="(max-width: 899px) 64vw, 290px" /><i className={s.play} aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></i></span>
      <span className={s.kind}>{film.kind}</span>{" "}<strong>{film.title}</strong>
    </FilmButton></li>)}
    {children}
  </ul>;
}
