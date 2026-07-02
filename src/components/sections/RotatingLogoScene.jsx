"use client";

import React, { lazy, Suspense, useEffect, useState } from "react";
import { useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useWindowSize } from "../../utils/useWindowSize";
import Pitch from "./Pitch";

// Three.js/@react-three ne sont chargés qu'une fois ce composant monté,
// pour ne pas alourdir le bundle initial de la page d'accueil.
const LogoCanvasHero = lazy(() => import("../3d/LogoCanvasHero"));

export const RotatingLogoScene = () => {
  const { scrollYProgress } = useScroll();

  // Transformation de la couleur (blanc vers noir) en fonction de la Scrollbar

  // REMPLACER XX , XX PAR LE POURCENTAGE DE DEBUT ET DE FIN
  // DE LA PROGRESSION DU SCROLLPROGRESS (ENTRE 0 ET 1)
  //(scrollYProgress, [XX, XX], ["#111111", "#ffe6e9"]);
  const background = useTransform(
    scrollYProgress,
    [0.29, 0.329],
    ["#000000", "#ffe6e9"],
  );

  // On stocke la couleur actuelle dans du state pour l’appliquer dans du style inline
  const [bgColor, setBgColor] = useState("#000000");
  useMotionValueEvent(background, "change", (latest) => {
    setBgColor(latest);
  });

  //Hauteur et Largeur de l'écran.
  const { width, height } = useWindowSize();

  return (
    <div
      id="pitchSection"
      className="w-full h-[250vh] "
      style={{ backgroundColor: bgColor }}
    >
      {/* <div>
        <p>Largeur : {width}px</p>
        <p>Hauteur : {height}px</p>
      </div> */}
      <div className="absolute w-full h-[250vh] ">
        <Suspense fallback={null}>
          <LogoCanvasHero />
        </Suspense>
      </div>
      <Pitch />
      <div className="z-50 w-full h-24 bottom-0 bg-[#ffe6e9] backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,#ffe6e9_0%,transparent_100%)] [mask-image:linear-gradient(to_bottom,#ffe6e9_0%,transparent_100%)] pointer-events-none"></div>
    </div>
  );
};

export default RotatingLogoScene;
