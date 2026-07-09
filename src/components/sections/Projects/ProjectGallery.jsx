import { useState } from "react";
import styles from "./Projects.module.css";

function ProjectGallery({ images, title }) {
  const [current, setCurrent] = useState(0);

  const next = () =>
    setCurrent((prev) => (prev + 1) % images.length);

  const prev = () =>
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  return (
    <div className={styles.gallery}>
      <img
        src={images[current]}
        alt={title}
        className={styles.projectImage}
      />

      {images.length > 1 && (
        <div className={styles.galleryControls}>
          <button onClick={prev}>◀</button>

          <span>
            {current + 1} / {images.length}
          </span>

          <button onClick={next}>▶</button>
        </div>
      )}
    </div>
  );
}

export default ProjectGallery;