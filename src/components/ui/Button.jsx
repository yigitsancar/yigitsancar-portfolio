import { ArrowUpRight } from "lucide-react";
import { isConfigured } from "../../config/site";

export default function Button({ href, children, variant = "primary", icon = true, className = "", disabledLabel, disabledTitle }) {
  const configured = href && (href.startsWith("#") || isConfigured(href));
  const classes = `btn btn-${variant} ${className}`.trim();

  if (!configured) {
    return (
      <span className={`${classes} btn-disabled`} aria-disabled="true" title={disabledLabel || disabledTitle || "Add this link in src/config/site.js or src/data/projects.js"}>
        {children}
      </span>
    );
  }

  const external = href.startsWith("http") || href.startsWith("mailto:");
  return (
    <a className={classes} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <span>{children}</span>
      {icon ? <ArrowUpRight aria-hidden="true" size={16} /> : null}
    </a>
  );
}
