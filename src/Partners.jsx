"use client";

import React from "react";
import partner2 from "./assets/partners/2.webp";
import partner3 from "./assets/partners/3.webp";
import partner4 from "./assets/partners/4.webp";
import partner5 from "./assets/partners/5.webp";
import partner6 from "./assets/partners/6.webp";
import partner7 from "./assets/partners/7.webp";
import partner8 from "./assets/partners/8.webp";
import partner9 from "./assets/partners/9.webp";
import partner10 from "./assets/partners/10.webp";
import partner12 from "./assets/partners/12.webp";
import partner14 from "./assets/partners/14.webp";
import partner16 from "./assets/partners/16.webp";
import partner20 from "./assets/partners/20.webp";
import partner21 from "./assets/partners/21.webp";
import partner22 from "./assets/partners/22.webp";
import partner23 from "./assets/partners/23.webp";
import partner26 from "./assets/partners/26.webp";
import partner27 from "./assets/partners/27.webp";
import partner32 from "./assets/partners/32.webp";
import partner33 from "./assets/partners/33.webp";
import partner34 from "./assets/partners/34.webp";
import partner35 from "./assets/partners/35.webp";
import partner36 from "./assets/partners/36.webp";
import partner41 from "./assets/partners/41.webp";
import partner42 from "./assets/partners/42.webp";
import partner43 from "./assets/partners/43.webp";
import partner44 from "./assets/partners/44.webp";
import partner45 from "./assets/partners/45.webp";
import partner46 from "./assets/partners/46.webp";
import partner47 from "./assets/partners/47.webp";
import partner49 from "./assets/partners/49.webp";

// evenly distributed partner images (16 in logos1, 15 in logos2)
const logos1 = [
  { id: 1, src: partner2, alt: "partner 2" },
  { id: 2, src: partner3, alt: "partner 3" },
  { id: 3, src: partner4, alt: "partner 4" },
  { id: 4, src: partner5, alt: "partner 5" },
  { id: 5, src: partner6, alt: "partner 6" },
  { id: 6, src: partner7, alt: "partner 7" },
  { id: 7, src: partner8, alt: "partner 8" },
  { id: 8, src: partner9, alt: "partner 9" },
  { id: 9, src: partner10, alt: "partner 10" },
  { id: 10, src: partner12, alt: "partner 12" },
  { id: 11, src: partner14, alt: "partner 14" },
  { id: 12, src: partner16, alt: "partner 16" },
  { id: 13, src: partner20, alt: "partner 20" },
  { id: 14, src: partner21, alt: "partner 21" },
  { id: 15, src: partner22, alt: "partner 22" },
  { id: 16, src: partner23, alt: "partner 23" },
];
const logos2 = [
  { id: 1, src: partner26, alt: "partner 26" },
  { id: 2, src: partner27, alt: "partner 27" },
  { id: 3, src: partner32, alt: "partner 32" },
  { id: 4, src: partner33, alt: "partner 33" },
  { id: 5, src: partner34, alt: "partner 34" },
  { id: 6, src: partner35, alt: "partner 35" },
  { id: 7, src: partner36, alt: "partner 36" },
  { id: 8, src: partner41, alt: "partner 41" },
  { id: 9, src: partner42, alt: "partner 42" },
  { id: 10, src: partner43, alt: "partner 43" },
  { id: 11, src: partner44, alt: "partner 44" },
  { id: 12, src: partner45, alt: "partner 45" },
  { id: 13, src: partner46, alt: "partner 46" },
  { id: 14, src: partner47, alt: "partner 47" },
  { id: 15, src: partner49, alt: "partner 49" },
];
function Logomarquee() {
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
      @keyframes marquee-move {
        to {
          transform: translateX(calc(-100cqw - var(--item-gap)));
        }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);
  const Marquee = ({ logos, direction = "forwards" }) => {
    const numItems = logos.length;
    const speed = "25s";
    const itemWidth = "120px";
    const itemGap = "25px";
    return (
      <div
        className="max-w-full overflow-hidden"
        style={{
          "--speed": speed,
          "--numItems": numItems,
          "--item-width": itemWidth,
          "--item-gap": itemGap,
          "--direction": direction,
          maskImage:
            "linear-gradient(to right, transparent, black 2rem, black calc(100% - 2rem), transparent)",
        }}
      >
        <div
          className="w-max flex"
          style={{
            "--track-width": `calc(var(--item-width) * ${numItems})`,
            "--track-gap": `calc(var(--item-gap) * ${numItems})`,
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex justify-center items-center bg-white/10 border border-black rounded-2xl text-white"
              style={{
                width: "var(--item-width)",
                aspectRatio: "1 / 1.2",
                marginRight: "var(--item-gap)",
                animation: `marquee-move var(--speed) linear infinite ${direction}`,
              }}
            >
              <div className="w-3/5 h-auto flex items-center justify-center">
                <img
                  src={logo.src}
                  alt={logo.alt || "partner"}
                  className="max-h-20 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  return (
    <div className="items-center overflow-hidden">
      <div className="w-full max-w-6xl flex flex-col gap-y-6">
        <Marquee logos={logos1} />
        <Marquee logos={logos2} direction="reverse" />
      </div>
    </div>
  );
}
export default Logomarquee;
