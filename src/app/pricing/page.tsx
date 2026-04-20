export default function Pricing() {
  return (
    <main className="px-8 py-16">

      <h1 className="text-4xl font-bold text-center mb-12">
        Simple, Transparent Pricing
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Starter */}
        <div className="p-8 shadow-lg rounded-xl border text-center">
          <h2 className="text-2xl font-semibold mb-4">Starter</h2>
          <p className="text-4xl font-bold mb-6">₹0</p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Basic Analytics</li>
            <li>✔ 1 Project</li>
            <li>✔ Community Support</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Get Started
          </button>
        </div>

        {/* Growth */}
        <div className="p-8 shadow-lg rounded-xl border text-center scale-105">
          <h2 className="text-2xl font-semibold mb-4">Growth</h2>
          <p className="text-4xl font-bold mb-6">₹999/mo</p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Real-Time Analytics</li>
            <li>✔ Unlimited Projects</li>
            <li>✔ API Access</li>
            <li>✔ Priority Support</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Start Free Trial
          </button>
        </div>

        {/* Enterprise */}
        <div className="p-8 shadow-lg rounded-xl border text-center">
          <h2 className="text-2xl font-semibold mb-4">Enterprise</h2>
          <p className="text-4xl font-bold mb-6">Custom</p>

          <ul className="text-gray-600 space-y-2 mb-6">
            <li>✔ Advanced Insights</li>
            <li>✔ Dedicated Support</li>
            <li>✔ Custom Integrations</li>
            <li>✔ SLA Guarantee</li>
          </ul>

          <button className="bg-black text-white px-6 py-2 rounded-lg">
            Contact Sales
          </button>
        </div>

      </div>

    </main>
  );
}