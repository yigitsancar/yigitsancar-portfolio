import { ArrowLeft, Clock } from "lucide-react";
import { getBlogPost } from "../data/blog";

export default function BlogPost({ page, language, slug }) {
  const blog = page.sections.blog;
  const post = getBlogPost(language, slug);

  if (!post) {
    return (
      <main className="blog-page-shell">
        <section className="section blog-post-section">
          <a className="blog-back-link" href="#/blog"><ArrowLeft size={16} aria-hidden="true" /> {blog.backBlogCta}</a>
          <div className="blog-page-header">
            <p className="eyebrow">{blog.notFoundEyebrow}</p>
            <h1>{blog.notFoundTitle}</h1>
            <p>{blog.notFoundDescription}</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="blog-page-shell">
      <article className="section blog-post-section">
        <a className="blog-back-link" href="#/blog"><ArrowLeft size={16} aria-hidden="true" /> {blog.backBlogCta}</a>
        <header className="blog-post-header">
          <div className="blog-card-meta">
            <span>{post.category}</span>
            <span><Clock size={13} aria-hidden="true" /> {post.readTime}</span>
            <span>{post.relatedProject}</span>
          </div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="blog-card-tags">
            {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </header>

        <div className="blog-article-body">
          {post.sections.map((section) => (
            <section key={section.heading} className="blog-article-section">
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {section.bullets ? (
                <ul>
                  {section.bullets.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
