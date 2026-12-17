import { useState } from "react";
import { addProperty } from "../services/api";

export default function PropertyForm({ listingType, onClose }) {
  const [form, setForm] = useState({
    title: "",
    propertyType: "house",
    description: "",
    city: "",
    area: "",
    price: "",
    bedrooms: "2",
    bathrooms: "1",
    image: "",
    ownerName: "",
    ownerPhone: "",
    ownerEmail: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await addProperty({
        id: crypto.randomUUID(),
        title: form.title.trim(),
        listingType,
        propertyType: form.propertyType,
        description: form.description.trim(),
        location: {
          city: form.city.trim(),
          area: form.area.trim(),
          country: "Kenya"
        },
        price: Number(form.price),
        currency: "KES",
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        images: form.image.trim() ? [form.image.trim()] : [],
        contact: {
          name: form.ownerName.trim(),
          phone: form.ownerPhone.trim(),
          email: form.ownerEmail.trim()
        },
        features: [],
        status: "pending",
        availability: "available",
        createdAt: new Date().toISOString()
      });

      setMessage("Property submitted successfully. It is awaiting approval.");
      setForm({
        title: "",
        propertyType: "house",
        description: "",
        city: "",
        area: "",
        price: "",
        bedrooms: "2",
        bathrooms: "1",
        image: "",
        ownerName: "",
        ownerPhone: "",
        ownerEmail: ""
      });
    } catch (error) {
      setMessage("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Submit a property for {listingType}
        </h2>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close form">
            ×
          </button>
        )}
      </div>

      <input name="title" value={form.title} onChange={update}
        placeholder="Property title" required className="w-full border p-3" />

      <select name="propertyType" value={form.propertyType} onChange={update}
        className="w-full border p-3">
        <option value="house">House</option>
        <option value="apartment">Apartment</option>
        <option value="townhouse">Townhouse</option>
        <option value="villa">Villa</option>
      </select>

      <textarea name="description" value={form.description} onChange={update}
        placeholder="Describe the property" required rows="4"
        className="w-full border p-3" />

      <div className="grid sm:grid-cols-2 gap-4">
        <input name="city" value={form.city} onChange={update}
          placeholder="City" required className="border p-3 w-full" />
        <input name="area" value={form.area} onChange={update}
          placeholder="Area or neighbourhood" required className="border p-3 w-full" />
        <input name="price" type="number" min="1" value={form.price}
          onChange={update} placeholder="Price in KES" required
          className="border p-3 w-full" />
        <input name="bedrooms" type="number" min="0" value={form.bedrooms}
          onChange={update} placeholder="Bedrooms" required
          className="border p-3 w-full" />
        <input name="bathrooms" type="number" min="0" value={form.bathrooms}
          onChange={update} placeholder="Bathrooms" required
          className="border p-3 w-full" />
        <input name="image" type="url" value={form.image} onChange={update}
          placeholder="Main image URL (optional)"
          className="border p-3 w-full" />
      </div>

      <h3 className="font-semibold pt-3">Your contact information</h3>

      <input name="ownerName" value={form.ownerName} onChange={update}
        placeholder="Full name" required className="w-full border p-3" />
      <input name="ownerPhone" type="tel" value={form.ownerPhone}
        onChange={update} placeholder="Phone number" required
        className="w-full border p-3" />
      <input name="ownerEmail" type="email" value={form.ownerEmail}
        onChange={update} placeholder="Email address"
        className="w-full border p-3" />

      {message && <p role="status" className="text-sm text-[#193B32]">{message}</p>}

      <button disabled={loading} className="bg-[#193B32] text-white px-6 py-3 disabled:opacity-50">
        {loading ? "Submitting..." : "Submit property"}
      </button>
    </form>
  );
}