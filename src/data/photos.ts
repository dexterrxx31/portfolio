export interface Photo {
  /** Filename under public/photos/, such as "photo-01.jpg". Omit for a placeholder. */
  src?: string;
  thumbnail?: { src: string; width: number; height: number };
  title: string;
  /** Short caption shown on hover + in the lightbox. */
  caption?: string;
}

/*
 * Drop images into public/photos/ and add an entry here. See
 * public/photos/README.md. The gallery lays them out as a natural-aspect
 * masonry, so portraits and landscapes mix freely.
 */
export const photos: Photo[] = [
  {
    src: "photo-16.jpg",
    thumbnail: { src: "photo-16.webp", width: 640, height: 854 },
    title: "Cotton-Candy Sky",
    caption: "Pink hour over the ridgeline.",
  },
  {
    src: "photo-01.jpg",
    thumbnail: { src: "photo-01.webp", width: 640, height: 854 },
    title: "Into the Mist",
    caption: "Fog drifting through a deodar forest.",
  },
  {
    src: "photo-11.jpg",
    thumbnail: { src: "photo-11.webp", width: 640, height: 480 },
    title: "God Rays",
    caption: "Light breaking over layered peaks.",
  },
  {
    src: "photo-03.jpg",
    thumbnail: { src: "photo-03.webp", width: 640, height: 854 },
    title: "Meadow Bloom",
    caption: "Wildflowers catching the last golden light.",
  },
  {
    src: "photo-13.jpg",
    thumbnail: { src: "photo-13.webp", width: 640, height: 854 },
    title: "Temple by the Hills",
    caption: "Still water at a hillside temple.",
  },
  {
    src: "photo-09.jpg",
    thumbnail: { src: "photo-09.webp", width: 640, height: 480 },
    title: "The Lone Sentinel",
    caption: "One tree, holding the ridge.",
  },
  {
    src: "photo-06.jpg",
    thumbnail: { src: "photo-06.webp", width: 640, height: 854 },
    title: "Tea Country",
    caption: "A lone tree over endless tea rows.",
  },
  {
    src: "photo-12.jpg",
    thumbnail: { src: "photo-12.webp", width: 640, height: 480 },
    title: "Valley Light",
    caption: "Sunbeams pouring onto the town below.",
  },
  {
    src: "photo-04.jpg",
    thumbnail: { src: "photo-04.webp", width: 640, height: 854 },
    title: "Dusk Silhouette",
    caption: "A lone branch framing the evening sky.",
  },
  {
    src: "photo-08.jpg",
    thumbnail: { src: "photo-08.webp", width: 640, height: 1138 },
    title: "Street Softy",
    caption: "Soft-serve on a busy hill-station lane.",
  },
  {
    src: "photo-07.jpg",
    thumbnail: { src: "photo-07.webp", width: 640, height: 854 },
    title: "Cairns & Valley",
    caption: "Stone stacks watching over the valley.",
  },
  {
    src: "photo-10.jpg",
    thumbnail: { src: "photo-10.webp", width: 640, height: 480 },
    title: "Summit Ridge",
    caption: "Made it to the top.",
  },
  {
    src: "photo-05.jpg",
    thumbnail: { src: "photo-05.webp", width: 640, height: 854 },
    title: "Hills & Brews",
    caption: "Cold ones with a tea-garden view.",
  },
  {
    src: "photo-15.jpg",
    thumbnail: { src: "photo-15.webp", width: 640, height: 854 },
    title: "Tea Garden Skies",
    caption: "Storm light over the plantations.",
  },
  {
    src: "photo-14.jpg",
    thumbnail: { src: "photo-14.webp", width: 640, height: 854 },
    title: "Maggi at Altitude",
    caption: "The mountains' official meal.",
  },
  {
    src: "photo-02.jpg",
    thumbnail: { src: "photo-02.webp", width: 640, height: 854 },
    title: "Bare Canopy",
    caption: "Winter branches against a cold blue sky.",
  },
];
