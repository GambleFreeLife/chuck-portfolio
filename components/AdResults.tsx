import { baryamesAds, leadNote, soupSpoonAds as soup } from "@/lib/ad-results";
import s from "./AdResults.module.css";

const width = (rate: number) => ({ width: `${(rate / 10) * 100}%` });

/** Real Google Ads numbers, drawn plainly. `short` is the version in the homepage's big screen. */
export function AdResults({ short = false }: { short?: boolean }) {
  return <div className={`${s.board} ${short ? s.short : ""}`}>
    <div className={s.main}>
      <p className={s.who}><strong>{soup.client}</strong>{soup.work}, {soup.period}</p>
      <p className={s.big}><strong>{soup.leads}</strong><span>leads from Google Ads{!short && <small>{soup.made}</small>}</span></p>
    </div>
    <div className={s.rate}>
      <p>How often people click the ad</p>
      <dl><div><dt>These ads</dt><dd><i style={width(soup.clickRate)} /><b>{soup.clickRate}%</b></dd></div><div><dt>Typical food ads, from WordStream</dt><dd><i style={width(soup.typicalRate)} /><b>{soup.typicalRate}%</b></dd></div></dl>
    </div>
    {!short && <>
      <p className={s.fact}><strong>{soup.perClick}</strong><span>clicks turned into a lead</span></p>
      <div className={s.second} id="cleaners-ads"><p className={s.who}><strong>{baryamesAds.client}</strong>{baryamesAds.work}, {baryamesAds.period}</p><p className={s.pair}><span><strong>{baryamesAds.leads}</strong>leads</span><span><strong>{baryamesAds.perLead}</strong>a lead on average, on about {baryamesAds.budget}</span></p></div>
      <p className={s.note}>{leadNote} Typical click rate: {soup.typicalSource}.</p>
    </>}
  </div>;
}
