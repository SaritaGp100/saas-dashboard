export default function Pricing() {
  return (
    <main className="px-8 py-16">

      <h1 className="text-4xl font-bold text-center mb-12">
        Pricing Plans
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Basic Plan */}
        <div className="p-8 shadow-lg rounded-xl border text-center">

          <h2 className="text-2xl font-semibold mb-4">
            Basic
          </h2>

          <p className="text-4xl font-bold mb-6">
            ₹499/mo
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Dashboard Access</li>
            <li>✔ Basic Analytics</li>
            <li>✔ Email Support</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Choose Plan
          </button>

        </div>

        {/* Pro Plan */}
        <div className="p-8 shadow-lg rounded-xl border text-center scale-105">

          <h2 className="text-2xl font-semibold mb-4">
            Pro
          </h2>

          <p className="text-4xl font-bold mb-6">
            ₹999/mo
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Advanced Analytics</li>
            <li>✔ API Access</li>
            <li>✔ Priority Support</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Choose Plan
          </button>

        </div>

        {/* Enterprise Plan */}
        <div className="p-8 shadow-lg rounded-xl border text-center">

          <h2 className="text-2xl font-semibold mb-4">
            Enterprise
          </h2>

          <p className="text-4xl font-bold mb-6">
            ₹1999/mo
          </p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Full Dashboard</li>
            <li>✔ Custom Integrations</li>
            <li>✔ Dedicated Support</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Choose Plan
          </button>

        </div>

      </div>

    </main>
  );
}