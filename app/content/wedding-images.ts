/**
 * All landing-page photos live here. Put files in public/images/wedding-pic/
 * and use paths such as /images/wedding-pic/portrait.webp (omit "public").
 * Add/remove gallery entries freely; the layouts and reveals repeat automatically.
 * Unsplash images are temporary previews, not the actual couple or venue.
 */
export type WeddingPhoto = {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "50% 30%", to adjust the preview crop. */
  position?: string;
};

export const weddingImages: {
  hero: WeddingPhoto;
  reception: WeddingPhoto;
  gallery: WeddingPhoto[];
} = {
  hero: {
    src: "/images/wedding-pic/hero.webp",
    alt: "Wedding flowers in warm evening light ",
  },
  reception: {
    src: "/images/wedding-pic/reception.webp",
    alt: "Floral wedding table setting ",
  },
  gallery: [
    {
      src: "/images/webp-optimized/1.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "The little moments. The biggest love.",
      position: "55% 50%",
    },
    {
      src: "/images/webp-optimized/2.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "A place for everyone we love.",
    },
    {
      src: "/images/webp-optimized/3.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "A little closer to forever.",
    },
    {
      src: "/images/webp-optimized/4.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "And the best is still to come.",
    },
    {
      src: "/images/webp-optimized/5.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "Love looks beautiful on you.",
    },
    {
      src: "/images/webp-optimized/6.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "Forever begins with us.",
    },
    {
      src: "/images/webp-optimized/11.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "Together is a wonderful place to be.",
    },
    {
      src: "/images/webp-optimized/12.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: " All that I am, I am because of you.",
    },
    {
      src: "/images/webp-optimized/13.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "I fall in love with you every day.",
    },
    {
      src: "/images/webp-optimized/14.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "The best is yet to come.",
    },
    {
      src: "/images/webp-optimized/15.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "My favourite place is next to you.",
    },
    {
      src: "/images/webp-optimized/16.webp",
      alt: "Tobore & Eniola pre-wedding photoshoot ",
      caption: "We are meant to be.",
    },
  ],
};
