"use client";

import { basic_url } from "@/lib/config";
import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import moment from "moment";
import ArticleCard from "@/components/ArticleCard";
import { Loader2, Search, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface DataItem {
  category_id: number;
  created_at: string;
  img_url: string;
  id: number;
  modified_at: string;
  owner_id: number;
  rating: number;
  summary: string;
  title: string;
}

export default function ArticlesPage() {
  const router = useRouter();
  const [verified, setVerified] = useState(false);
  const [searchVal, setSearchVal] = useState<string>("");
  const [allData, setAllData] = useState<DataItem[]>([]);
  const [pgNumber, setPgNumber] = useState(1);
  const [pgSize, setPgSize] = useState(12);
  const [category, setCategory] = useState<string>("latest");
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ageVerified = sessionStorage.getItem("ageVerified") === "true";
    if (!ageVerified) {
      router.push("/age-verification");
    } else {
      setVerified(true);
    }
  }, [router]);

  const onChange = (pageNumber: number, pageSize: number) => {
    setPgNumber(pageNumber);
    setPgSize(pageSize);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const searchFunction = useCallback(async () => {
    if (!verified) return;
    
    setLoading(true);
    setError(null);
    try {
      let url = "";
      if (category === "popular") {
        if (searchVal) {
          url = `${basic_url}blogposts/articles_by_popualr/${pgNumber}/${pgSize}/${searchVal}`;
        } else {
          url = `${basic_url}blogposts/articles_by_popular/${pgNumber}/${pgSize}`;
        }
      } else {
        if (searchVal) {
          url = `${basic_url}blogposts/articles_by_new/${pgNumber}/${pgSize}/${searchVal}`;
        } else {
          url = `${basic_url}blogposts/articles_by_new/${pgNumber}/${pgSize}`;
        }
      }
      const res = await axios.get(url);
      setAllData(res.data);
    } catch (err) {
      console.error("Error fetching articles:", err);
      setError("Failed to load articles. Please try again.");
      setAllData([]);
    } finally {
      setLoading(false);
    }
  }, [category, pgNumber, pgSize, searchVal, verified]);

  useEffect(() => {
    if (verified) {
      searchFunction();
    }
  }, [searchFunction, verified]);

  useEffect(() => {
    if (!verified) return;
    
    axios
      .get(`${basic_url}blogposts/all_blogposts_count`)
      .then((res) => {
        setTotalCount(res.data.count);
      })
      .catch((err) => {
        console.error("Error fetching count:", err);
      });
  }, [verified]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setPgNumber(1);
      searchFunction();
    }
  };

  const handleCategory = (value: string) => {
    setCategory(value);
    setPgNumber(1);
  };

  const renderPagination = () => {
    const totalPages = Math.ceil(totalCount / pgSize);
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, pgNumber - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Show</span>
          <select
            value={pgSize}
            onChange={(e) => onChange(1, Number(e.target.value))}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="12">12</option>
            <option value="24">24</option>
            <option value="48">48</option>
            <option value="96">96</option>
          </select>
          <span className="text-sm text-gray-600">per page</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange(Math.max(1, pgNumber - 1), pgSize)}
            disabled={pgNumber === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors focus:outline-none"
          >
            {"<"}
          </button>
          {startPage > 1 && (
            <>
              <button
                onClick={() => onChange(1, pgSize)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none"
              >
                1
              </button>
              {startPage > 2 && <span className="px-2">...</span>}
            </>
          )}
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => onChange(page, pgSize)}
              className={`px-4 py-2 border rounded-lg min-w-[48px] h-12 transition-colors focus:outline-none ${
                pgNumber === page
                  ? "bg-green-600 text-white border-green-600 font-semibold"
                  : "border-gray-300 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && <span className="px-2">...</span>}
              <button
                onClick={() => onChange(totalPages, pgSize)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none"
              >
                {totalPages}
              </button>
            </>
          )}
          <button
            onClick={() => onChange(Math.min(totalPages, pgNumber + 1), pgSize)}
            disabled={pgNumber === totalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors focus:outline-none"
          >
            {">"}
          </button>
        </div>
      </div>
    );
  };

  const ArticleSkeleton = () => (
    <div className="flex w-full flex-col gap-4 animate-pulse">
      <div className="h-4 w-32 bg-gray-200 rounded"></div>
      <div className="w-full h-48 bg-gray-200 rounded-lg"></div>
      <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
      <div className="h-4 w-full bg-gray-200 rounded"></div>
      <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
    </div>
  );

  if (!verified) return null;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-4 text-green-600">
                Articles
              </h1>
              <div className="h-1 w-24 bg-green-600 mb-8"></div>
            </div>

            <div className="bg-gray-50 rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    onKeyDown={handleSearch}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-black"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    Sort by:
                  </label>
                  <select
                    value={category}
                    onChange={(e) => handleCategory(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-black"
                  >
                    <option value="latest">Latest</option>
                    <option value="popular">Popular</option>
                  </select>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[...Array(6)].map((_, i) => (
                  <ArticleSkeleton key={i} />
                ))}
              </div>
            ) : allData.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-500">No articles found.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {allData.map((item) => (
                    <ArticleCard
                      key={item.id}
                      id={item.id}
                      author="CBD EXC"
                      time={moment(item.created_at).format("MMM DD, YYYY")}
                      articleTitle={item.title}
                      articleSubtitle={item.summary}
                      img_url={item.img_url}
                    />
                  ))}
                </div>
                {renderPagination()}
              </>
            )}
          </div>

          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4 text-black">News Feed</h3>
                <iframe
                  className="w-full rounded-lg"
                  frameBorder={0}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  scrolling="no"
                  style={{ height: "723px" }}
                  src="https://www.feedspot.com/widgets/lookup/9967KwDLf9b5"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
