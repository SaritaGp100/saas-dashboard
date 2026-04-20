const blogs = [
  {
    slug: "nextjs-performance",
    title: "Improving Performance in Next.js",
    description: "Learn how to optimize your Next.js applications.",
  },
  {
    slug: "seo-best-practices",
    title: "SEO Best Practices",
    description: "How to improve SEO using Next.js features.",
  },
  {
    slug: "modern-ui-design",
    title: "Modern UI Design Tips",
    description: "Build beautiful responsive interfaces.",
  },
];

export default function Blog() {
  return (
    <main className="px-8 py-16">

      <h1 className="text-4xl font-bold text-center mb-12">
        Blog
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {blogs.map((blog) => (
          <a
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            className="p-6 border rounded-lg shadow hover:shadow-lg transition"
          >

            <h2 className="text-xl font-semibold mb-3">
              {blog.title}
            </h2>

            <p className="text-gray-600">
              {blog.description}
            </p>

          </a>
        ))}

      </div>

    </main>
  );
}