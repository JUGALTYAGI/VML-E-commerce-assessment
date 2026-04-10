// src/components/Image.tsx

import React, { useState } from "react";

interface Props {
  src: string[];
  alt: string;
}

// image should be in center and should be of size 300x300
const Image: React.FC<Props> = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {!loaded && <div className="imageSkeleton" />}

      <img
        src={src[0]}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export default React.memo(Image);
