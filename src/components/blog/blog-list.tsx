"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useMemo } from "react";
import { BlogPost, Category } from "@/types/blog.types";
import { blogApi } from "@/service/blog.api";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 12;

  useEffect(() => {
    // Fetch categories from API
    const fetchCategories = async () => {
      try {
        const response = await blogApi.getCategories();
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const featuredPosts = posts.slice(0, 3); // 3 bài viết nổi bật

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((post) => post.category.slug === activeCategory);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <h1 className="text-4xl font-bold mb-12">Blog</h1>

      {/* Featured Posts Carousel */}
      {featuredPosts.length > 0 && (
        <div className="mb-12">
          <Carousel className="w-full">
            <CarouselContent>
              {featuredPosts.map((post) => (
                <CarouselItem key={post.id}>
                  <Link href={`/blog/${post.id}`} className="group block">
                    <article className="bg-card rounded-2xl overflow-hidden border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl">
                      <div className="grid md:grid-cols-2 gap-0">
                        {/* Featured Image */}
                        <div className="relative h-64 md:h-[400px] bg-muted overflow-hidden">
                          {post.thumbnail_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={post.thumbnail_url}
                              alt={post.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                              <span className="text-6xl">📝</span>
                            </div>
                          )}
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-primary text-primary-foreground font-semibold px-3 py-1">
                              Nổi bật
                            </Badge>
                          </div>
                        </div>

                        {/* Featured Content */}
                        <div className="p-8 md:p-10 flex flex-col justify-center">
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map((tag) => (
                              <Badge key={tag.id} variant="secondary" className="text-sm">
                                {tag.name}
                              </Badge>
                            ))}
                          </div>
                          <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-primary transition-colors">
                            {post.name}
                          </h2>
                          <p className="text-muted-foreground text-lg mb-6 line-clamp-3">
                            {post.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{post.category.name}</span>
                            <span>•</span>
                            <span>
                              {new Date(post.published_at * 1000).toLocaleDateString("vi-VN")}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      )}

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-4 mb-12 border-b pb-4">
        <button
          onClick={() => setActiveCategory("all")}
          className={`text-lg font-medium pb-2 transition-colors relative ${
            activeCategory === "all"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          All
          {activeCategory === "all" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.slug)}
            className={`text-lg font-medium pb-2 transition-colors relative ${
              activeCategory === category.slug
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {category.name}
            {activeCategory === category.slug && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Chưa có bài viết nào trong danh mục này</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} className="group">
                <article className="bg-card rounded-xl overflow-hidden border hover:border-primary/50 transition-all duration-300 hover:shadow-lg h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-48 bg-muted overflow-hidden">
                    {post.thumbnail_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.thumbnail_url}
                        alt={post.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                        <span className="text-4xl">📝</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.name}
                    </h2>

                    <div className="mt-auto">
                      {post.tags.length > 0 && (
                        <Badge variant="secondary" className="text-xs font-medium">
                          {post.tags[0].name}
                        </Badge>
                      )}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Show first page, last page, current page, and pages around current
                if (
                  page === 1 ||
                  page === totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="icon"
                      onClick={() => handlePageChange(page)}
                      className="w-10 h-10"
                    >
                      {page}
                    </Button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return (
                    <span key={page} className="px-2 text-muted-foreground">
                      ...
                    </span>
                  );
                }
                return null;
              })}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
