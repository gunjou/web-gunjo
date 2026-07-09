import React from "react";
import BlogCard from "../../components/cards/BlogCard";

function LatestWritingSection() {
  const articles = [
    {
      category: "Backend",
      title:
        "Optimizing Database Connections and Pooling in High-Traffic Systems",
      snippet:
        "An engineering deep-dive into connection lifecycle tuning parameters, isolating structural lock contentions, and deploying distributed caching layers under extreme traffic environments.",
      date: "Jun 15, 2026",
      readTime: "5 min read",
      slug: "optimizing-database-connection-pooling",
    },
    {
      category: "AI",
      title:
        "Architecting End-to-End Dataset Pipelines for Live Machine Learning Core Inferences",
      snippet:
        "Isolating computational training patterns, structuring automated data transformation nodes, and optimizing latency bounds for computer vision model feature extractions.",
      date: "May 28, 2026",
      readTime: "7 min read",
      slug: "architecting-dataset-pipelines-ml",
    },
    {
      category: "System Design",
      title:
        "Decoupling Microservices Architectures Using Resilient Event-Driven Communication Models",
      snippet:
        "How we configured high-throughput publish-subscribe protocols to prevent single points of system infrastructure failure and handle data routing consistency guarantees.",
      date: "May 10, 2026",
      readTime: "8 min read",
      slug: "decoupling-microservices-event-driven",
    },
  ];

  return (
    <section className="bg-transparent p-4 sm:p-8 font-sans border-t border-slate-900/10 mt-12">
      <div className="mx-auto max-w-7xl w-full">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-gsf-bronze">
              Engineering Journals
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1 tracking-tight">
              Latest Writing
            </h2>
          </div>
          <p className="text-sm text-slate-600 font-medium max-w-md md:text-right">
            Technical writing dissecting software architectural paradigms, core
            computing fundamentals, and system troubleshooting logs.
          </p>
        </div>

        {/* 3-Column Grid untuk Artikel Terbaru */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <BlogCard
              key={index}
              category={article.category}
              title={article.title}
              snippet={article.snippet}
              date={article.date}
              readTime={article.readTime}
              slug={article.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestWritingSection;
