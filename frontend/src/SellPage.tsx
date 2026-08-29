import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "./store";

const fieldClass =
  "w-full rounded-xl border border-[var(--line)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--teal)]";

export function SellPage() {
  const { listItem } = useStore();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [titleMy, setTitleMy] = useState("");
  const [category, setCategory] = useState("phone");
  const [priceKyat, setPriceKyat] = useState("300000");
  const [city, setCity] = useState("Yangon");
  const [condition, setCondition] = useState("Good");
  const [description, setDescription] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    await listItem({
      title: title.trim(),
      titleMy: titleMy.trim() || title.trim(),
      category,
      priceKyat: Number(priceKyat) || 0,
      city: city.trim() || "Yangon",
      condition: condition.trim() || "Used",
      description: description.trim(),
    });
    navigate("/");
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl" style={{ fontFamily: "var(--font-display)" }}>
        List an item
      </h1>
      <p className="mt-1 mb-6 text-sm text-[var(--ink-soft)]">
        Posted as the current user. Switch in the header to sell as Ko Min.
      </p>
      <form
        onSubmit={(e) => void onSubmit(e)}
        className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"
      >
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Title</span>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Title (Burmese, optional)</span>
          <input value={titleMy} onChange={(e) => setTitleMy(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={fieldClass}>
            <option value="phone">Phone</option>
            <option value="bike">Bike</option>
            <option value="appliance">Appliance</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Price (Kyat)</span>
          <input type="number" min={0} value={priceKyat} onChange={(e) => setPriceKyat(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">City</span>
          <input value={city} onChange={(e) => setCity(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Condition</span>
          <input value={condition} onChange={(e) => setCondition(e.target.value)} className={fieldClass} />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-[var(--ink-soft)]">Description</span>
          <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={fieldClass} />
        </label>
        <button type="submit" className="w-full rounded-full bg-[var(--teal)] py-2.5 text-sm text-[#f4efe6]">
          Publish listing
        </button>
      </form>
    </div>
  );
}
