import type { ClipCategory } from "@/shared/data/catalog";

export const ru = {
  brand: "КИСЛОТА",
  tagline: "Психодел. Вайб. Перегруз.",
  lead: "КИСЛОТА - клипы и музыка.",
  nav: {
    home: "Портал",
    clips: "Клипы",
    music: "Музыка",
    about: "Что это",
  },
  home: {
    h1: "КИСЛОТА",
    ctaClips: "Клипы",
    ctaMusic: "Музыка",
    ctaRandom: "Рандом",
  },
  clips: {
    h1: "Клипы",
    all: "Все",
    empty: "Пусто",
  },
  music: {
    h1: "Музыка",
    empty: "Пусто",
  },
  about: {
    h1: "Что это",
    body: "Кучка джанков годами собирала этот контент, чтобы поделиться.",
  },
  cats: {
    psych: "Психодел",
    vibe: "Вайб",
    techno: "Техно",
    rock: "Рок",
    rap: "Рэп",
    pop: "Поп",
  } satisfies Record<ClipCategory, string>,
};

export type Copy = typeof ru;
