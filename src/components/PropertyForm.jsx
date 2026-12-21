import React from "react";
import { useState } from "react";
import { addProperty } from "../services/api.js";

const initial = { title:"", propertyType:"Apartment", description:"", city:"Nairobi", area:"", price:"", bedrooms:"", bathrooms:"", image:"/images/house1.svg", name:"", phone:"", email:"" };

export default function PropertyForm({ listingType = "sale" }) {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setMessage(""); setError("");
    setSaving(true);
    const property = {
      id: String(Date.now()), title: form.title.trim(), listingType, propertyType: form.propertyType,
      description: form.description.trim(), location: { city: form.city.trim(), area: form.area.trim(), country: "Kenya" },
      price: Number(form.price), currency: "KES", ...(listingType === "rent" ? { rentPeriod: "monthly" } : {}),
      bedrooms: Number(form.bedrooms), bathrooms: Number(form.bathrooms), area: 0, areaUnit: "sqm",
      features: [], images: [form.image.trim() || "/images/house1.svg"],
      contact: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() },
      status: "approved", availability: "available", createdAt: new Date().toISOString()
    };
    try { await addProperty(property); setMessage("Your property has been submitted for review. It will appear publicly after approval."); setForm(initial); }
    catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }
  return <form onSubmit={submit} className="form-panel">
    <div className="mb-6"><p className="eyebrow">PROPERTY OWNERS</p><h2 className="font-display text-3xl mt-2">List your property</h2><p className="text-muted text-sm mt-2">Share the details and our team can review your listing.</p></div>
    {message && <p className="notice-success mb-4">{message}</p>}{error && <p className="notice-error mb-4">{error}</p>}
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Property title" name="title" value={form.title} onChange={update} required />
      <label><span className="form-label">Property type</span><select className="form-input" name="propertyType" value={form.propertyType} onChange={update}><option>Apartment</option><option>House</option><option>Villa</option><option>Townhouse</option><option>Studio</option></select></label>
      <Field label="City" name="city" value={form.city} onChange={update} required />
      <Field label="Area / neighbourhood" name="area" value={form.area} onChange={update} required />
      <Field label={`Price (KES${listingType === "rent" ? " per month" : ""})`} name="price" type="number" min="1" value={form.price} onChange={update} required />
      <Field label="Bedrooms" name="bedrooms" type="number" min="0" value={form.bedrooms} onChange={update} required />
      <Field label="Bathrooms" name="bathrooms" type="number" min="0" value={form.bathrooms} onChange={update} required />
      <Field label="Image path or URL" name="image" value={form.image} onChange={update} />
      <Field label="Your name" name="name" value={form.name} onChange={update} required />
      <Field label="Phone number" name="phone" value={form.phone} onChange={update} required />
      <Field label="Email address" name="email" type="email" value={form.email} onChange={update} />
    </div>
    <label className="block mt-4"><span className="form-label">Description</span><textarea className="form-textarea" name="description" value={form.description} onChange={update} required /></label>
    <button disabled={saving} className="btn-primary mt-5 w-full">{saving ? "Submitting…" : "Submit property for review"}</button>
    <p className="text-xs text-muted mt-3">Submissions are saved as pending and are not published automatically.</p>
  </form>;
}
function Field({ label, ...props }) { return <label><span className="form-label">{label}</span><input className="form-input" {...props} /></label>; }
