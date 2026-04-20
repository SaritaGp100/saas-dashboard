export default function Dashboard() {
  return (
    <main className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="p-6 shadow rounded-lg">
          <h2 className="text-lg font-semibold">
            Revenue
          </h2>
          <p className="text-2xl mt-2">
            ₹45,000
          </p>
        </div>

        <div className="p-6 shadow rounded-lg">
          <h2 className="text-lg font-semibold">
            Users
          </h2>
          <p className="text-2xl mt-2">
            1,200
          </p>
        </div>

        <div className="p-6 shadow rounded-lg">
          <h2 className="text-lg font-semibold">
            Growth
          </h2>
          <p className="text-2xl mt-2">
            +18%
          </p>
        </div>

      </div>

    </main>
  );
}