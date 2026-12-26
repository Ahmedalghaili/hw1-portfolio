import type { CSSProperties } from "react"
import { ArrowUpRight, Bike, Check, Globe, ShieldCheck } from "lucide-react"
import { asset } from "@/lib/asset"

type Link = { label: string; href: string; internal?: boolean }

const works: {
  tag: string
  title: string
  subtitle: string
  summary: string
  points: string[]
  tools: string[]
  links: Link[]
  icon: typeof Globe
  color: string
}[] = [
  {
    tag: "HW#1 · Individual",
    title: "Coursework website built with Generative AI",
    subtitle: "This website",
    summary:
      "I started from a portfolio template and used AI to check it against the HW#1 requirements, redesign it and correct the content, then published it on GitHub Pages.",
    points: [
      "Claude Code audited the site and found missing fields, dead buttons and a broken local image path",
      "Redesign with a motion system, sticky navigation and mobile fixes; I removed what the AI over-added",
      "Research section rebuilt from my publication DOIs; every fact checked by me",
      "ChatGPT helped me write and sharpen the prompts",
    ],
    tools: ["Claude Code", "ChatGPT", "Next.js", "GitHub Pages"],
    links: [
      { label: "AI interaction log (PDF)", href: "/coursework/hw1-ai-interaction-log.pdf", internal: true },
      { label: "Reflection (PDF)", href: "/coursework/hw1-reflection.pdf", internal: true },
      { label: "Source code", href: "https://github.com/Ahmedalghaili/hw1-portfolio" },
    ],
    icon: Globe,
    color: "bg-[#FFC224]",
  },
  {
    tag: "Final project · Team 05",
    title: "ScamShield-GenAI",
    subtitle: "My part: LLM fine-tuning and risk scoring",
    summary:
      "A bilingual AI copilot that spots scams in messages and phone calls for international students in Taiwan. My individual work:",
    points: [
      "Fine-tuned Qwen2.5-7B with QLoRA over three versions; accuracy on real Taiwan messages rose from 93.7% to 97.0%",
      "Data pipeline: transcribed 13,388 calls (216 h) and built the 7,847-example training mix",
      "Backend for SMS, audio and live calls, plus the \"why it was flagged\" evidence view",
      "Evaluated on 7 unseen test sets and ran the RAG ablation; hosted the demo at no cost",
    ],
    tools: ["Qwen2.5-7B", "QLoRA", "Whisper", "FastAPI"],
    links: [
      { label: "Project, poster and demo", href: "#scamshield" },
      { label: "Live demo", href: "https://goodfellow.tail4cee4f.ts.net/" },
      { label: "Poster", href: "/images/scamshield-poster.jpg", internal: true },
    ],
    icon: ShieldCheck,
    color: "bg-[#1FB57E]",
  },
]

export function CourseworkSection() {
  return (
    <section id="coursework" className="bg-[#F6F4EE] border-t-4 border-black py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div data-reveal className="text-center mb-12 md:mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-[#E8384F] mb-3">
              Generative AI · Fall 2026 · Chang Gung University
            </p>
            <h2 className="text-4xl md:text-[52px] md:leading-[60px] font-bold mb-4 tracking-tight">
              This semester's <span className="bg-[#0B1220] text-white px-3 inline-block">coursework</span>
            </h2>
            <p className="text-[#393939] text-base md:text-lg font-medium leading-relaxed md:leading-[30px] max-w-2xl mx-auto">
              My homework, an in-class AI activity and my part of the final project, with the logs, prompts and links behind each.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {works.map((w, index) => {
              const Icon = w.icon
              return (
                <article
                  key={w.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                  className="lift bg-white border-[3px] border-black rounded-[24px] overflow-hidden flex flex-col shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                  <div className={`${w.color} border-b-[3px] border-black px-6 md:px-8 py-5 flex items-center justify-between gap-4`}>
                    <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                      <Icon className="w-6 h-6 text-black" />
                    </div>
                    <span className="bg-white border-2 border-black text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                      {w.tag}
                    </span>
                  </div>

                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">{w.subtitle}</p>
                    <h3 className="text-xl md:text-2xl font-bold text-[#0B0B0B] mb-3 leading-snug text-balance">{w.title}</h3>
                    <p className="text-[15px] text-[#393939] leading-relaxed mb-4">{w.summary}</p>

                    <ul className="space-y-2.5 mb-6">
                      {w.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-[15px] text-[#0B0B0B] leading-relaxed">
                          <span className="mt-1 w-5 h-5 flex-shrink-0 bg-black rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {w.tools.map((t) => (
                        <span key={t} className="bg-[#F6F4EE] border-2 border-black rounded-lg px-2.5 py-0.5 text-xs font-bold">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap gap-3">
                      {w.links.map((l, i) => {
                        const href = l.internal ? asset(l.href) : l.href
                        const external = !l.href.startsWith("#")
                        return (
                          <a
                            key={l.label}
                            href={href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className={`press inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold border-2 border-black ${
                              i === 0 ? "bg-black text-white hover:bg-black/85" : "bg-white text-black hover:bg-[#FFC224]"
                            }`}
                          >
                            {l.label}
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <article
            data-reveal
            className="mt-6 md:mt-8 bg-white border-[3px] border-black rounded-[24px] overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
          >
            <div className="bg-[#2F81F7] border-b-[3px] border-black px-6 md:px-8 py-5 flex items-center justify-between gap-4">
              <div className="w-12 h-12 bg-white border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <Bike className="w-6 h-6 text-black" />
              </div>
              <span className="bg-white border-2 border-black text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                Breakout activity · In class
              </span>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Planning with image generation</p>
              <h3 className="text-xl md:text-2xl font-bold text-[#0B0B0B] mb-3 leading-snug">
                Around-the-Island Bike Tour in Taiwan
              </h3>
              <p className="text-[15px] text-[#393939] leading-relaxed mb-6 max-w-3xl">
                We planned a 6-day, 10-person bike tour (USD 530 per person) and used ChatGPT to turn the plan into one
                infographic. The second prompt made it safer and more useful: daily weather, the best photo spot for each
                day, safe-riding tips and the most beautiful roadside sections.
              </p>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {[
                  {
                    step: "Prompt 1",
                    prompt: "Create an image for this: our plan with constraints, 6-day route, budget and pre-trip booklet.",
                    img: "/coursework/bike-tour-v1.jpg",
                    alt: "First infographic: route map, 6-day plan, budget, packing list, safety rules and culture tips",
                  },
                  {
                    step: "Prompt 2",
                    prompt:
                      "Add weather conditions for every day, the best spot for taking photos, and, most importantly, a safe trip with a beautiful roadside ride.",
                    img: "/coursework/bike-tour-v2.jpg",
                    alt: "Second infographic: adds expected weather and a best photo spot per day, safe and scenic ride tips, and roadside highlights",
                  },
                ].map((v) => (
                  <figure key={v.step} className="flex flex-col">
                    <a
                      href={asset(v.img)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lift block border-[3px] border-black rounded-2xl overflow-hidden"
                      aria-label={`Open ${v.step} image full size`}
                    >
                      <img src={asset(v.img)} alt={v.alt} className="w-full h-auto block" loading="lazy" />
                    </a>
                    <figcaption className="mt-3 text-[15px] text-[#0B0B0B] leading-relaxed">
                      <span className="inline-block bg-black text-white text-xs font-bold px-2.5 py-1 rounded-md mr-2">
                        {v.step}
                      </span>
                      <span className="italic text-[#393939]">&ldquo;{v.prompt}&rdquo;</span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                <a
                  href="https://chatgpt.com/share/6af72034-1d9c-83eb-a5fb-89a6c1922c5a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold border-2 border-black bg-black text-white hover:bg-black/85"
                >
                  ChatGPT conversation
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                {["ChatGPT", "Image generation", "Prompt iteration"].map((t) => (
                  <span key={t} className="self-center bg-[#F6F4EE] border-2 border-black rounded-lg px-2.5 py-0.5 text-xs font-bold">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
