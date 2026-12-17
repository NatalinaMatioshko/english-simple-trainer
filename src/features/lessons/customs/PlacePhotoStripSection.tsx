import { useState } from "react";
import { ImageLightbox } from "../../../components/ImageLightbox";
import type { CustomSection } from "../../../types/lesson";
import "../lessonWorkspace.css";
import "./placePhotoStrip.css";

type StripPhoto = {
  src: string;
  alt: string;
};

type Props = {
  goal?: string;
  instruction?: string;
  images?: StripPhoto[];
};

/** Roadmap 9D photo strip: goal banner over three touching photos. */
export function PlacePhotoStripSection({
  section,
}: {
  section: CustomSection;
}) {
  const props = (section.props ?? {}) as Props;
  const images = props.images ?? [];
  const goal = props.goal ?? "make and respond to suggestions";
  const instruction =
    props.instruction ?? "Look at the photos. What can you do there?";
  const [open, setOpen] = useState<StripPhoto | null>(null);

  return (
    <section id={section.id} className="lw-block panel">
      {section.kicker ? <p className="page-kicker">{section.kicker}</p> : null}
      <div className="pps-strip">
        <div className="pps-row">
          {images.map((photo, index) => (
            <figure key={photo.src} className="pps-photo">
              {index === 0 ? (
                <p className="pps-goal">
                  <span className="pps-goal-mark" aria-hidden="true">
                    ›
                  </span>
                  <span>
                    <strong>Goal:</strong> {goal}
                  </span>
                </p>
              ) : null}
              <button
                type="button"
                className="pps-zoom"
                onClick={() => setOpen(photo)}
                aria-label={`Open larger: ${photo.alt}`}
              >
                <img src={photo.src} alt={photo.alt} />
              </button>
            </figure>
          ))}
        </div>
      </div>
      <h2 className="pps-instruction">{instruction}</h2>
      {section.description ? (
        <p className="lw-section-desc">{section.description}</p>
      ) : null}
      {open ? (
        <ImageLightbox
          src={open.src}
          alt={open.alt}
          open
          onClose={() => setOpen(null)}
        />
      ) : null}
    </section>
  );
}
