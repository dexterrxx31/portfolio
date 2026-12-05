import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import ModalDialog from "./ModalDialog";
import SectionHeading from "./SectionHeading";
import { photos, type Photo } from "../data/photos";

const base = import.meta.env.BASE_URL;

function PhotoTile({ photo, onClick }: { photo: Photo; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      aria-label={`View ${photo.title}`}
      aria-haspopup="dialog"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        onClick();
      }}
      className="group glow-card mb-4 block w-full overflow-hidden break-inside-avoid text-left"
    >
      <div className="relative">
        {photo.src ? (
          <img
            src={photo.thumbnail
              ? `${base}photos/thumbs/${photo.thumbnail.src}`
              : `${base}photos/${photo.src}`}
            alt={photo.title}
            loading="lazy"
            decoding="async"
            width={photo.thumbnail?.width}
            height={photo.thumbnail?.height}
            className="w-full transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-56 w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-slate-500">
            <Camera size={26} />
            <span className="font-mono text-xs">{photo.title}</span>
          </div>
        )}
        {/* caption overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-10 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <p className="font-mono text-sm font-semibold text-[#f8fafc]">{photo.title}</p>
          {photo.caption && (
            <p className="mt-0.5 font-mono text-[0.7rem] text-[#cbd5e1]">
              {photo.caption}
            </p>
          )}
        </div>
      </div>
    </motion.button>
  );
}

export default function Photography() {
  const [active, setActive] = useState<number | null>(null);

  const photo = active !== null ? photos[active] : null;
  const close = () => setActive(null);
  const move = (offset: number) => {
    setActive((index) =>
      index === null ? null : (index + offset + photos.length) % photos.length,
    );
  };

  return (
    <>
      <SectionHeading index="07" title="Photography" />
      <p className="mb-10 max-w-2xl text-muted">
        <span className="font-mono text-neon">$</span> feh ~/photography/* · Frames
        from the trail, including Himalayan foothills, tea gardens and mountain light.
      </p>

      <div className="columns-2 gap-4 sm:columns-3">
        {photos.map((p, i) => (
          <PhotoTile key={p.src ?? p.title} photo={p} onClick={() => setActive(i)} />
        ))}
      </div>

      {photo && (
        <ModalDialog
          labelledBy="photo-dialog-title"
          onClose={close}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
          className="items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close photo"
            onClick={close}
            className="absolute top-3 right-3 z-10 rounded-sm p-2 text-[#cbd5e1] hover:text-[#f8fafc]"
          >
            <X size={26} />
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => move(-1)}
            className="absolute left-1 z-10 rounded-sm p-2 text-[#cbd5e1] hover:text-[#f8fafc] sm:left-6"
          >
            <ChevronLeft size={34} />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => move(1)}
            className="absolute right-1 z-10 rounded-sm p-2 text-[#cbd5e1] hover:text-[#f8fafc] sm:right-6"
          >
            <ChevronRight size={34} />
          </button>

          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col items-center"
          >
            {photo.src ? (
              <img
                src={`${base}photos/${photo.src}`}
                alt={photo.title}
                className="max-h-[78vh] w-auto rounded-lg object-contain"
              />
            ) : (
              <div className="flex aspect-[3/2] w-full items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/15 to-violet-500/15 text-slate-400">
                <Camera size={40} />
              </div>
            )}
            <div className="mt-4 text-center font-mono">
              <p id="photo-dialog-title" className="text-[#f8fafc]">{photo.title}</p>
              {photo.caption && (
                <p className="mt-0.5 text-sm text-[#cbd5e1]">{photo.caption}</p>
              )}
            </div>
          </motion.div>
        </ModalDialog>
      )}
    </>
  );
}
