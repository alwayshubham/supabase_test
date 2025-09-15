"use client";
import { useEffect, useState } from "react";

interface News {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export default function NewsroomPage() {
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    fetch("/api/newsroom")
      .then((res) => res.json())
      .then((data) => setNews(data));
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Newsroom</h1>
      {news.map((item) => (
        <div
          key={item.id}
          className="border rounded p-4 mb-4 shadow-sm bg-white"
        >
          <h2 className="text-xl font-semibold">{item.title}</h2>
          <p className="text-gray-700">{item.content}</p>
          <p className="text-sm text-gray-500 mt-2">
            By {item.author} • {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
