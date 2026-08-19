import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { isConfigured } from "../../config/site";
import Button from "../ui/Button";

export default function Contact({ page }) {
  const emailHref = isConfigured(page.site.links.email) ? `mailto:${page.site.links.email}` : "";
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-card-main">
        <p className="eyebrow">{page.sections.contact.eyebrow}</p>
        <h2>{page.sections.contact.title}</h2>
        <p>{page.sections.contact.description}</p>
        <div className="contact-actions">
          <Button href={emailHref} disabledTitle={page.defaultDisabledTitle}><Mail size={16} /> {page.sections.contact.email}</Button>
          <Button href={page.site.links.linkedin} variant="secondary" disabledTitle={page.defaultDisabledTitle}><FaLinkedin size={16} /> LinkedIn</Button>
          <Button href={page.site.links.github} variant="ghost" disabledTitle={page.defaultDisabledTitle}><FaGithub size={16} /> GitHub</Button>
        </div>
        <p className="config-note">{page.sections.contact.note}</p>
      </div>
    </section>
  );
}
