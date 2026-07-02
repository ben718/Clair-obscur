import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import Home from "./pages/Home";
import { Suspense, lazy, useEffect, useRef } from "react";
import Lenis from "lenis";

// Ces pages embarquent des scènes 3D/canvas lourdes : on les charge à la demande
// plutôt que dans le bundle initial pour accélérer le premier chargement de l'accueil.
const ProjectPage = lazy(() => import("./pages/ProjectPage/ProjectPage"));
const Credits = lazy(() => import("./pages/Credits/Credits"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const Galerie = lazy(() => import("./pages/Galerie/Galerie"));

function AppRoutes() {
  const lenisRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.11,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });

      setTimeout(() => {
        lenisRef.current.resize();
      }, 50);
    }
  }, [location.pathname]);

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/galerie" element={<Galerie />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/:projectSlug" element={<ProjectPage />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
