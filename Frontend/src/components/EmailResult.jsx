import { useState } from "react";

export default function EmailResult({ email, loading }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(`Subject: ${email.subject}\n\n${email.body}`);
    setCopied(true);
  }

  if (!email) {
    return (
      <section className="rounded-2xl border-2 border-dashed border-indigo-200 p-8 text-center text-slate-500">
        {loading ? "Writing your email…" : "Your email will appear here."}
      </section>
    );
  }

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      {/* airmail stripe */}
      <div className="h-2 bg-[repeating-linear-gradient(45deg,#dc2626_0_12px,#fff_12px_24px,#3730a3_24px_36px,#fff_36px_48px)]" />
      <div className="p-4 sm:p-6">
        <h2 className="border-b border-slate-200 pb-3 text-lg font-semibold break-words">
          {email.subject}
        </h2>
        <p className="py-4 leading-7 break-words whitespace-pre-wrap">{email.body}</p>
        <button
          type="button"
          onClick={copy}
          disabled={loading}
          className="w-full rounded-lg bg-indigo-700 px-5 py-2 text-white hover:bg-indigo-800 disabled:opacity-50 sm:w-auto"
        >
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
    </article>
  );
}