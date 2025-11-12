"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export function GradientBlobs() {
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)
  const blob4Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const blobs = [blob1Ref.current, blob2Ref.current, blob3Ref.current, blob4Ref.current]

    blobs.forEach((blob, index) => {
      if (blob) {
        gsap.to(blob, {
          x: `random(-50, 50)`,
          y: `random(-50, 50)`,
          duration: 10 + index * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      }
    })
  }, [])

  return (
    <>
      <div ref={blob1Ref} className="gradient-blob gradient-blob-orange w-[500px] h-[500px] top-0 right-0" />
      <div ref={blob2Ref} className="gradient-blob gradient-blob-yellow w-[600px] h-[600px] top-[20%] left-[-10%]" />
      <div ref={blob3Ref} className="gradient-blob gradient-blob-orange w-[450px] h-[450px] top-[60%] right-[10%]" />
      <div ref={blob4Ref} className="gradient-blob gradient-blob-yellow w-[550px] h-[550px] bottom-0 left-[20%]" />
    </>
  )
}
