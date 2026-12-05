import { articles } from "@/content/articles";
import { ArticleCard } from "@/components/ui/article-card";
import { AnimatedButton } from "@/components/ui/animated-button";

export function Insights() {
  return (
    <section aria-label="Homepage Blog Posts Section" className="blog-posts parallax-section bg-white relative rounded-t-2.5xl flex flex-col gap-8 lg:gap-2.5 xl:gap-15 2xl:gap-13 3xl:gap-18.5 bg-white px-5 lg:px-7.5 xl:px-10 2xl:px-13.5 3xl:px-20 pt-30 md:pt-40 lg:pt-30 xl:pt-blog-wrapper-xl">
      <div className="grid lg:grid-cols-2 md:items-end gap-6 md:gap-8">
        <h2 className="blog-posts_title text-title-h3-mb md:title-h3 lg:title-h4 xl:text-title-h3-xl 2xl:text-title-h3-2xl">
          <span className="ez-toc-section" id="discovering-the-ideas-trends-and-strategies-that-define-the-digital-world"></span>
          Discovering the ideas, trends, and strategies that define the digital world
          <span className="ez-toc-section-end"></span>
        </h2>
        <AnimatedButton target="_self" href="https://alvacommerce.com/blog/" role="button" className="btn-line inline-flex animated-button w-fit lg:ml-auto">{"View all"}</AnimatedButton>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-15 md:gap-7.5 lg:gap-5 xl:gap-7.5 2xl:gap-10 3xl:gap-12.5">{articles.map((article) => <ArticleCard key={article.href} article={article} />)}</div>
    </section>
  );
}
