import { Suspense } from "react";
import { blogApi } from "@/service/blog.api";
import { BlogList } from "@/components/blog/blog-list";
import { BlogHeader } from "@/components/blog/blog-header";
import { BlogFooter } from "@/components/blog/blog-footer";
import AnimatedLoadingSkeleton from "@/components/blog/animated-loading-skeleton";

async function BlogContent() {
  try {
    const response = await blogApi.getPosts({ page: 1, page_size: 100 });
    const posts = response.data;
    return <BlogList posts={posts} />;
  } catch (error) {
    console.error("Error fetching posts:", error);
    return <BlogList posts={[]} />;
  }
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <Suspense fallback={<AnimatedLoadingSkeleton />}>
        <BlogContent />
      </Suspense>
      <BlogFooter />
    </div>
  );
}
