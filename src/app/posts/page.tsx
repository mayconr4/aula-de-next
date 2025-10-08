import { Button } from "@/components/button";

interface PostProps{
    id: number;
    title: string;
    body: string;
    userId: number;
}

interface ResponseProps{
    posts: PostProps[]
}

// SERVER COMPONENTS 
export default async function PostsPage() {

    const response = await fetch('https://dummyjson.com/posts');
    const data: ResponseProps = await response.json();

    console.log(data);
    

    return (
        <div className="flex min-h-screen flex-col items-center justify-between p-24">
            <h1 className="text-4xl font-bold">Welcome to the Posts Page</h1>
            
            <Button />
            <div>
                {data.posts.map((post) => (
                    <div key={post.id} className="mb-4 p-4 border rounded shadow">
                        <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
                        <p className="text-gray-600">{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
