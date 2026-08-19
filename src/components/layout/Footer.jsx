import { isConfigured } from "../../config/site";

export default function Footer({ page }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div>
        <strong>{page.site.name}</strong>
        <span>{page.site.role}</span>
      </div>
      <nav className="footer-nav" aria-label={page.aria.primaryNavigation}>
        {page.navigation.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <p>{page.footerTagline}</p>
      <div className="footer-links">
        {isConfigured(page.site.links.github) ? <a href={page.site.links.github} target="_blank" rel="noreferrer">GitHub</a> : null}
        {isConfigured(page.site.links.linkedin) ? <a href={page.site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> : null}
      </div>
      <small>© {year} {page.site.name}</small>
    </footer>
  );
}
