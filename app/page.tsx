"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ partnerName: "", partnershipType: "", revenueShare: "", exclusivity: "", ipTerms: "", duration: "", termination: "", mutualBenefits: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    setError("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-600/20 border border-green-500/30 mb-6">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            AI Partnership Agreement Summary Generator
          </h1>
          <p className="text-gray-400 text-lg">Generate a plain-language summary of a partnership agreement for stakeholders.</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Partner Name</label>
              <input type="text" required value={form.partnerName} onChange={(e) => setForm({ ...form, partnerName: e.target.value })} placeholder="TechFlow Inc." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Partnership Type</label>
              <input type="text" required value={form.partnershipType} onChange={(e) => setForm({ ...form, partnershipType: e.target.value })} placeholder="Technology Integration, Reseller, Co-marketing" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Revenue Share</label>
              <input type="text" required value={form.revenueShare} onChange={(e) => setForm({ ...form, revenueShare: e.target.value })} placeholder="70/30 split, $X per seat" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Exclusivity Terms</label>
              <input type="text" required value={form.exclusivity} onChange={(e) => setForm({ ...form, exclusivity: e.target.value })} placeholder="Non-exclusive in NA, exclusive in EMEA" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">IP Terms</label>
            <textarea required rows={2} value={form.ipTerms} onChange={(e) => setForm({ ...form, ipTerms: e.target.value })} placeholder="Joint IP created is co-owned; each party retains ownership of pre-existing IP..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Duration</label>
              <input type="text" required value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="3 years, auto-renewing for 1-year terms" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Termination Clause</label>
              <input type="text" required value={form.termination} onChange={(e) => setForm({ ...form, termination: e.target.value })} placeholder="90-day notice, immediate for breach, no penalty" className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Mutual Benefits</label>
            <textarea required rows={3} value={form.mutualBenefits} onChange={(e) => setForm({ ...form, mutualBenefits: e.target.value })} placeholder="Access to each other's customer base, co-branded marketing, shared technical roadmap..." className="w-full bg-gray-800/80 border border-gray-600/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all resize-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2">
            {loading ? (<><svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Generating...</>) : (<><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>Generate Partnership Summary</>)}
          </button>
        </form>
        {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 mb-8 text-red-300">{error}</div>}
        {result && (
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-6"><svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><h2 className="text-xl font-semibold text-green-400">Generated Partnership Summary</h2></div>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </div>
  );
}
