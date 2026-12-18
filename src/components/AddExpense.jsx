import { useContext, useState } from "react";
import { mainContext } from "../contexts/mainContextAPI";
import Swal from "sweetalert2";
import Icon from "./icons";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/15";

function AddExpense() {
  const { allExpense, setAllExpense } = useContext(mainContext);
  const [purpose, setPurpose] = useState("expense");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const amount = Number(price);
    if (!description.trim() || !(amount > 0)) {
      setError("Add an amount above ₹0 and a short description.");
      return;
    }
    setError("");

    const entry = {
      price: String(amount),
      purpose,
      description: description.trim(),
      created_at: new Date().toISOString(),
      id: Date.now(),
    };
    const next = [...(allExpense ?? []), entry];
    setAllExpense(next);
    localStorage.setItem("expense", JSON.stringify(next));

    Swal.fire({
      title: purpose === "income" ? "Income added!" : "Expense added!",
      text:
        purpose === "income"
          ? "Your income was recorded successfully."
          : "Your expense was recorded successfully.",
      icon: "success",
      confirmButtonText: "Done",
      confirmButtonColor: "#4f46e5",
    });

    setPrice("");
    setDescription("");
  };

  const typeButton = (value, label, icon, activeClass) => (
    <button
      type="button"
      onClick={() => setPurpose(value)}
      aria-pressed={purpose === value}
      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        purpose === value
          ? `bg-white shadow-card ${activeClass}`
          : "text-slate-500 hover:text-slate-800"
      }`}
    >
      <Icon name={icon} className="h-4 w-4" strokeWidth={2.2} />
      {label}
    </button>
  );

  return (
    <section
      id="add-transaction"
      aria-labelledby="add-transaction-title"
      className="animate-rise scroll-mt-24 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card lg:sticky lg:top-24"
      style={{ animationDelay: "220ms" }}
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
          <Icon name="plus" className="h-5.5 w-5.5" strokeWidth={2.1} />
        </span>
        <div>
          <h2
            id="add-transaction-title"
            className="font-display text-xl font-extrabold tracking-tight text-slate-950"
          >
            Add transaction
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Record money in or money out.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5" noValidate>
        <div
          className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1"
          role="group"
          aria-label="Transaction type"
        >
          {typeButton("expense", "Expense", "arrowDownRight", "text-rose-600")}
          {typeButton("income", "Income", "arrowUpRight", "text-emerald-600")}
        </div>

        <div className="mt-5">
          <label
            htmlFor="price"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Amount
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 font-semibold text-slate-400"
            >
              ₹
            </span>
            <input
              id="price"
              name="price"
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={`${inputClass} pl-8 font-semibold tabular-nums`}
              placeholder="0"
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Description
          </label>
          <input
            id="description"
            name="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={inputClass}
            placeholder={
              purpose === "income"
                ? "e.g. Monthly salary"
                : "e.g. Groceries, rent, travel"
            }
            maxLength={80}
          />
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-rose-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 py-3 font-display text-[15px] font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:shadow-xl hover:shadow-indigo-600/30 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:scale-[0.99]"
        >
          <Icon name="plus" className="h-4.5 w-4.5" strokeWidth={2.4} />
          Add {purpose}
        </button>

        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
          <Icon name="lock" className="h-3.5 w-3.5" />
          Saved locally in your browser — no account needed.
        </p>
      </form>
    </section>
  );
}

export default AddExpense;
