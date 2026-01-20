"use client";

import { basic_url } from "@/lib/config";
import axios from "axios";
import { useEffect, useState } from "react";
import moment from "moment";
import { FaArrowRightLong } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface Article {
  id: number;
  title: string;
  summary: string;
  created_at: string;
  img_url: string;
}

export default function LatestNews() {
  const router = useRouter();
  const [mostPopularArticle, setMostPopularArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${basic_url}blogposts/popular_article_related_articles`)
      .then((res) => {
        if (res.data && res.data[0]) {
          setMostPopularArticle({
            id: res.data[0].id,
            title: res.data[0].title,
            summary: res.data[0].summary,
            created_at: res.data[0].created_at,
            img_url: res.data[0].img_url,
          });
        }
      })
      .catch((err) => {
        console.error("Error fetching popular article:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleViewDetails = () => {
    if (mostPopularArticle) {
      router.push(`/articles/${mostPopularArticle.id}`);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 mt-16">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-green-600" />
        </div>
      </div>
    );
  }

  if (!mostPopularArticle) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-black">
            Latest Article
          </h2>
          <div className="h-1 w-24 bg-green-600"></div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <div className="p-8 md:p-12 flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-4">
                  {moment(mostPopularArticle.created_at).format("MMMM DD, YYYY")}
                </p>
                <h3 className="text-xl md:text-2xl font-bold mb-6 text-black leading-tight">
                  {mostPopularArticle.title}
                </h3>
                <p className="text-base text-gray-700 mb-8 line-clamp-4">
                  {mostPopularArticle.summary}
                </p>
              </div>
              <button
                onClick={handleViewDetails}
                className="group flex items-center gap-3 text-green-600 hover:text-green-700 font-semibold transition-colors focus:outline-none"
              >
                <span>Read Full Article</span>
                <FaArrowRightLong className="group-hover:translate-x-2 transition-transform" size={20} />
              </button>
            </div>
            <div className="relative h-64 md:h-auto min-h-[300px]">
              <img
                src={mostPopularArticle.img_url}
                className="w-full h-full object-cover"
                alt={mostPopularArticle.title}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
