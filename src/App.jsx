import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import WhatIBuild from "./components/sections/WhatIBuild";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Skills from "./components/sections/Skills";
import CurrentlyBuilding from "./components/sections/CurrentlyBuilding";
import BlogPreview from "./components/sections/BlogPreview";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import { getContent } from "./i18n/content";
import { getBlogPost } from "./data/blog";

const getInitialLanguage = () => {
  if (typeof window === "undefined") return "en";
  const urlLanguage = new URLSearchParams(window.location.search).get("lang");
  return urlLanguage === "tr" ? "tr" : "en";
};

const getHashRoute = () => {
  if (typeof window === "undefined") return { view: "home" };
  const hash = window.location.hash;
  if (!hash.startsWith("#/")) return { view: "home" };

  const [, section, slug] = hash.slice(1).split("/");
  if (section === "blog" && slug) return { view: "blog-post", slug };
  if (section === "blog") return { view: "blog-index" };
  return { view: "home" };
};

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [route, setRoute] = useState(getHashRoute);
  const page = useMemo(() => getContent(language), [language]);
  const activePost = route.view === "blog-post" ? getBlogPost(language, route.slug) : null;

  useEffect(() => {
    const onHashChange = () => setRoute(getHashRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (route.view !== "home") window.scrollTo({ top: 0, behavior: "auto" });
  }, [route.view, route.slug]);

  useEffect(() => {
    const getScrollTarget = (target) => {
      if (!target || target.id === "home") return 0;

      const header = document.querySelector(".site-header");
      const headerHeight = header?.getBoundingClientRect().height || 0;
      const sectionPadding = Number.parseFloat(window.getComputedStyle(target).paddingTop) || 0;
      const comfortableGap = window.matchMedia("(max-width: 780px)").matches ? 12 : 18;

      return Math.max(0, target.getBoundingClientRect().top + window.scrollY + sectionPadding - headerHeight - comfortableGap);
    };

    const scrollToHash = (hash, replace = false) => {
      if (!hash || hash === "#" || hash.startsWith("#/")) return false;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return false;

      window.scrollTo({ top: getScrollTarget(target), behavior: "smooth" });
      window.history[replace ? "replaceState" : "pushState"]({}, "", hash);
      return true;
    };

    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const url = new URL(link.href, window.location.href);
      if (url.hash.startsWith("#/")) return;
      if (url.pathname !== window.location.pathname || url.search !== window.location.search) return;
      if (scrollToHash(url.hash)) event.preventDefault();
    };

    document.addEventListener("click", onClick);
    if (window.location.hash) window.requestAnimationFrame(() => scrollToHash(window.location.hash, true));

    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const title = activePost
      ? `${activePost.title} | ${page.site.name}`
      : route.view === "blog-index"
        ? `${page.sections.blog.indexTitle} | ${page.site.name}`
        : page.site.title;
    const description = activePost?.excerpt || (route.view === "blog-index" ? page.sections.blog.indexDescription : page.site.description);

    document.documentElement.lang = language;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", description);
  }, [activePost, language, page.sections.blog.indexDescription, page.sections.blog.indexTitle, page.site.description, page.site.name, page.site.title, route.view]);

  const toggleLanguage = () => {
    const nextLanguage = language === "en" ? "tr" : "en";
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    setLanguage(nextLanguage);
  };

  return (
    <>
      <Navbar page={page} onToggleLanguage={toggleLanguage} />
      {route.view === "blog-index" ? (
        <BlogIndex page={page} language={language} />
      ) : route.view === "blog-post" ? (
        <BlogPost page={page} language={language} slug={route.slug} />
      ) : (
        <main>
          <Hero page={page} />
          <WhatIBuild page={page} />
          <Projects page={page} />
          <Experience page={page} />
          <Skills page={page} />
          <BlogPreview page={page} language={language} />
          <CurrentlyBuilding page={page} />
          <About page={page} />
          <Contact page={page} />
        </main>
      )}
      <Footer page={page} />
    </>
  );
}
