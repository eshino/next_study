type Props = {
    params: {
        id: number;
    };
};
import { notFound } from "next/navigation";
export default async function Page({ params}: Props)
{
    try{
        const article = await fetch(`http://localhost:3000/api/news/${params.id}`).then(res=> res.json());
        return (
            <div>
                <h1>{article.title}</h1>
                <p>{article.content}</p>
            </div>
        );
    }catch(e){
        notFound();
    }
    // const article = articles.find((a) => a.id === params.id); // idはnumber
}