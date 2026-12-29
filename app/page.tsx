import providers from '../data/providers';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Need HVAC or a Plumber this week?</h1>
      <p className="text-lg mb-8 text-gray-600">
        Southeast homeowners are waiting days for service. We connect you with available independent technicians in Florida, Georgia, Texas, and South Carolina.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {providers.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-sm text-blue-600 mb-2">{p.city}, {p.state} · {p.trade}</p>
            <p className="mb-3">{p.bio}</p>
            <p className="text-sm text-gray-500">Typical rate: {p.rate}</p>
            <a href={`tel:${p.phone}`} className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Call now
            </a>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-lg border">
        <h2 className="text-2xl font-semibold mb-4">Request a tech</h2>
        <form className="space-y-4">
          <input className="w-full border p-3 rounded" placeholder="Your name" />
          <input className="w-full border p-3 rounded" placeholder="Phone" />
          <input className="w-full border p-3 rounded" placeholder="City / ZIP" />
          <select className="w-full border p-3 rounded">
            <option>HVAC</option>
            <option>Plumbing</option>
            <option>Both</option>
          </select>
          <textarea className="w-full border p-3 rounded" rows={3} placeholder="What's the problem?" />
          <button type="button" className="bg-green-600 text-white px-6 py-3 rounded font-medium">
            Get matched
          </button>
        </form>
        <p className="text-sm text-gray-500 mt-4">This is a working demo. Wire to email/SMS or a real backend next.</p>
      </div>
    </main>
  );
}
