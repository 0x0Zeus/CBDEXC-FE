"use client";

import Link from "next/link";
import moment from "moment";

interface ArticleCardProps {
  id: number;
  author: string;
  time: string;
  articleTitle: string;
  articleSubtitle: string;
  img_url: string;
}

export default function ArticleCard({
  id,
  author,
  time,
  articleTitle,
  articleSubtitle,
  img_url,
}: ArticleCardProps) {
  return (
    <Link href={`/articles/${id}`} className="block focus:outline-none">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="relative h-48 w-full">
          <img
            src={img_url}
            alt={articleTitle}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <span>{author}</span>
            
            <span>•</span>
            <span>{time}</span>
          </div>
          <h3 className="text-xl font-bold text-black mb-3 line-clamp-2">
            {articleTitle}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-3 flex-grow">
            {articleSubtitle}
          </p>
        </div>
      </div>
    </Link>
  );
}
