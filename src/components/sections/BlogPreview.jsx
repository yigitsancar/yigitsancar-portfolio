import { ArrowRight } from "lucide-react";
import { getBlogPosts } from "../../data/blog";
import BlogCard from "../blog/BlogCard";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function BlogPreview({ page, language }) {
  const posts = getBlogPosts(language).slice(0, 3);
  const blog = page.sections.blog;

  return (
    <section className="section blog-preview-section" id="blog-preview">
      <div className="blog-preview-heading-row">
        <SectionHeading eyebrow={blog.eyebrow} title={blog.title} description={blog.description} />
        <a className="blog-all-link" href="#/blog">
          {blog.allPostsCta}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="blog-preview-grid">
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 70}>
            <BlogCard post={post} ctaLabel={blog.readCta} compact />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
