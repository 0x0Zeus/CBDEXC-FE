import ArticleContent from "./ArticleContent";
import { basic_url } from "@/lib/config";
import axios from "axios";

// Pre-generate all article pages for static export
export async function generateStaticParams(): Promise<{ id: string }[]> {
  try {
    // Fetch total count first
    const countResponse = await axios.get(`${basic_url}blogposts/all_blogposts_count`, {
      timeout: 20000,
    });
    const totalCount = countResponse.data?.count || 0;
    
    if (totalCount === 0) {
      return [{ id: "1" }]; // Fallback for build
    }
    
    // Fetch all articles in batches
    const allArticles: { id: number }[] = [];
    const pageSize = 100;
    const totalPages = Math.ceil(totalCount / pageSize);
    
    // Fetch all pages in parallel
    const fetchPromises = [];
    for (let page = 1; page <= totalPages; page++) {
      fetchPromises.push(
        axios
          .get(`${basic_url}blogposts/articles_by_new/${page}/${pageSize}`, {
            timeout: 20000,
          })
          .then((response) => {
            if (response.data && Array.isArray(response.data)) {
              return response.data;
            }
            return [];
          })
          .catch((err) => {
            console.error(`Error fetching page ${page}:`, err.message);
            return [];
          })
      );
    }
    
    // Wait for all fetches to complete
    const results = await Promise.all(fetchPromises);
    results.forEach((articles) => {
      if (Array.isArray(articles)) {
        allArticles.push(...articles);
      }
    });
    
    // Remove duplicates
    const uniqueArticles = Array.from(
      new Map(allArticles.map((article) => [article.id, article])).values()
    );
    
    // Return all article IDs
    const params = uniqueArticles.map((article: { id: number }) => ({
      id: article.id.toString(),
    }));
    
    console.log(`[generateStaticParams] Generated ${params.length} static params for articles`);
    
    if (params.length === 0) {
      return [{ id: "1" }]; // Fallback
    }
    
    return params;
  } catch (error: any) {
    console.error("[generateStaticParams] Error:", error.message || error);
    return [{ id: "1" }]; // Fallback for build
  }
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  console.log("resolvedParams", resolvedParams);
  const idString = resolvedParams.id;
  // Extract ID and convert to number
  const id = parseInt(idString, 10) || 0; // Convert string to number, default to 0 if invalid

  return <ArticleContent id={id} />;
}
