import Link from "next/link";
import { Button } from "@mui/material";

export default function Home() {
  return (
    <main className="px-8 py-16">

      {/* HERO */}
      <section className="text-center max-w-3xl mx-auto">

        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Analytics for Modern Startups
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Track growth, monitor user behavior, and make data-driven decisions — all in one powerful dashboard.
        </p>
        <Link href="/pricing">
          <Button variant="contained" size="large">
            Start Free Trial
          </Button>
        </Link>      

      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-8 mt-20">

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            Real-Time Analytics
          </h3>
          <p className="text-gray-600">
            Monitor your users and revenue with live data updates.
          </p>
        </div>

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            User Insights
          </h3>
          <p className="text-gray-600">
            Understand user behavior and improve retention rates.
          </p>
        </div>

        <div className="p-6 shadow-md rounded-lg">
          <h3 className="text-xl font-semibold mb-3">
            Growth Tracking
          </h3>
          <p className="text-gray-600">
            Visualize performance with clean and powerful dashboards.
          </p>
        </div>

      </section>

    </main>
  );
}