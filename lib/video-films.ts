// Every finished video shown on /video and the homepage. All of them are Chuck's own work.
// `who` and `idea` say who a video was for and what it is about. Only the black hole one was made from a single typed sentence.
export type Film = {
  id: string; title: string; kind: string; who: string; idea: string; about: string;
  src: string; poster: string; preview: string; captions: string; alt: string;
};
const at = (id: string) => ({ id, src: `/video/films/${id}.mp4`, poster: `/video/films/${id}.webp`, preview: `/video/films/${id}-preview.mp4`, captions: `/video/films/${id}.vtt` });

export const films: Film[] = [
  { ...at("saturn"), title: "If Saturn replaced our Moon", kind: "Science Short", who: "For a science channel", idea: "What if Saturn replaced our Moon tonight?", about: "For my science channel. I worked out the real numbers first, then built the scenes around them.", alt: "Saturn and its rings filling the sky over a backyard picnic table at night" },
  { ...at("suit"), title: "Don’t buy a new suit", kind: "Holiday ad", who: "For a dry cleaner", idea: "A holiday sale on tailoring", about: "For Baryames Cleaners, my family’s dry cleaning business. The sale in it is over.", alt: "A man in a navy suit in front of a Christmas tree, with the words don’t buy a new suit" },
  { ...at("soup"), title: "Hungry, Lansing?", kind: "Restaurant reel", who: "For a restaurant", idea: "The food, from breakfast to dessert", about: "For Soup Spoon Cafe in Lansing. I turned photos of their food into a reel with music.", alt: "A plate of shrimp pasta with the words hungry, Lansing" },
  { ...at("sun"), title: "The Sun isn’t hot enough", kind: "3D cartoon", who: "For a science channel", idea: "Why the Sun shines, told by cartoon characters", about: "For my science channel. A hard idea, told by characters a kid could follow.", alt: "A smiling cartoon Sun in a Santa hat next to a child in a red coat, with the word sunshine" },
  { ...at("gnome"), title: "It would rain rocks", kind: "Science Short", who: "For a science channel", idea: "What would fall on you if an asteroid hit", about: "For my science channel. One garden gnome shows how big the rocks get.", alt: "A garden gnome on a patio while rocks fly past" },
  { ...at("kraken"), title: "Reel a Kraken", kind: "Game trailer", who: "For a game", idea: "A hidden reef in a fishing game", about: "A trailer for my own Roblox game.", alt: "A giant green turtle rising out of the sea" },
  { ...at("black-hole"), src: "/video/film.mp4", captions: "/video/film.vtt", title: "Falling into a black hole", kind: "One typed sentence", who: "From one typed sentence", idea: "Make a video about falling into a black hole", about: "You see the sentence get typed, then you see what I made from it.", alt: "An astronaut floating in front of a glowing black hole" },
];
export const findFilm = (id: string) => films.find(film => film.id === id);

/** The muted clip at the top of /video, and when each video starts in it. */
export const reel = {
  src: "/video/films/reel.mp4", phone: "/video/films/reel-phone.mp4", poster: "/video/films/reel.webp",
  parts: [["saturn", 0], ["suit", 2.5], ["soup", 4.92], ["sun", 7.42], ["gnome", 9.5], ["kraken", 11.42], ["black-hole", 14]] as [string, number][],
  seconds: 17,
};
/** Which video is on screen at this second of the reel. */
export const reelPart = (time: number) => reel.parts.reduce((now, [, start], index) => time >= start ? index : now, 0);

/** How the Saturn video was made. The script is its real first lines, and the bars are its real sound. */
export const making = {
  title: "You send a sentence. I do the rest.",
  text: "Here’s how it goes, shown with one of my own videos.",
  film: "saturn",
  script: ["If Saturn replaced our Moon tonight, we’d be gone by breakfast.", "Saturn weighs as much as 95 Earths, and we move far too slowly to orbit it.", "So we’d fall, all night long."],
  scenes: { src: "/video/films/saturn-scenes.webp", width: 1620, height: 480, alt: "Six scenes from the finished video: Saturn over a backyard, Saturn next to Earth, Earth falling, Saturn filling the sky, Earth in the clouds and the morning sky" },
  sound: [60, 83, 59, 38, 58, 32, 45, 90, 55, 42, 32, 67, 48, 60, 34, 57, 69, 33, 74, 42, 73, 43, 53, 34, 30, 28, 53, 65, 38, 46, 64, 51, 32, 41, 59, 92, 100, 76, 46, 43, 33, 80, 66, 65, 55, 63, 57, 28, 50, 48, 14, 60, 32, 63, 26, 9],
  steps: [
    { id: "idea", title: "You send one sentence", text: "That’s your whole job. A rough idea is fine." },
    { id: "script", title: "I write the script", text: "It opens on the most interesting part, so people don’t scroll past." },
    { id: "scenes", title: "I build every scene", text: "Each one is made for your idea, or from your own photos and clips." },
    { id: "sound", title: "I add the sound", text: "A voice, music and sound effects, timed to what’s on screen." },
    { id: "done", title: "You post it", text: "It arrives finished, with captions, in the right shape for phones." },
  ],
} as const;
