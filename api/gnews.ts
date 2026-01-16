import axios from 'axios';

const API_KEY = 'd4ed275be9c98da7da47f126cd15dede';
const BASE_URL = 'https://gnews.io/api/v4';

export interface Article {
  title: string;
  author: string;
  image: string;
  url: string;
}

export async function getTopHeadlines(limit: number = 10): Promise<Article[]> {
  try {
    const res = await axios.get(
      `${BASE_URL}/top-headlines?token=${API_KEY}&max=${limit}`,
    );
    return res.data.articles;
  } catch (err) {
    console.error('Error fetching top headlines:', err);
    return [];
  }
}

export async function searchArticles(query: string): Promise<Article[]> {
  try {
    const res = await axios.get(
      `${BASE_URL}/search?q=${query}&token=${API_KEY}`,
    );
    return res.data.articles;
  } catch (err) {
    console.error('Error searching articles:', err);
    return [];
  }
}
