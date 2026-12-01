"use client";

import Dialog from "./Dialog";

export default function ArticleReader({ article, onClose }) {
  const date = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.date));
  return (
    <Dialog title="Selected article" onClose={onClose} className="article-dialog">
      <article className="article-reader">
        <p className="article-title">{article.title}</p>
        <time dateTime={article.date}>{date}</time>
        {article.contentImage && (
          <img className="article-content-image" src={article.contentImage.src} srcSet={article.contentImage.srcSet} sizes="(max-width: 800px) 100vw, 800px" alt={article.contentImage.alt} width={article.contentImage.width} height={article.contentImage.height} />
        )}
        <div className="article-html" dangerouslySetInnerHTML={{ __html: article.html }} />
      </article>
    </Dialog>
  );
}
