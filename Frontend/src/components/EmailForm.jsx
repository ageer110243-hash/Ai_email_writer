import { useState } from "react";

const TONES = ["formal", "friendly", "short"];

export default function EmailForm({ onGenerate, loading }) {
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("formal");

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
      <label htmlFor="points" className="block font-semibold">
        What should the email say?
      </label>
      <textarea
        id="points"
        rows="7"
        maxLength="2000"
        placeholder="Ask sir for 2 days leave because of a family wedding"
        value={points}
        onChange={(e) => setPoints(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-300 p-3 focus:outline-2 focus:outline-indigo-600"
      />
      <p className="text-right text-sm text-slate-500">{points.length}/2000</p>

      <p className="mb-2 font-semibold">Tone</p>
      <div className="grid grid-cols-3 gap-2">
        {TONES.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={tone === name}
            onClick={() => setTone(name)}
            className={`rounded-lg border px-2 py-2 capitalize ${
              tone === name
                ? "border-indigo-700 bg-indigo-100 font-semibold text-indigo-900"
                : "border-slate-300 hover:bg-slate-50"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onGenerate(points.trim(), tone)}
        disabled={loading || points.trim().length < 3}
        className="mt-5 w-full rounded-xl bg-indigo-700 py-3 font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
      >
        {loading ? "Writing…" : "Write email"}
      </button>
    </section>
  );
}