import React from "react";
import { useState } from "react";
import { addHousingRequest } from "../services/api.js";

const blank = { searchType:"rent", propertyType:"Apartment", city:"Nairobi", area:"", minBudget:"", maxBudget:"", bedrooms:"1", requirements:"", name:"", phone:"", email:"" };
export default function HousingRequestForm() {
  const [form, setForm] = useState(blank); const [message,setMessage] = useState(""); const [error,setError] = useState(""); const [saving,setSaving] = useState(false);
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  async function submit(e) {
    e.preventDefault(); setMessage(""); setError("");
    if (Number(form.minBudget) > Number(form.maxBudget)) { setError("Minimum budget cannot be greater than maximum budget."); return; }
    setSaving(true);
    const request = { id:String(Date.now()), searchType:form.searchType, propertyType:form.propertyType, location:{city:form.city,area:form.area,country:"Kenya"}, minBudget:Number(form.minBudget), maxBudget:Number(form.maxBudget), currency:"KES", bedrooms:Number(form.bedrooms), requirements:form.requirements, contact:{name:form.name,phone:form.phone,email:form.email}, status:"pending", createdAt:new Date().toISOString() };
    try { await addHousingRequest(request); setMessage("Your housing request has been received."); setForm(blank); } catch(err) { setError(err.message); } finally { setSaving(false); }
  }
  return <form onSubmit={submit} className="form-panel">
    <p className="eyebrow">TELL US WHAT YOU NEED</p><h2 className="font-display text-3xl mt-2 mb-2">Looking for a home?</h2><p className="text-muted text-sm mb-6">Send us your requirements so our team understands what you are searching for.</p>
    {message && <p className="notice-success mb-4">{message}</p>}{error && <p className="notice-error mb-4">{error}</p>}
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="I want to" name="searchType" value={form.searchType} onChange={update}><option value="rent">Rent</option><option value="sale">Buy</option></Field>
      <Field label="Property type" name="propertyType" value={form.propertyType} onChange={update}><option>Apartment</option><option>House</option><option>Villa</option><option>Townhouse</option><option>Studio</option></Field>
      <Input label="City" name="city" value={form.city} onChange={update} required />
      <Input label="Area" name="area" value={form.area} onChange={update} required />
      <Input label="Minimum budget (KES)" name="minBudget" type="number" min="0" value={form.minBudget} onChange={update} required />
      <Input label="Maximum budget (KES)" name="maxBudget" type="number" min="0" value={form.maxBudget} onChange={update} required />
      <Input label="Bedrooms" name="bedrooms" type="number" min="0" value={form.bedrooms} onChange={update} required />
      <Input label="Your name" name="name" value={form.name} onChange={update} required />
      <Input label="Phone" name="phone" value={form.phone} onChange={update} required />
      <Input label="Email" name="email" type="email" value={form.email} onChange={update} />
    </div>
    <label className="block mt-4"><span className="form-label">Additional requirements</span><textarea className="form-textarea" name="requirements" value={form.requirements} onChange={update} placeholder="Describe what matters to you…" /></label>
    <button disabled={saving} className="btn-primary mt-5 w-full">{saving ? "Sending…" : "Submit housing request"}</button>
  </form>;
}
function Input({label,...props}) { return <label><span className="form-label">{label}</span><input className="form-input" {...props}/></label>; }
function Field({label,children,...props}) { return <label><span className="form-label">{label}</span><select className="form-input" {...props}>{children}</select></label>; }
