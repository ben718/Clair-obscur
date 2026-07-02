import React, { lazy, Suspense, useState } from "react";
import logo from "/logo/logo.svg";
import Form from "../pages/Contact/Form";

// Three.js/@react-three ne sont chargés qu'une fois ce composant monté,
// pour ne pas alourdir le bundle initial de la page d'accueil.
const LogoCanvasFooter = lazy(() => import("./3d/LogoCanvasFooter"));

export const FooterV2 = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  return (
    <>
      {/* Formulaire de contact  */}
      <div
        className={`fixed inset-0 z-[50] ${
          isFormOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${
            isFormOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsFormOpen(false)}
        />

        <section
          className={`absolute top-0 right-0 h-full w-full lg:w-1/3 bg-[#101010] shadow-2xl transition-transform duration-500 ease-in-out ${
            isFormOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="relative h-full w-full overflow-y-auto pt-20 px-6">
            <Form onClose={() => setIsFormOpen(false)} />
          </div>
        </section>
      </div>

      <div
        id="contact"
        className="absolute w-full h-auto z-40 bg-black font-fujiwara-bold flex flex-col "
      >
        <div className="font-fujiwara-black bg-black relative bottom-0 flex justify-center text-xs border-b border-white/20 z-20">
          <span className="p-3 z-50"> ^ </span>
        </div>
        <div className="relative flex items-center px-8 py-4">
          <img
            src={logo}
            alt="Clair Obscur"
            className="h-16 md:h-20 lg:h-24 xl:h-28 w-auto object-contain"
          />
        </div>
        {/* RESEAUX SOCIAUX */}
        <div className="flex flex-col lg:flex-row ">
          <div className="lg:w-1/3 py-4 px-8 lg:py-12 text-sm xl:text-[1.05rem] font-fujiwara-black z-100">
            <div className="border-b border-white/10 py-[0.7rem] font-fujiwara-black-italic xl:text-4xl text-xl">
              RÉSEAUX SOCIAUX
            </div>
            <a
              className="flex gap-2 border-b border-white/10 py-[0.4rem] px-5 items-center hover:bg-gray-200/10 transition-colors"
              href="https://www.instagram.com/agenceclairobscur?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            >
              <img src="/logo/logoInstagram.svg" className="w-5" alt="" />-
              <span>@agenceclairobscur</span>
            </a>
            <a
              className="flex gap-2 border-b-1 border-white/10 py-[0.4rem] px-5 items-center hover:bg-gray-200/10 transition-colors"
              href="https://www.tiktok.com/@agenceclairobscur"
            >
              <img src="/logo/logoTiktok.svg" className="w-5" alt="" /> -
              <span>@agenceclairobscur</span>
            </a>
            <a
              className="flex gap-2 border-b-1 border-white/10 py-[0.4rem] px-5 items-center hover:bg-gray-200/10 transition-colors"
              href="https://www.linkedin.com/company/clair-obscur-vision/"
            >
              <img src="/logo/logoLinkedIn.svg" className="w-5" alt="" />-
              <span>agenceclairobscur</span>
            </a>
          </div>

          {/* MAIL  */}
          <div className="lg:w-1/3 py-4 px-8 lg:py-12 xl:text-lg font-fujiwara-black z-100">
            <div className="border-b border-white/10 py-[0.7rem] font-fujiwara-black-italic xl:text-4xl text-xl">
              MAIL
            </div>
            <div className="flex flex-col gap-4">
              <div className="">
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="w-full flex gap-2 items-center py-2 px-2 border-b-1 text-sm sm:text-lg  border-white/10 py-[0.4rem] px-5 whitespace-nowrap hover:bg-gray-200/10 transition-colors"
                >
                  <span>@</span> - <span>contact@agenceclairobscur.com</span>
                </button>
              </div>
              <p className="hidden lg:block text-sm">
                Clair Obscur a une équipe dévouée et talentueuse. Clair Obscur
                sait comment captiver son audience. Transformons l'utopie en
                réel, écrivez nous.
              </p>
            </div>
          </div>
          <div className="w-1/3 py-5 ">
            {/* <h1 className="py-[0.4rem] font-fujiwara-bold z-10">
            Clair Obscur a une équipe dévouée et talentueuse. Clair Obscur sait
            comment captiver son audience. Transformons l'utopie en réel,
            écrivez nous.
          </h1> */}
            <div className="absolute top-50 lg:top-0 w-full h-1/2 lg:w-1/3 lg:h-full top-0 ">
              <Suspense fallback={null}>
                <LogoCanvasFooter />
              </Suspense>
            </div>
          </div>
        </div>
        <div className="font-fujiwara-black bg-black relative bottom-0 flex justify-center text-xs border-t border-white/20 z-20">
          <span className="p-3 z-50">Clair Obscur - 2026©</span>
        </div>
      </div>
    </>
  );
};

export default FooterV2;
