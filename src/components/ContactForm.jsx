import React from "react";
import { useState } from "react";
import { addContact } from "../services/api.js";

const blank = {name:"",email:"",phone:"",subject:"",message:""};
export default function ContactForm() {
  const [form,setForm] = useState(blank); const [message,setMessage] = useState(""); const [error,setError] = useState(""); const [saving,setSaving] = useState(false);
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setMessage(""); setError(""); setSaving(true);
    try { await addContact({...form,id:String(Date.now()),status:"unread",createdAt:new Date().toISOString()}); setMessage("Thank you. Your message has been sent."); setForm(blank); }
    catch(err) { setError(err.message); } finally { setSaving(false); }
  }
  return <form onSubmit={submit} className="form-panel">
    <p className="eyebrow">WE'RE HERE TO HELP</p><h2 className="font-display text-3xl mt-2 mb-6">Send us a message</h2>
    {message && <p className="notice-success mb-4">{message}</p>}{error && <p className="notice-error mb-4">{error}</p>}
    <div className="grid sm:grid-cols-2 gap-4">
      <Input label="Full name" name="name" value={form.name} onChange={update} required />
      <Input label="Email address" name="email" type="email" value={form.email} onChange={update} required />
      <Input label="Phone number" name="phone" value={form.phone} onChange={update} />
      <Input label="Subject" name="subject" value={form.subject} onChange={update} required />
    </div>
    <label className="block mt-4"><span className="form-label">Message</span><textarea className="form-textarea" name="message" value={form.message} onChange={update} required /></label>
    <button disabled={saving} className="btn-primary mt-5 w-full">{saving ? "Sending…" : "Send enquiry"}</button>
  </form>;
}
function Input({label,...props}) { return <label><span className="form-label">{label}</span><input className="form-input" {...props}/></label>; }
