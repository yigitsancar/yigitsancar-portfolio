import { useEffect, useMemo, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { isConfigured } from "../../config/site";

export default function Navbar({ page, onToggleLanguage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const externalLinks = useMemo(
    () => [
      { label: "GitHub", href: page.site.links.github, icon: FaGithub },
      { label: "LinkedIn", href: page.site.links.linkedin, icon: FaLinkedin },
      { label: "CV", href: page.site.links.cv, icon: FileText },
    ],
    [page.site.links.cv, page.site.links.github, page.site.links.linkedin]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={`site-header ${scrolled || open ? "is-scrolled" : ""}`}>
      <a className="brand" href="#home" aria-label={page.aria.brandHome} onClick={() => setOpen(false)}>
        <span className="brand-mark">YS</span>
        <span className="brand-name">Yiğit Sancar</span>
      </a>

      <nav className="desktop-nav" aria-label={page.aria.primaryNavigation}>
        {page.navigation.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="language-toggle" type="button" onClick={onToggleLanguage} aria-label={page.aria.switchLanguage}>
          {page.languageLabel}
        </button>
        {externalLinks.map(({ label, href, icon: Icon }) =>
          isConfigured(href) ? (
            <a key={label} className="icon-link" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label}>
              <Icon size={17} aria-hidden="true" />
            </a>
          ) : null
        )}
        <button className="menu-toggle" type="button" aria-label={open ? page.aria.closeMenu : page.aria.openMenu} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-panel ${open ? "is-open" : ""}`}>
        <nav aria-label={page.aria.mobileNavigation}>
          {page.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <div className="mobile-external-links">
          <button className="mobile-language-toggle" type="button" onClick={() => { onToggleLanguage(); setOpen(false); }}>
            {page.languageName}
          </button>
          {externalLinks.map(({ label, href, icon: Icon }) =>
            isConfigured(href) ? (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <Icon size={16} aria-hidden="true" /> {label}
              </a>
            ) : (
              <span key={label} className="disabled-mobile-link"><Icon size={16} aria-hidden="true" /> {label} {page.disabledLink}</span>
            )
          )}
        </div>
      </div>
    </header>
  );
}
