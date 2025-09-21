type Props = {
    params: {
        id: number;
    };
};
import { notFound } from "next/navigation";
export default async function Page({ params}: Props)
{
    const articles = [
        { title: "News 1", content: "This is the content of News 1." },
        { title: "News 2", content: "This is the content of News 2." },
        { title: "News 3", content: "This is the content of News 3." },
    ];
    const article = articles[params.id-1];
    if (!article) {
        notFound();
    }
    // const article = articles.find((a) => a.id === params.id); // idはnumber
    return (
        <div>
            <h1>{articles[params.id-1].title}</h1>
            <p>{articles[params.id-1].content}</p>
        </div>
    );
}