const shapes = {
  script: "M6 3.5h9l3.500 3.500V20.500H6zM9 10h6M9 13.500h6M9 17h4",
  scenes: "M3.500 6h17v12h-17zM3.500 15l5-4.500 4 3.500 3-2.500 5 4M15.500 9.500h.01",
  voice: "M12 3.500a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3zM6 11.500a6 6 0 0 0 12 0M12 17.500v3",
  music: "M9 17.500V6l10-2v11.500M9 17.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 15.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z",
  captions: "M3.500 5.500h17v13h-17zM10.500 10.500a2 2 0 1 0 0 3M17 10.500a2 2 0 1 0 0 3",
  logo: "M12 3.500l2.600 5.300 5.900.9-4.300 4.100 1 5.800L12 16.900l-5.200 2.700 1-5.800-4.300-4.100 5.900-.9z",
  changes: "M4.500 12a7.500 7.500 0 0 1 13-5.100L20 9.500M20 4.500v5h-5M19.500 12a7.500 7.500 0 0 1-13 5.100L4 14.500M4 19.500v-5h5",
  ready: "M7.500 3h9v18h-9zM11 18h2M10.500 8.500v5l4-2.500z",
  fast: "M12 6.500V12l3.500 2M20.500 12a8.500 8.500 0 1 1-17 0 8.500 8.500 0 0 1 17 0z",
  refund: "M12 3l7.500 3v5.500c0 4.700-3.200 7.900-7.500 9.500-4.300-1.600-7.500-4.800-7.500-9.500V6zM8.800 12l2.300 2.300 4.300-4.600",
  lock: "M5.500 10.500h13v10h-13zM8.500 10.500V7.500a3.500 3.500 0 0 1 7 0v3M12 14.500v2",
} as const;
export type IconName = keyof typeof shapes;
export function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.750" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]} /></svg>;
}
