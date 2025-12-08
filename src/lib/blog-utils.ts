import { marked } from "marked";
import { BlogPost } from "@/types/blog.types";

/**
 * Convert markdown content to HTML
 * @param markdown - Markdown string
 * @returns HTML string
 */
export function markdownToHtml(markdown: string): string {
  // Configure marked options
  marked.setOptions({
    gfm: true, // GitHub Flavored Markdown
    breaks: true, // Convert \n to <br>
  });

  return marked(markdown) as string;
}

/**
 * Convert timestamp to readable date
 * @param timestamp - Unix timestamp in seconds
 * @returns Formatted date string
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("vi-VN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Process blog post - convert content and format dates
 * @param post - Blog post from API
 * @returns Processed blog post with HTML content
 */
export function processBlogPost(post: BlogPost): BlogPost & { htmlContent: string } {
  return {
    ...post,
    htmlContent: markdownToHtml(post.content),
  };
}

/**
 * Calculate reading time based on content
 * @param content - Markdown content
 * @returns Reading time in minutes
 */
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Extract excerpt from markdown content
 * @param content - Markdown content
 * @param length - Maximum length of excerpt
 * @returns Excerpt string
 */
export function extractExcerpt(content: string, length: number = 150): string {
  // Remove markdown syntax
  const plainText = content
    .replace(/#{1,6}\s/g, "") // Remove headers
    .replace(/\*\*(.+?)\*\*/g, "$1") // Remove bold
    .replace(/\*(.+?)\*/g, "$1") // Remove italic
    .replace(/\[(.+?)\]\(.+?\)/g, "$1") // Remove links
    .replace(/`(.+?)`/g, "$1") // Remove code
    .replace(/!\[.*?\]\(.*?\)/g, "") // Remove images
    .trim();

  if (plainText.length <= length) return plainText;
  return plainText.substring(0, length) + "...";
}
