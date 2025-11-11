import { useEffect } from "react";

export function MicroInteractions() {
  useEffect(() => {
    // Add ripple effect to buttons
    const addRipple = (e: MouseEvent) => {
      const button = (e.currentTarget as HTMLElement);
      const ripple = document.createElement("span");
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.classList.add("ripple");

      button.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    };

    // Add to all buttons
    const buttons = document.querySelectorAll("button, a");
    buttons.forEach((button) => {
      button.addEventListener("click", addRipple as any);
    });

    // Add hover sound effects (optional - commented out by default)
    /*
    const playHoverSound = () => {
      // You could add audio here if desired
      // const audio = new Audio('/sounds/hover.mp3');
      // audio.volume = 0.1;
      // audio.play();
    };

    const links = document.querySelectorAll("a, button");
    links.forEach((link) => {
      link.addEventListener("mouseenter", playHoverSound);
    });
    */

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener("click", addRipple as any);
      });
    };
  }, []);

  return null;
}
