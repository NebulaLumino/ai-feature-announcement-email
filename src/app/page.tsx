"use client";
import { useState } from "react";

function MDRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
      {content.split("\n").map((line, i) => {
        if (line.startsWith("## ")) return <h2 key={i} className="text-blue-400 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h2>;
        if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-slate-200 mt-3 mb-1">{line.replace(/\*\*/g, "")}</p>;
        if (line.startsWith("- ")) return <li key={i} className="ml-4 text-slate-300">{line.replace("- ", "")}</li>;
        if (line.trim() === "") return <br key={i} />;
        return <p key={i} className="text-slate-300">{line}</p>;
      })}
    </div>
  );
}

export default function FeatureEmailPage() {
  const [form, setForm] = useState({ featureName: "", whatItDoes: "", whyItMatters: "", howToUse: "", hasScreenshots: "No" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.featureName.trim()) return;
    setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      setOutput(data.result ?? data.error ?? "");
    } catch { setOutput("Error: Failed to generate feature email."); }
    finally { setLoading(false); }
  };

  const copyToClipboard = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-5">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-white">📧 AI Feature Announcement Email Generator</h1>
          <p className="mt-1 text-sm text-slate-400">User-facing feature emails — powered by DeepSeek AI</p>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="space-y-5">
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-blue-400">Feature Details</h2>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Feature Name <span className="text-red-400">*</span></label>
                <input name="featureName" value={form.featureName} onChange={handleChange} placeholder="e.g. Smart Search, Advanced Filters" className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">What It Does</label>
                <textarea name="whatItDoes" value={form.whatItDoes} onChange={handleChange} rows={2} placeholder="Describe the feature functionality..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Why It Matters</label>
                <textarea name="whyItMatters" value={form.whyItMatters} onChange={handleChange} rows={2} placeholder="The user benefit — why they should care..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">How to Use It</label>
                <textarea name="howToUse" value={form.howToUse} onChange={handleChange} rows={2} placeholder="Brief steps to get started with this feature..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Screenshots / GIFs Available</label>
                <select name="hasScreenshots" value={form.hasScreenshots} onChange={handleChange} className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                  <option>Yes</option>
                  <option>No</option>
                </select>
              </div>
              <button onClick={handleSubmit} disabled={loading || !form.featureName.trim()} className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
                {loading ? <><span className="animate-spin">⟳</span> Generating...</> : "⚡ Generate Feature Email"}
              </button>
            </div>
          </section>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-300">Feature Email</h2>
              {output && <button onClick={copyToClipboard} className="text-xs text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded px-3 py-1 transition-colors">{copied ? "✓ Copied!" : "Copy"}</button>}
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 min-h-[400px] overflow-auto max-h-[80vh]">
              {loading ? <div className="flex items-center justify-center h-64 text-slate-500"><span className="animate-pulse text-sm">Writing your feature email...</span></div>
              : output ? <MDRenderer content={output} />
              : <div className="flex flex-col items-center justify-center h-64 text-slate-600 text-sm"><span className="text-3xl mb-3">📧</span>Your feature email will appear here</div>}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
