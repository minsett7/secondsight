import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "./store";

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
      <h1 className="page-title" style={{ fontSize: 28 }}>
        Sell an item
      </h1>
      <p className="meta mt-1 mb-5">
        Listed as the current user. Switch identity in the header to sell as someone else.
      </p>
      <form onSubmit={(e) => void onSubmit(e)} className="card space-y-4 p-4 sm:p-5">
        <label className="block">
          <span className="field-label">Title</span>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="field"
          />
        </label>
        <label className="block">
          <span className="field-label">Title (Burmese, optional)</span>
          <input
            value={titleMy}
            onChange={(e) => setTitleMy(e.target.value)}
            className="field my-text"
          />
        </label>
        <label className="block">
          <span className="field-label">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="field"
          >
            <option value="phone">Phone</option>
            <option value="bike">Bike</option>
            <option value="appliance">Appliance</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block">
          <span className="field-label">Price (Kyat)</span>
          <input
            type="number"
            min={0}
            value={priceKyat}
            onChange={(e) => setPriceKyat(e.target.value)}
            className="field"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="field-label">City</span>
            <input value={city} onChange={(e) => setCity(e.target.value)} className="field" />
          </label>
          <label className="block">
            <span className="field-label">Condition</span>
            <input
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="field"
            />
          </label>
        </div>
        <label className="block">
          <span className="field-label">Description</span>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="field"
          />
        </label>
        <button type="submit" className="btn btn-primary btn-block">
          Publish listing
        </button>
      </form>
    </div>
  );
}
