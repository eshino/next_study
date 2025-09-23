import ArticleCard from './ArticleCard'

export default async function NewsPage() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const articles = await res.json();
    return (
        <div>
            <h1>News Articles</h1>
            {articles.map((article: any) => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    );
}
