# Photo gallery

1. Copy a JPEG or WebP image into `public/photos/`.
2. Export a 640 px wide WebP thumbnail into `public/photos/thumbs/`. Use the actual thumbnail width and height in the entry so the gallery reserves its space.
3. Add an entry in `src/data/photos.ts`.

   ```ts
   {
     src: "street-01.jpg",
     thumbnail: { src: "street-01.webp", width: 640, height: 480 },
     title: "Neon Alley",
     caption: "A side street in Delhi at night.",
   },
   ```

The gallery loads the thumbnail on scroll and opens the original in the lightbox. Entries without a thumbnail still work. Entries without `src` show a labeled placeholder.

`cwebp -q 78 -resize 640 0 public/photos/street-01.jpg -o public/photos/thumbs/street-01.webp`
