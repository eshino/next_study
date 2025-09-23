const articles: {[key: string]: {title: string; content: string}} = 
{
    "1": { title: "News 1", content: "This is the content of News 1." },
    "2": { title: "News 2", content: "This is the content of News 2." },
    "3": { title: "News 3", content: "This is the content of News 3." },
};
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const id = params.id;
    const article = articles[id];
    if (!article) {
        return NextResponse.json({message: "Article not found"}, { status: 404 });
    }
    return NextResponse.json(article);
}