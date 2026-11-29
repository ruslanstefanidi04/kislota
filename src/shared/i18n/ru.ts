import type { ClipCategory } from "@/shared/data/catalog";

export const ru = {
  brand: "КИСЛОТА",
  tagline: "Психодел. Вайб. Перегруз.",
  lead: "КИСЛОТА - клипы и музыка.",
  nav: {
    home: "Портал",
    clips: "Клипы",
    music: "Музыка",
  },
  home: {
    h1: "КИСЛОТА",
    ctaClips: "Клипы",
    ctaMusic: "Музыка",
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
  cats: {
    psych: "Психодел",
    chill: "Чил",
    vibe: "Вайб",
    bass: "Басс",
    electro: "Электро",
    rock: "Рок",
    rap: "Рэп",
    pop: "Поп",
  } satisfies Record<ClipCategory, string>,
  faq: {
    title: "FAQ",
    items: [
      {
        q: "Откуда клипы?",
        a: "YouTube-плейлист. Клипы отдельно, без видеоряда в Музыке.",
      },
      {
        q: "Категории?",
        a: "Психодел, чил, вайб, басс, электро, рок, рэп, поп.",
      },
      {
        q: "Почему так?",
        a: "Так надо.",
      },
    ],
  },
};

export type Copy = typeof ru;
