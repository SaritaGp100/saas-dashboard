import { notFound } from "next/navigation";

const blogs = [
  {
    slug: "nextjs-performance",
    title: "Improving Performance in Next.js",
    content:
      "Next.js provides many built-in optimizations like image optimization and code splitting.",
  },
  {
    slug: "seo-best-practices",
    title: "SEO Best Practices",
    content:
      "Using metadata and structured content helps improve search rankings.",
  },
  {
    slug: "modern-ui-design",
    title: "Modern UI Design Tips",
    content:
      "Consistent spacing, typography, and responsive layouts improve user experience.",
  },
];

export default function BlogDetail({
  params,
}: {
  params: { slug: string };
}) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="px-8 py-16 max-w-3xl mx-auto">

      <h1 className="text-4xl font-bold mb-6">
        {blog.title}
      </h1>

      <p className="text-gray-600 leading-relaxed">
        {blog.content}
      </p>

    </main>
  );
}