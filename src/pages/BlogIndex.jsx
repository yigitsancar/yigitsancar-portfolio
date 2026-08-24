import { ArrowLeft } from "lucide-react";
import { getBlogPosts } from "../data/blog";
import BlogCard from "../components/blog/BlogCard";

const categoryOrder = {
  en: ["AI / RAG", "Backend & APIs", "Data & Databases", "Cloud / DevOps", "Observability", "Security", "Frontend & Web"],
  tr: ["Yapay Zekâ / RAG", "Backend ve API", "Veri ve Veritabanı", "Bulut / DevOps", "Gözlemlenebilirlik", "Güvenlik", "Frontend ve Web"],
};

const categoryIntro = {
  en: "Posts are grouped by the part of the system they explain, so the blog reads less like a technology list and more like an engineering map.",
  tr: "Yazılar, anlattıkları sistem parçasına göre gruplandı. Böylece blog yalnızca teknoloji listesi gibi değil, bir mühendislik haritası gibi okunuyor.",
};

const getCategoryId = (category) => category.toLowerCase().replace(/[^a-z0-9ğüşöçıİĞÜŞÖÇ]+/gi, "-").replace(/^-|-$/g, "");

export default function BlogIndex({ page, language }) {
  const posts = getBlogPosts(language);
  const blog = page.sections.blog;
  const categories = categoryOrder[language] || categoryOrder.en;
  const groupedPosts = categories
    .map((category) => ({
      category,
      posts: posts.filter((post) => (post.categoryGroup || post.category) === category),
    }))
    .filter((group) => group.posts.length > 0);

  return (
    <main className="blog-page-shell">
      <section className="section blog-index-section">
        <a className="blog-back-link" href="#home"><ArrowLeft size={16} aria-hidden="true" /> {blog.backHomeCta}</a>
        <div className="blog-page-header">
          <p className="eyebrow">{blog.eyebrow}</p>
          <h1>{blog.indexTitle}</h1>
          <p>{blog.indexDescription}</p>
        </div>

        <div className="blog-category-summary" aria-label={language === "tr" ? "Blog kategorileri" : "Blog categories"}>
          <p>{categoryIntro[language] || categoryIntro.en}</p>
          <div>
            {groupedPosts.map((group) => (
              <button
                key={group.category}
                type="button"
                onClick={() => document.getElementById(getCategoryId(group.category))?.scrollIntoView({ behavior: "smooth", block: "start" })}
              >
                {group.category}
                <span>{group.posts.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="blog-category-list">
          {groupedPosts.map((group) => (
            <section
              key={group.category}
              id={getCategoryId(group.category)}
              className="blog-category-group"
            >
              <div className="blog-category-heading">
                <p className="eyebrow">{language === "tr" ? "Kategori" : "Category"}</p>
                <h2>{group.category}</h2>
                <span>{group.posts.length} {language === "tr" ? "yazı" : group.posts.length === 1 ? "post" : "posts"}</span>
              </div>
              <div className="blog-index-grid">
                {group.posts.map((post) => <BlogCard key={post.slug} post={post} ctaLabel={blog.readCta} />)}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
