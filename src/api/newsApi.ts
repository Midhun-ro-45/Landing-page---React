import apiClient from './apiClient';
import type { Post } from '../types';

export const getLatestNews = async (): Promise<Post[]> => {
  const response = await apiClient.get<Post[]>('/posts?_limit=3');
  return response.data;
};
