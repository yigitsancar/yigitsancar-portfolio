import { ArrowRight, Clock } from "lucide-react";

export default function BlogCard({ post, ctaLabel, compact = false }) {
  return (
    <article className={`blog-card ${compact ? "blog-card-compact" : ""}`}>
      <div className="blog-card-meta">
        <span>{post.category}</span>
        <span><Clock size={13} aria-hidden="true" /> {post.readTime}</span>
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <div className="blog-card-tags">
        {post.tags.slice(0, compact ? 3 : 4).map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <a className="blog-card-link" href={`#/blog/${post.slug}`}>
        {ctaLabel}
        <ArrowRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}
