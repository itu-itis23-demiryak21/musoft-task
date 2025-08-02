import { client } from '../lib/sanity';

type BlogPost = {
  title: string;
  content: string;
};

export default async function Home() {
  const posts: BlogPost[] = await client.fetch(`*[_type == "blogPost"]{title, content}`);

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">Musoft Blog</h1>
      {posts.map((post, index) => (
        <div key={index} className="mt-4 border p-4 rounded">
          <h2 className="text-xl">{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </main>
  );
}
