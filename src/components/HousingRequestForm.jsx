import { useState } from "react";
import { addHousingRequest } from "../services/api";

export default function HousingRequestForm() {
  const [form, setForm] = useState({
    searchType: "rent",
    propertyType: "house",
    city: "",
    area: "",
    minBudget: "",
    maxBudget: "",
    bedrooms: "2",
    requirements: "",
    contactName: "",
    contactPhone: "",
    contactEmail: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (Number(form.minBudget) > Number(form.maxBudget)) {
      setMessage("Minimum budget cannot exceed maximum budget.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await addHousingRequest({
        id: crypto.randomUUID(),
        searchType: form.searchType,
        propertyType: form.propertyType,
        location: {
          city: form.city.trim(),
          area: form.area.trim(),
          country: "Kenya"
        },
        minBudget: Number(form.minBudget),
        maxBudget: Number(form.maxBudget),
        currency: "KES",
        bedrooms: Number(form.bedrooms),
        requirements: form.requirements.trim(),
        contactName: form.contactName.trim(),
        contactPhone: form.contactPhone.trim(),
        contactEmail: form.contactEmail.trim(),
        status: "pending",
        createdAt: new Date().toISOString()
      });

      setMessage("Your property request has been submitted.");
      setForm({
        searchType: "rent",
        propertyType: "house",
        city: "",
        area: "",
        minBudget: "",
        maxBudget: "",
        bedrooms: "2",
        requirements: "",
        contactName: "",
        contactPhone: "",
        contactEmail: ""
      });
    } catch {
      setMessage("Could not submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border p-6 space-y-4">
      <h2 className="text-2xl font-semibold">Tell us what you are looking for</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <select name="searchType" value={form.searchType} onChange={update}
          className="border p-3">
          <option value="rent">I want to rent</option>
          <option value="sale">I want to buy</option>
        </select>

        <select name="propertyType" value={form.propertyType} onChange={update}
          className="border p-3">
          <option value="house">House</option>
          <option value="apartment">Apartment</option>
          <option value="townhouse">Townhouse</option>
          <option value="villa">Villa</option>
        </select>

        <input name="city" value={form.city} onChange={update}
          placeholder="Preferred city" required className="border p-3" />
        <input name="area" value={form.area} onChange={update}
          placeholder="Preferred area" className="border p-3" />
        <input name="minBudget" type="number" min="0"
          value={form.minBudget} onChange={update}
          placeholder="Minimum budget (KES)" required className="border p-3" />
        <input name="maxBudget" type="number" min="1"
          value={form.maxBudget} onChange={update}
          placeholder="Maximum budget (KES)" required className="border p-3" />
        <input name="bedrooms" type="number" min="0"
          value={form.bedrooms} onChange={update}
          placeholder="Bedrooms" className="border p-3" />
      </div>

      <textarea name="requirements" value={form.requirements}
        onChange={update} placeholder="Other requirements..."
        rows="3" className="w-full border p-3" />

      <h3 className="font-semibold">Your contact information</h3>

      <input name="contactName" value={form.contactName} onChange={update}
        placeholder="Full name" required className="w-full border p-3" />
      <input name="contactPhone" type="tel" value={form.contactPhone}
        onChange={update} placeholder="Phone number" required
        className="w-full border p-3" />
      <input name="contactEmail" type="email" value={form.contactEmail}
        onChange={update} placeholder="Email address"
        className="w-full border p-3" />

      {message && <p role="status">{message}</p>}

      <button disabled={loading}
        className="bg-[#193B32] text-white px-6 py-3 disabled:opacity-50">
        {loading ? "Sending..." : "Submit request"}
      </button>
    </form>
  );
}