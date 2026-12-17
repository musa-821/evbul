import { useState } from "react";
import { addContact } from "../services/api";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setFeedback("");

    try {
      await addContact({
        id: crypto.randomUUID(),
        ...form,
        status: "new",
        createdAt: new Date().toISOString()
      });

      setFeedback("Your message has been sent successfully.");
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch {
      setFeedback("Message could not be sent. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Send us a message</h2>

      <input name="name" value={form.name} onChange={update}
        placeholder="Your name" required className="w-full border p-3" />

      <input name="email" type="email" value={form.email} onChange={update}
        placeholder="Email address" required className="w-full border p-3" />

      <input name="phone" type="tel" value={form.phone} onChange={update}
        placeholder="Phone number (optional)" className="w-full border p-3" />

      <input name="subject" value={form.subject} onChange={update}
        placeholder="Subject" required className="w-full border p-3" />

      <textarea name="message" value={form.message} onChange={update}
        placeholder="Write your message..." rows="5" required
        className="w-full border p-3" />

      {feedback && <p role="status">{feedback}</p>}

      <button disabled={loading}
        className="bg-[#193B32] text-white px-6 py-3 disabled:opacity-50">
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}