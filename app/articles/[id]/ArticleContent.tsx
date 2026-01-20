"use client";

import { basic_url } from "@/lib/config";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface Article {
  category_id: number;
  contents: string;
  created_at: Date;
  id: number;
  modified_at: Date;
  owner_id: number;
  rating: number;
  title: string;
}

interface ArticleContentProps {
  id: number;
}

export default function ArticleContent({ id }: ArticleContentProps) {
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true); // Start with true to show loading state

  useEffect(() => {
    if (id && id > 0) {
      setLoading(true);
      axios
        .get(`${basic_url}blogposts/${id}`)
        .then((res) => {
          let responseData = res.data;
          const contents = responseData?.contents;
          const splited_array = contents?.split("<h2>");
          let content = "";
          for (var i = 0; i < splited_array?.length; i++) {
            content += splited_array[i];
            content += "<h2>";
          }
          responseData["contents"] = content;
          setArticle(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching article:", err);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-green-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Article not found</p>
          <Link
            href="/articles"
            className="text-green-600 hover:text-green-700 font-medium focus:outline-none"
          >
            Back to Articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 mb-6 transition-colors focus:outline-none"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Articles</span>
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 md:p-8 lg:p-12">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-6 leading-tight">
              {article?.title}
            </h1>

            {/* Author and Date */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-gray-600">By:</span>
                <span className="font-semibold text-black">CBD EXC</span>
              </div>
              <div className="text-sm md:text-base text-gray-600">
                <span>Published: </span>
                <span className="font-medium">
                  {moment(article?.created_at).format("YYYY/MM/DD kk:mm:ss")} GMT-5
                </span>
              </div>
            </div>

            {/* Article Content */}
            <style dangerouslySetInnerHTML={{
              __html: `
                .article-content h1 {
                  display: none !important;
                }
                .article-content h2 {
                  font-size: 1.875rem !important;
                  font-weight: 700 !important;
                  margin-top: 2.5rem !important;
                  margin-bottom: 1rem !important;
                  color: #1f2937 !important;
                  line-height: 1.3 !important;
                }
                .article-content h2:first-of-type {
                  margin-top: 1.5rem !important;
                }
                .article-content h3 {
                  font-size: 1.5rem !important;
                  font-weight: 600 !important;
                  margin-top: 1.5rem !important;
                  margin-bottom: 0.75rem !important;
                  color: #374151 !important;
                }
                .article-content p {
                  font-size: 1.125rem !important;
                  line-height: 1.75 !important;
                  margin-bottom: 1.5rem !important;
                  color: #4b5563 !important;
                }
                .article-content img {
                  margin: 2rem auto !important;
                  border-radius: 0.75rem !important;
                  max-width: 100% !important;
                  width: 100% !important;
                  height: auto !important;
                  display: block !important;
                  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
                }
                .article-content ul,
                .article-content ol {
                  margin: 1.5rem 0 !important;
                  padding-left: 2rem !important;
                }
                .article-content ul {
                  list-style-type: disc !important;
                }
                .article-content ol {
                  list-style-type: decimal !important;
                }
                .article-content li {
                  margin: 0.75rem 0 !important;
                  line-height: 1.75 !important;
                  color: #4b5563 !important;
                  font-size: 1.125rem !important;
                }
                .article-content li::marker {
                  color: #6b7280 !important;
                }
                .article-content a {
                  color: #22C55E !important;
                  text-decoration: underline !important;
                  transition: color 0.2s !important;
                }
                .article-content a:hover {
                  color: #16A34A !important;
                }
                .article-content blockquote {
                  border-left: 4px solid #e5e7eb !important;
                  padding-left: 1.5rem !important;
                  margin: 1.5rem 0 !important;
                  font-style: italic !important;
                  color: #6b7280 !important;
                }
                .article-content code {
                  background-color: #f3f4f6 !important;
                  padding: 0.25rem 0.5rem !important;
                  border-radius: 0.25rem !important;
                  font-size: 0.875em !important;
                  color: #1f2937 !important;
                  font-family: 'Courier New', monospace !important;
                }
                .article-content pre {
                  background-color: #1f2937 !important;
                  color: #f9fafb !important;
                  padding: 1.5rem !important;
                  border-radius: 0.5rem !important;
                  overflow-x: auto !important;
                  margin: 1.5rem 0 !important;
                }
                .article-content pre code {
                  background-color: transparent !important;
                  color: inherit !important;
                  padding: 0 !important;
                }
                @media (max-width: 768px) {
                  .article-content h2 {
                    font-size: 1.5rem !important;
                    margin-top: 2rem !important;
                  }
                  .article-content h3 {
                    font-size: 1.25rem !important;
                  }
                  .article-content p,
                  .article-content li {
                    font-size: 1rem !important;
                  }
                  .article-content img {
                    margin: 1.5rem auto !important;
                    border-radius: 0.5rem !important;
                  }
                }
              `
            }} />
            <div className="article-content prose prose-lg max-w-none">
              {article?.contents && (
                <div dangerouslySetInnerHTML={{ __html: article.contents }} />
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
