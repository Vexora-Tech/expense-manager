import { useContext } from "react";
import Navbar from "./components/Navbar";
import AddExpense from "./components/AddExpense";
import AllExpense from "./components/AllExpense";
import ListExpense from "./components/ListExpense";
import Icon from "./components/icons";
import { mainContext } from "./contexts/mainContextAPI";

function App() {
  const { allExpense } = useContext(mainContext);
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const count = allExpense?.length ?? 0;

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Soft ambient colour wash behind the dashboard */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
        <div className="absolute -top-32 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-indigo-300/25 blur-3xl" />
        <div className="absolute top-10 right-[8%] h-56 w-56 rounded-full bg-fuchsia-300/20 blur-3xl" />
        <div className="absolute top-24 left-[6%] h-48 w-48 rounded-full bg-emerald-200/30 blur-3xl" />
      </div>

      <Navbar />

      <main
        id="overview"
        className="relative mx-auto w-full max-w-[1240px] scroll-mt-20 px-5 pb-14 sm:px-8"
      >
        <section className="animate-rise flex flex-wrap items-end justify-between gap-4 pt-8 pb-6">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-indigo-600 uppercase">
              Personal finance
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-[42px] sm:leading-[1.05]">
              Your money, at a glance.
            </h1>
            <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-slate-500">
              Track what comes in, what goes out, and exactly where your
              balance stands — no account, no clutter.
            </p>
          </div>
          <div className="hidden flex-col items-end gap-2 sm:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-sm font-medium text-slate-600 shadow-card">
              <Icon name="calendar" className="h-4 w-4 text-indigo-500" />
              {today}
            </span>
            <span className="text-sm text-slate-500">
              {count} {count === 1 ? "transaction" : "transactions"} tracked
            </span>
          </div>
        </section>

        <AllExpense />

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="order-2 lg:order-1">
            <ListExpense />
          </div>
          <div className="order-1 lg:order-2">
            <AddExpense />
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-sm text-slate-400">
          <p>
            <span className="font-display font-bold text-slate-500">Expenser</span>{" "}
            — built with React, Context API &amp; Tailwind CSS.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Icon name="lock" className="h-3.5 w-3.5" />
            Your data never leaves this browser.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
