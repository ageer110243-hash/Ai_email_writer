import { useState } from "react";
import EmailForm from "./components/EmailForm";
import EmailResult from "./components/EmailResult";
import { generateEmail } from "./services/api";

export default function App() {
  const [email, setEmail] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(points, tone) {
    setLoading(true);
    setError("");
    setEmail(null);
    try {
      await generateEmail(points, tone, setEmail);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-indigo-50 text-slate-800">
      <header className="bg-indigo-950 px-4 py-6 text-white sm:py-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold sm:text-3xl">AI Email Writer</h1>
          <p className="mt-1 text-indigo-200">Write a few points and get a ready email.</p>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 p-4 sm:py-8 lg:grid-cols-2 lg:items-start">
        <div>
          <EmailForm onGenerate={handleGenerate} loading={loading} />
          {error && (
            <p className="mt-4 rounded-lg bg-red-100 p-3 text-red-800" role="alert">{error}</p>
          )}
        </div>
        <EmailResult key={loading ? "writing" : "done"} email={email} loading={loading} />
      </main>
    </div>
  );
}