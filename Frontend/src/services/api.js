const API_URL = import.meta.env.DEV
  ? "http://127.0.0.1:8000"
  : "https://ai-email-writer-silk.vercel.app";
  
function toEmail(text) {
  const [first, ...rest] = text.replace(/\*\*/g, "").trimStart().split("\n");
  return {
    subject: first.replace(/^subject:\s*/i, ""),
    body: rest.join("\n").trimStart(),
  };
}

export async function generateEmail(points, tone, onUpdate) {
  const res = await fetch(`${API_URL}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ points, tone }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(typeof data.detail === "string" ? data.detail : "Request failed.");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onUpdate(toEmail(text)); // screen updates with every piece
  }
}