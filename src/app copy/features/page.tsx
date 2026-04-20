export default function Features() {
  return (
    <main className="px-8 py-16">

      <h1 className="text-4xl font-bold text-center mb-12">
        Features
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            Server Side Rendering
          </h3>
          <p className="text-gray-600">
            Fast rendering using Next.js SSR capabilities.
          </p>
        </div>

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            Modern UI Design
          </h3>
          <p className="text-gray-600">
            Clean layouts using Tailwind CSS.
          </p>
        </div>

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            API Integration
          </h3>
          <p className="text-gray-600">
            Seamless backend connectivity using REST APIs.
          </p>
        </div>

      </div>

    </main>
  );
}