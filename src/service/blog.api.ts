import http from "./base";
import { BlogPost, ApiResponse, BlogQueryParams, Category, Tag } from "@/types/blog.types";

export const blogApi = {
  // Lấy danh sách bài viết
  getPosts: async (params?: BlogQueryParams): Promise<ApiResponse<BlogPost[]>> => {
    return http.get("/blogs/posts", { params });
  },

  // Lấy chi tiết bài viết theo ID
  getPostById: async (id: string): Promise<ApiResponse<BlogPost>> => {
    return http.get(`/blogs/posts/${id}`);
  },

  // Lấy danh sách tags
  getTags: async (): Promise<ApiResponse<Tag[]>> => {
    return http.get("/blogs/tags");
  },

  // Lấy tag theo ID
  getTagById: async (id: string): Promise<ApiResponse<Tag>> => {
    return http.get(`/blogs/tags/${id}`);
  },

  // Lấy danh sách categories
  getCategories: async (): Promise<ApiResponse<Category[]>> => {
    return http.get("/blogs/categories");
  },

  // Lấy category theo ID
  getCategoryById: async (id: string): Promise<ApiResponse<Category>> => {
    return http.get(`/blogs/categories/${id}`);
  },
};
