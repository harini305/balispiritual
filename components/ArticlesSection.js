"use client";

import { useState } from "react";
import ArticleReader from "./ArticleReader";

function ArticleDate({ date }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date))}</time>;
}

export default function ArticlesSection({ articles }) {
  const [selected, setSelected] = useState(null);
  const featured = articles.filter((article) => article.image);
  const archive = articles.filter((article) => !article.image);
  const lead = featured[0];
  const secondary = featured[1];
  const leadImage = lead.contentImage || lead.image;
  const secondaryImage = secondary.contentImage || secondary.image;

  return (
    <section className="section articles-section" id="articles">
      <div className="shell">
        <div className="section-heading split-heading" data-reveal>
          <h2>Selected articles</h2>
          <p>Read about Balinese rituals, culture and spiritual travel. Only the legitimate source articles are included.</p>
        </div>
        <div className="article-layout">
          <article className="article-lead" data-reveal>
            <img src={leadImage.src} srcSet={leadImage.srcSet} sizes="(max-width: 900px) 100vw, 54vw" alt={leadImage.alt} width={leadImage.width} height={leadImage.height} loading="lazy" />
            <div className="article-lead-copy">
              <h3>{lead.title}</h3>
              <ArticleDate date={lead.date} />
              <p>{lead.excerpt}</p>
              <button type="button" className="text-button" onClick={() => setSelected(lead)}>Read article</button>
            </div>
          </article>
          <div className="article-side">
            <article className="article-secondary" data-reveal>
              <img src={secondaryImage.src} srcSet={secondaryImage.srcSet} sizes="(max-width: 600px) 100vw, 24vw" alt={secondaryImage.alt} width={secondaryImage.width} height={secondaryImage.height} loading="lazy" />
              <div>
                <h3>{secondary.title}</h3>
                <ArticleDate date={secondary.date} />
                <p>{secondary.excerpt}</p>
                <button type="button" className="text-button" onClick={() => setSelected(secondary)}>Read article</button>
              </div>
            </article>
            <div className="article-index" data-reveal>
              <h3>More from the journal</h3>
              <div className="journal-list">
                {archive.map((article) => (
                  <button type="button" key={article.id} onClick={() => setSelected(article)}>
                    <span>{article.title}</span>
                    <ArticleDate date={article.date} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {selected && <ArticleReader article={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
