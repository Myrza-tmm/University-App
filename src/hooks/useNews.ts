import { useEffect, useState, useCallback } from 'react';
import type { NewsItem, Status } from '../types/news';

export function useNews() {
  const [data, setData] = useState<NewsItem[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setStatus('loading');
    try {
      const res = await fetch('https://newsapi.org/v2/everything?q=tesla&from=2026-10-27&sortBy=publishedAt&apiKey=62b2ce0bf6db44e996276b70636c1bbc');
      const json = await res.json();

      const mapped: NewsItem[] = (json.articles || []).map((a: any) => ({
        id: a.url,
        title: a.title,
        summary: a.description,
        image_url: a.image,
        published_at: a.publishedAt,
      }));

      setData(mapped);
      setStatus('success');
    } catch (e) {
      setStatus('error');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  return { data, status, refreshing, refresh: () => fetchNews(true) };
}