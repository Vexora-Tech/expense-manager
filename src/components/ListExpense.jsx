import { useContext, useEffect, useState } from "react";
import { mainContext } from "../contexts/mainContextAPI";
import { formatDate, formatINR } from "../utils/money";
import Swal from "sweetalert2";
import Icon from "./icons";

const filters = [
  { value: "all", label: "All" },
  { value: "income", label: "Income" },
  { value: "expense", label: "Expenses" },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/15";

function ListExpense() {
  const { allExpense, setAllExpense } = useContext(mainContext);
  const [filter, setFilter] = useState("all");
  const [showPopup, setShowPopup] = useState(false);
  const [editForm, setEditForm] = useState({});

  const entries = allExpense ?? [];
  const visible = entries
    .filter((exp) => filter === "all" || exp.purpose === filter)
    .slice()
    .sort(
      (a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0) ||
        (b.id ?? 0) - (a.id ?? 0),
    );

  const persist = (next) => {
    setAllExpense(next);
    localStorage.setItem("expense", JSON.stringify(next));
  };

  const toast = (title) =>
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title,
      showConfirmButton: false,
      timer: 2200,
      timerProgressBar: true,
    });

  const handleDelete = async (expense) => {
    const result = await Swal.fire({
      title: "Delete this transaction?",
      text: `"${expense.description}" (${formatINR(expense.price)}) will be removed.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#e11d48",
      cancelButtonText: "Keep it",
    });
    if (!result.isConfirmed) return;
    persist(entries.filter((exp) => exp.id !== expense.id));
    toast("Transaction deleted");
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    persist(entries.map((exp) => (exp.id === editForm.id ? editForm : exp)));
    setShowPopup(false);
    toast("Transaction updated");
  };

  useEffect(() => {
    if (!showPopup) return;
    const onKey = (e) => e.key === "Escape" && setShowPopup(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showPopup]);

  return (
    <>
      <section
        id="transactions"
        aria-labelledby="transactions-title"
        className="animate-rise scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card"
        style={{ animationDelay: "140ms" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-5 pb-3.5">
          <div>
            <h2
              id="transactions-title"
              className="font-display text-xl font-extrabold tracking-tight text-slate-950"
            >
              Transactions
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {entries.length === 0
                ? "Nothing tracked yet"
                : `Showing ${visible.length} of ${entries.length}, newest first`}
            </p>
          </div>
          <div
            className="flex gap-1 rounded-full bg-slate-100 p-1"
            role="group"
            aria-label="Filter transactions"
          >
            {filters.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={filter === value}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                  filter === value
                    ? "bg-slate-950 text-white shadow-card"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="divide-y divide-slate-100 border-t border-slate-100">
            {visible.map((expense) => {
              const isIncome = expense.purpose === "income";
              return (
                <li
                  key={expense.id}
                  className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50/80 sm:px-6"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${
                      isIncome
                        ? "bg-emerald-50 text-emerald-600 ring-emerald-100"
                        : "bg-rose-50 text-rose-600 ring-rose-100"
                    }`}
                  >
                    <Icon
                      name={isIncome ? "arrowUpRight" : "arrowDownRight"}
                      className="h-5 w-5"
                      strokeWidth={2.1}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">
                      {expense.description}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
                      <span className="capitalize">{expense.purpose}</span>
                      {formatDate(expense.created_at) && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">•</span>
                          <span>{formatDate(expense.created_at)}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <p
                    className={`shrink-0 font-display text-[17px] font-extrabold tabular-nums ${
                      isIncome ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {isIncome ? "+" : "−"}
                    {formatINR(expense.price)}
                  </p>

                  <div className="flex shrink-0 gap-0.5">
                    <button
                      type="button"
                      title="Edit transaction"
                      aria-label={`Edit ${expense.description}`}
                      onClick={() => {
                        setEditForm(expense);
                        setShowPopup(true);
                      }}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                    >
                      <Icon name="pencil" className="h-[18px] w-[18px]" />
                    </button>
                    <button
                      type="button"
                      title="Delete transaction"
                      aria-label={`Delete ${expense.description}`}
                      onClick={() => handleDelete(expense)}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <Icon name="trash" className="h-[18px] w-[18px]" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="border-t border-slate-100 px-6 py-14 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400">
              <Icon name="receipt" className="h-7 w-7" strokeWidth={1.7} />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
              {entries.length === 0
                ? "No transactions yet"
                : `No ${filter === "income" ? "income" : "expenses"} yet`}
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
              {entries.length === 0
                ? "Add your first income or expense using the form and it will show up here, with your balance updating instantly."
                : "Transactions of this type will appear here once you add one."}
            </p>
            {entries.length === 0 && (
              <a
                href="#add-transaction"
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                <Icon name="plus" className="h-4 w-4" strokeWidth={2.4} />
                Add your first transaction
              </a>
            )}
          </div>
        )}
      </section>

      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-transaction-title"
        >
          <button
            type="button"
            aria-label="Close edit dialog"
            onClick={() => setShowPopup(false)}
            className="absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-sm"
          />
          <div className="animate-rise relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id="edit-transaction-title"
                  className="font-display text-xl font-extrabold tracking-tight text-slate-950"
                >
                  Edit transaction
                </h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Update the details and save.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowPopup(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Icon name="x" className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="mt-5">
              <div
                className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1"
                role="group"
                aria-label="Transaction type"
              >
                {[
                  ["expense", "Expense", "arrowDownRight", "text-rose-600"],
                  ["income", "Income", "arrowUpRight", "text-emerald-600"],
                ].map(([value, label, icon, activeClass]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={editForm.purpose === value}
                    onClick={() => setEditForm({ ...editForm, purpose: value })}
                    className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      editForm.purpose === value
                        ? `bg-white shadow-card ${activeClass}`
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Icon name={icon} className="h-4 w-4" strokeWidth={2.2} />
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="edit-price"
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
                    id="edit-price"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={editForm.price ?? ""}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className={`${inputClass} pl-8 font-semibold tabular-nums`}
                    required
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="edit-description"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Description
                </label>
                <input
                  id="edit-description"
                  type="text"
                  value={editForm.description ?? ""}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className={inputClass}
                  maxLength={80}
                  required
                />
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 py-3 font-display font-bold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:scale-[0.99]"
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ListExpense;
