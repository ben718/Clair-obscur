import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.agenceclairobscur.com";
const DEFAULT_TITLE = "Agence Clair Obscur - Production Vidéo, Photo & Design Graphique";
const DEFAULT_DESCRIPTION =
  "Clair Obscur est une agence de production créative : vidéo, photo, design graphique, image de marque et stratégie web.";

function setMeta(selector, attribute, value) {
  let tag = document.querySelector(selector);
  if (!tag) return;
  tag.setAttribute(attribute, value);
}

export function useDocumentMeta(title, description) {
  const location = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | Agence Clair Obscur` : DEFAULT_TITLE;
    const fullDescription = description || DEFAULT_DESCRIPTION;
    const canonicalUrl = `${SITE_URL}${location.pathname}`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", fullDescription);
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", fullDescription);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", fullDescription);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', "content", DEFAULT_DESCRIPTION);
      setMeta('link[rel="canonical"]', "href", `${SITE_URL}/`);
      setMeta('meta[property="og:title"]', "content", DEFAULT_TITLE);
      setMeta('meta[property="og:description"]', "content", DEFAULT_DESCRIPTION);
      setMeta('meta[property="og:url"]', "content", `${SITE_URL}/`);
      setMeta('meta[name="twitter:title"]', "content", DEFAULT_TITLE);
      setMeta('meta[name="twitter:description"]', "content", DEFAULT_DESCRIPTION);
    };
  }, [title, description, location.pathname]);
}

export default useDocumentMeta;
