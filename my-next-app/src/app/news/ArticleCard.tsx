'use client';
import { useState } from "react";
export default function ArticleCard({ article }: { article: any }) {
    const [liked, setLiked] = useState(false);
    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '10px' }}>
            <h2>{article.title}</h2>
            <p>{article.body}</p>
            <button onClick={() => setLiked(!liked)}>
                {liked ? 'Liked' : 'Like'}
            </button>
        </div>
    );
}