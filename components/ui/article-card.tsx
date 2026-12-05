export type Article = {
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  author: string;
  role: string;
  portrait: string;
  date: string;
  topics: { label: string; href: string; className: string }[];
};

export function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="blog-posts_blog-post-preview flex flex-col gap-5 2xl:gap-7 3xl:gap-7.5">
      <a href={article.href}>
        <div className="w-full aspect-[335/372] xl:h-blog-image-xl 2xl:h-blog-image-2xl rounded-2xl hover:rounded-5xl 2xl:hover:rounded-6.5xl 2xl:rounded-2.5xl 3xl:rounded-3.5xl overflow-hidden transition-all delay-150 duration-500">
          <img decoding="async" src={article.image} alt={article.imageAlt} loading="lazy" className="w-full h-full object-cover" />
        </div>
      </a>
      <div className="flex flex-wrap flex-row gap-5 items-center">
        <ul className="flex flex-wrap gap-1.25">{article.topics.map((topic) => <li key={topic.href} className={topic.className}><a href={topic.href}><span>{topic.label}</span></a></li>)}</ul>
        <span className="2xl:hidden text-grey-dark text-subtitle-pc xl:text-chip-xl">{article.date}</span>
      </div>
      <h3 className="text-title-h6-mb xl:text-title-h8-xl 2xl:text-title-h8-2xl">
        <a href={article.href}>{article.title}</a>
      </h3>
      <div className="flex flex-row gap-2 items-center 2xl:hidden">
        <img decoding="async" src={article.portrait} alt={article.author} loading="lazy" className="w-8.5 h-8.5 shrink-0 rounded-full overflow-hidden" />
        <div className="flex flex-col gap-0.5">
          <span className="text-subtitle-pc-lg">{article.author}</span>
          <span className="text-subtitle-pc text-grey-dark">{article.role}</span>
        </div>
      </div>
      <div className="hidden 2xl:block">
        <span className="text-subtitle-pc-xl 2xl:text-subtitle-pc-2xl text-grey-dark">{article.date}</span>
      </div>
    </div>
  );
}
