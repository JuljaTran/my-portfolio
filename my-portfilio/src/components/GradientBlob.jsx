"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../styles/GradientBlobs.css";

export default function GradientBlobs() {
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);
  const blob4Ref = useRef(null);

  useEffect(() => {
    const blobs = [blob1Ref.current, blob2Ref.current, blob3Ref.current, blob4Ref.current];

    blobs.forEach((blob, index) => {
      if (blob) {
        gsap.to(blob, {
          x: `random(-50, 50)`,
          y: `random(-50, 50)`,
          duration: 10 + index * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    });
  }, []);

  return (
    <>
      <div ref={blob1Ref} className="gradient-blob gradient-blob-orange blob1" />
      <div ref={blob2Ref} className="gradient-blob gradient-blob-yellow blob2" />
      <div ref={blob3Ref} className="gradient-blob gradient-blob-orange blob3" />
      <div ref={blob4Ref} className="gradient-blob gradient-blob-yellow blob4" />
    </>
  );
}
