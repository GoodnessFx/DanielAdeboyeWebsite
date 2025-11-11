import React from "react";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
};

/**
 * Wraps an image with a soft radial vignette overlay.
 * Usage: <VignetteImage src="/images/profile.jpg" alt="Profile" />
 */
export function VignetteImage({ src, alt = "", className = "", imgClassName = "" }: Props) {
  return (
    <div className={`vignette ${className}`}>
      <img src={src} alt={alt} className={`block w-full h-full object-cover ${imgClassName}`} />
    </div>
  );
}

export default VignetteImage;