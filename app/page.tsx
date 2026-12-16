
"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Diamond,
  ShieldCheck,
  Sparkles,
  Layers3,
  BarChart3,
} from "lucide-react";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral AI",
  "DeepSeek",
  "Groq",
];

const steps = [
  {
    number: "01",
    icon: Layers3,
    title: "Describe your stack.",
    description:
      "Tell us how you use AI, in your own words or through a detailed workload form.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Find the inefficiencies.",
    description:
      "Explore smarter models, prompt caching, batch pricing and intelligent routing.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Make smarter decisions.",
    description:
      "Receive a transparent cost breakdown with actionable recommendations.",
  },
];

const faqs = [
  {
    question: "How accurate is the analysis?",
    answer:
      "The planned analysis uses documented provider pricing, workload inputs and explicit assumptions. Actual savings may vary.",
  },
  {
    question: "Will cheaper models affect quality?",
    answer:
      "Recommendations will respect your task-specific quality requirements and explain the trade-offs.",
  },
  {
    question: "Is my information private?",
    answer:
      "Public reports are designed to exclude personal contact details. Never enter API keys or confidential prompts.",
  },
  {
    question: "Do I need an API key?",
    answer:
      "No personal API key will be required for the core analysis.",
  },
  {
    question: "Is TokenWise free?",
    answer:
      "The core cost optimization report is designed to be free, with no account required.",
  },
];

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Home() {
  const [spend, setSpend] = useState(2500);

  return (
    <main>
      {/* Navigation */}
      <header className="border-b border-[#d6dbce]">
        <nav className="container-wide flex h-20 items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 text-2xl font-semibold tracking-tight"
            aria-label="TokenWise home"
          >
            <Diamond size={25} fill="#203f32" />
            <span style={{ fontFamily: "var(--font-fraunces)" }}>
              TokenWise.
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#process">How it works</a>
            <a href="#calculator">Savings calculator</a>
            <a href="#faq">FAQ</a>
          </div>

          <a href="#calculator" className="primary-button">
            Explore savings
            <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="container-wide grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="hero-copy">
          <div className="eyebrow mb-7 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#688254]" />
            Financial intelligence for AI teams
          </div>

          <h1 className="text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.06em]">
            Make every
            <br />
            token{" "}
            <em className="font-normal text-[#688254]">
              count.
            </em>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#59675d]">
            Your AI bill deserves a second opinion.
            Find smarter models, uncover hidden savings,
            and make confident decisions about your LLM spending.
          </p>

          <a href="#calculator" className="primary-button mt-8">
            Discover your savings
            <ArrowUpRight size={18} />
          </a>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#59675d]">
            <ShieldCheck size={16} />
            Free analysis · No account required
          </div>
        </div>

        {/* Sample Report */}
        <div className="report-card">
          <div className="flex items-center justify-between border-b border-white/20 pb-5">
            <span className="eyebrow text-[#d9e8b8]">
              The TokenWise report
            </span>
            <span className="text-xs text-[#d9e8b8]">
              / 001
            </span>
          </div>

          <p className="mt-8 text-sm text-white/75">
            Potential annual savings
          </p>

          <div
            className="mt-2 text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight text-[#d9e8b8]"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            $17,280
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-[#d9e8b8]">
            <ArrowDownRight size={19} />
            60% reduction in monthly spend
          </div>

          <div className="mt-10 space-y-6">
            <div>
              <div className="mb-3 flex justify-between text-sm">
                <span>Current monthly spend</span>
                <strong>$2,400</strong>
              </div>
              <div className="rounded bg-white/10">
                <div className="chart-bar w-full bg-[#91a799]" />
              </div>
            </div>

            <div>
              <div className="mb-3 flex justify-between text-sm">
                <span>Optimized monthly spend</span>
                <strong>$960</strong>
              </div>
              <div className="rounded bg-white/10">
                <div className="chart-bar w-[40%] bg-[#d9e8b8]" />
              </div>
            </div>
          </div>

          <p className="mt-9 border-t border-white/20 pt-5 text-[10px] uppercase tracking-widest text-white/70">
            Illustrative report · Not live pricing
          </p>
        </div>
      </section>

      {/* Providers */}
      <section className="border-y border-[#d6dbce] py-9">
        <div className="container-wide">
          <p className="eyebrow text-center text-[#59675d]">
            One analysis. Across your AI stack.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-x-10 gap-y-5 lg:justify-between">
            {providers.map((provider) => (
              <span
                key={provider}
                className="text-lg font-semibold tracking-tight text-[#59675d]"
              >
                {provider}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="process" className="container-wide py-24">
        <p className="eyebrow text-[#688254]">
          01 / The process
        </p>

        <h2 className="mt-5 text-5xl leading-tight tracking-tight md:text-6xl">
          Less complexity.
          <br />
          More clarity.
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="border-t border-[#9daa97] pt-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl text-[#688254]">
                  {step.number}.
                </span>
                <step.icon size={27} strokeWidth={1.4} />
              </div>

              <h3 className="mt-8 text-2xl">
                {step.title}
              </h3>

              <p className="mt-4 leading-relaxed text-[#59675d]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Savings Calculator */}
      <section id="calculator" className="bg-[#e3e9d6] py-20">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#59675d]">
              02 / The opportunity
            </p>

            <h2 className="mt-5 text-5xl leading-tight tracking-tight md:text-6xl">
              Small changes.
              <br />
              Meaningful returns.
            </h2>

            <p className="mt-6 max-w-md leading-relaxed text-[#59675d]">
              Explore how a hypothetical reduction in AI
              costs could impact your annual budget.
            </p>

            <p className="mt-5 text-xs text-[#59675d]">
              Illustrative calculator · Assumes 40% savings
            </p>
          </div>

          <div className="rounded-xl border border-[#cbd5bd] bg-[#f7f5ed] p-8">
            <label htmlFor="monthly-spend" className="eyebrow">
              Monthly AI spend
            </label>

            <div className="my-5 text-5xl font-semibold tracking-tight">
              {currency(spend)}
            </div>

            <input
              id="monthly-spend"
              type="range"
              min={100}
              max={10000}
              step={100}
              value={spend}
              onChange={(e) => setSpend(Number(e.target.value))}
            />

            <div className="mt-2 flex justify-between text-xs text-[#59675d]">
              <span>$100</span>
              <span>$10,000</span>
            </div>

            <div className="mt-8 border-t border-[#d6dbce] pt-7">
              <p className="eyebrow">
                Potential annual savings
              </p>
              <div
                aria-live="polite"
                className="mt-4 text-5xl tracking-tight text-[#50733d]"
                style={{ fontFamily: "var(--font-fraunces)" }}
              >
                {currency(spend * 0.4 * 12)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-wide py-24">
        <p className="eyebrow text-[#688254]">
          03 / Transparency first
        </p>

        <h2 className="mb-12 mt-5 text-5xl tracking-tight">
          Good questions.
          <br />
          Clear answers.
        </h2>

        <div className="max-w-3xl">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="border-b border-[#d6dbce] py-6"
            >
              <summary className="font-medium">
                {faq.question}
              </summary>
              <p className="mt-4 leading-relaxed text-[#59675d]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#203f32] px-6 py-20 text-center text-[#f7f5ed]">
        <p className="eyebrow text-[#d9e8b8]">
          A smarter way forward
        </p>

        <h2 className="mt-6 text-5xl leading-tight tracking-tight md:text-6xl">
          Better AI economics
          <br />
          start here.
        </h2>

        <a
          href="#calculator"
          className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#d9e8b8] px-7 py-4 font-semibold text-[#203f32]"
        >
          Explore your savings
          <ArrowUpRight size={18} />
        </a>
      </section>

      {/* Footer */}
      <footer className="container-wide flex flex-wrap items-center justify-between gap-5 py-8">
        <div className="flex items-center gap-2 font-semibold">
          <Diamond size={18} />
          TokenWise.
        </div>
        <p className="text-xs text-[#59675d]">
          Built for Meterline · 2026
        </p>
      </footer>
    </main>
  );
}
