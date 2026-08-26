export const siteConfig = {
  name: "Yiğit Sancar",
  shortName: "YS",
  title: "Yiğit Sancar | Software Engineer",
  domain: "yigitsancar.com",
  url: "https://yigitsancar.com",
  description:
    "Software Engineer focused on backend systems, cloud infrastructure, DevOps and AI-powered applications.",
  role: "Software Engineer",
  specialization: "Backend · Cloud · AI",
  availability: "Open to software engineering opportunities",
  links: {
    github: "https://github.com/yigitsancar",
    linkedin: "https://www.linkedin.com/in/yi%C4%9Fit-sancar/",
    email: "yigitsancr@gmail.com",
    cv: "", // TODO: add e.g. /cv/Yigit-Sancar-CV.pdf after placing the file in public/cv/
  },
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#company-rag" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const isConfigured = (value) => Boolean(value && value.trim().length > 0);
