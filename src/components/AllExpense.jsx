import { useContext } from "react";
import { mainContext } from "../contexts/mainContextAPI";
import { formatINR } from "../utils/money";
import Icon from "./icons";

function AllExpense() {
  const { allExpense } = useContext(mainContext);
  const entries = allExpense ?? [];

  const totalFor = (purpose) =>
    entries
      .filter((cur) => cur.purpose === purpose)
      .reduce((sum, cur) => sum + (Number(cur.price) || 0), 0);
  const countFor = (purpose) =>
    entries.filter((cur) => cur.purpose === purpose).length;

  const totalIncome = totalFor("income");
  const totalExpense = totalFor("expense");
  const totalBalance = totalIncome - totalExpense;
  const totalFlow = totalIncome + totalExpense;

  // Real proportions derived from the totals above — nothing invented.
  const spentShare =
    totalIncome > 0 ? Math.min(totalExpense / totalIncome, 1) : 0;
  const spentPct = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : null;
  const incomeShare = totalFlow > 0 ? (totalIncome / totalFlow) * 100 : 0;
  const expenseShare = totalFlow > 0 ? (totalExpense / totalFlow) * 100 : 0;

  // Donut geometry: emerald ring = income, rose arc = share already spent.
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  const balanceNote =
    totalBalance > 0
      ? "You're in the green — income is ahead of spending."
      : totalBalance < 0
        ? "Spending is ahead of income right now."
        : entries.length === 0
          ? "Add your first transaction to see your balance move."
          : "Income and spending are exactly even.";

  const statCards = [
    {
      key: "income",
      label: "Total income",
      amount: totalIncome,
      count: countFor("income"),
      share: incomeShare,
      icon: "arrowUpRight",
      chip: "bg-emerald-50 text-emerald-600 ring-emerald-100",
      amountClass: "text-slate-950",
      bar: "bg-emerald-500",
      delay: "90ms",
    },
    {
      key: "expense",
      label: "Total expenses",
      amount: totalExpense,
      count: countFor("expense"),
      share: expenseShare,
      icon: "arrowDownRight",
      chip: "bg-rose-50 text-rose-600 ring-rose-100",
      amountClass: "text-slate-950",
      bar: "bg-rose-500",
      delay: "180ms",
    },
  ];

  return (
    <section
      aria-label="Balance summary"
      className="grid gap-5 md:grid-cols-2 xl:grid-cols-12"
    >
      {/* Balance hero */}
      <article
        className="animate-rise relative overflow-hidden rounded-3xl bg-slate-950 text-white shadow-lift md:col-span-2 xl:col-span-6"
        style={{ animationDelay: "0ms" }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -right-10 h-64 w-64 rounded-full bg-indigo-600/40 blur-3xl" />
          <div className="absolute -bottom-28 left-16 h-56 w-56 rounded-full bg-fuchsia-600/25 blur-3xl" />
          <div className="absolute inset-0 bg-linear-to-br from-white/8 via-transparent to-transparent" />
        </div>

        <div className="relative flex items-center justify-between gap-6 p-6 sm:p-7">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-indigo-200 uppercase">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                <Icon name="scale" className="h-4 w-4" />
              </span>
              Total balance
            </p>
            <p
              className={`mt-3.5 font-display text-[40px] leading-none font-extrabold tracking-tight tabular-nums sm:text-5xl ${
                totalBalance < 0 ? "text-rose-300" : "text-white"
              }`}
            >
              {formatINR(totalBalance)}
            </p>
            <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-slate-300">
              {balanceNote}
            </p>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <dt className="text-slate-400">In</dt>
                <dd className="font-semibold tabular-nums">{formatINR(totalIncome)}</dd>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-rose-400" aria-hidden="true" />
                <dt className="text-slate-400">Out</dt>
                <dd className="font-semibold tabular-nums">{formatINR(totalExpense)}</dd>
              </div>
            </dl>
          </div>

          {/* Income-vs-spent donut, computed from the real totals */}
          <figure className="relative hidden shrink-0 sm:block" aria-hidden="true">
            <svg width="124" height="124" viewBox="0 0 132 132" className="-rotate-90">
              <circle
                cx="66" cy="66" r={radius} fill="none"
                stroke="rgb(255 255 255 / 0.12)" strokeWidth="11"
              />
              <circle
                cx="66" cy="66" r={radius} fill="none"
                stroke="#34d399" strokeWidth="11" strokeLinecap="round"
                strokeDasharray={`${circumference * (1 - spentShare)} ${circumference}`}
                strokeDashoffset={-circumference * spentShare}
                className="transition-all duration-700 ease-out"
              />
              <circle
                cx="66" cy="66" r={radius} fill="none"
                stroke="#fb7185" strokeWidth="11" strokeLinecap="round"
                strokeDasharray={`${circumference * spentShare} ${circumference}`}
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display text-2xl font-extrabold tabular-nums">
                {spentPct === null ? "—" : `${spentPct}%`}
              </span>
              <span className="mt-0.5 max-w-[76px] text-[11px] leading-tight font-medium text-slate-400">
                of income spent
              </span>
            </figcaption>
          </figure>
        </div>
      </article>

      {/* Income / expense cards */}
      {statCards.map((card) => (
        <article
          key={card.key}
          className="animate-rise flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-lift xl:col-span-3"
          style={{ animationDelay: card.delay }}
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">
              {card.label}
            </p>
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-2xl ring-1 ${card.chip}`}
            >
              <Icon name={card.icon} className="h-5 w-5" strokeWidth={2.1} />
            </span>
          </div>
          <p
            className={`mt-3 font-display text-[32px] leading-none font-extrabold tracking-tight tabular-nums ${card.amountClass}`}
          >
            {formatINR(card.amount)}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            {card.count > 0
              ? <>Avg <span className="font-semibold text-slate-700 tabular-nums">{formatINR(Math.round(card.amount / card.count))}</span> per transaction</>
              : "Nothing recorded yet"}
          </p>
          <div className="mt-auto pt-5">
            <div
              className="h-1.5 overflow-hidden rounded-full bg-slate-100"
              role="img"
              aria-label={`${Math.round(card.share)}% of all money tracked`}
            >
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${card.bar}`}
                style={{ width: `${card.share}%` }}
              />
            </div>
            <p className="mt-2.5 text-sm text-slate-500">
              {card.count} {card.count === 1 ? "transaction" : "transactions"}
              {totalFlow > 0 && (
                <span className="text-slate-400">
                  {" "}· {Math.round(card.share)}% share
                </span>
              )}
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default AllExpense;
