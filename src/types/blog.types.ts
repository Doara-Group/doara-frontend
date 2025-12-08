
export interface SEOInfo {
  meta_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
  og_image: string;
  canonical_url: string;
}


export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: number;
  seo: SEOInfo;
}


export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: number;
  seo: SEOInfo;
}


export interface BlogPost {
  slug: string;
  id: string;
  name: string;
  description: string;
  thumbnail_url: string; 
  content: string; 
  view_count: number;
  seo_info: SEOInfo;
  created_at: number;
  published_at: number;
  category: Category;
  tags: Tag[];
}


export interface ApiMeta {
  current_page: number;
  page_size: number;
  total_pages: number;
  total_elements: number;
}


export interface ApiResponse<T> {
  status: "SUCCESS" | "ERROR";
  data: T;
  meta?: ApiMeta;
  message?: string;
}


export interface BlogQueryParams {
  page?: number;
  page_size?: number;
  category?: string;
  tag?: string;
  search?: string;
}
