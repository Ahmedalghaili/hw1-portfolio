import { ArrowUpRight, ShieldCheck } from "lucide-react"
import { asset } from "@/lib/asset"

const DEMO = "https://goodfellow.tail4cee4f.ts.net/"
const CODE = "https://github.com/Ahmedalghaili/ScamShield-GenAI-team/tree/backend-v3"

const stats = [
  { value: "99.3%", label: "Precision" },
  { value: "95.3%", label: "Recall" },
  { value: "97.3%", label: "F1 score" },
]

const team = [
  { name: "Shayan Kordi", role: "Dataset design, RAG sources & UX" },
  { name: "Vedant Vilas Bijwe", role: "RAG retrieval & bilingual replies" },
  { name: "Ahmed Alghaili", role: "LLM fine-tuning & risk scoring" },
]

export function ScamShieldSection() {
  return (
    <section id="scamshield" className="bg-[#0B1220] border-t-4 border-black py-16 md:py-24 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div data-reveal className="text-center mb-12 md:mb-16">
            <p className="text-sm font-bold uppercase tracking-widest text-[#1FB57E] mb-3">
              Generative AI · Fall 2026 · Team 05 final project
            </p>
            <h2 className="text-4xl md:text-[52px] md:leading-[60px] font-bold mb-4 tracking-tight">
              <span className="text-[#E8384F]">Scam</span>Shield<span className="text-[#1A9FD6]">-GenAI</span>
            </h2>
            <p className="text-[#C9D3E0] text-base md:text-lg font-medium leading-relaxed md:leading-[30px] max-w-2xl mx-auto">
              A bilingual AI copilot for international students facing scams in Taiwan. Paste a message, upload a call or
              let it listen live: it gives a risk score, the sentences that gave the scam away, the rule it breaks, and two
              safe replies in English or Traditional Chinese.
            </p>
          </div>

          <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-10 items-start">
            <a
              data-reveal
              href={asset("/images/scamshield-poster.jpg")}
              target="_blank"
              rel="noopener noreferrer"
              className="lift block bg-white border-[3px] border-black rounded-[24px] overflow-hidden shadow-[6px_6px_0px_0px_rgba(232,56,79,1)]"
              aria-label="Open the full-size ScamShield-GenAI poster"
            >
              <img
                src={asset("/images/scamshield-poster.jpg")}
                alt="Team 05 poster: ScamShield-GenAI, What if the officer is the scammer?"
                className="w-full h-auto block"
                loading="lazy"
              />
            </a>

            <div data-reveal className="flex flex-col gap-6">
              <div className="bg-white text-black border-[3px] border-black rounded-[24px] p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(26,159,214,1)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#1FB57E] border-2 border-black rounded-xl flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    <ShieldCheck className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold">Live demo</h3>
                </div>
                <p className="text-[15px] text-[#393939] leading-relaxed mb-5">
                  Try it on your own phone or laptop: SMS / LINE text, audio clip, or a live call through the microphone.
                  It runs on our own GPU (Qwen2.5-7B + LoRA v3 and Whisper), so it is online while our server is on.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={DEMO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold border-2 border-black bg-black text-white hover:bg-black/85"
                  >
                    Open the live demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={asset("/images/scamshield-poster.jpg")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold border-2 border-black bg-white text-black hover:bg-[#FFC224]"
                  >
                    Full-size poster
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={CODE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-bold border-2 border-black bg-white text-black hover:bg-[#FFC224]"
                  >
                    Source code
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
                <p className="text-xs text-gray-500 mt-4 break-all">{DEMO}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 md:gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="bg-[#16213A] border-2 border-[#2A3A5C] rounded-2xl p-4 text-center">
                    <p className="text-2xl md:text-3xl font-bold text-[#E8384F]">{s.value}</p>
                    <p className="text-xs md:text-sm text-[#C9D3E0] font-semibold mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#8FA0B8] -mt-2">On 1,821 test cases the model never saw in training.</p>

              <div className="bg-[#16213A] border-2 border-[#2A3A5C] rounded-2xl p-5 md:p-6">
                <p className="text-sm font-bold uppercase tracking-widest text-[#1FB57E] mb-3">Team 05 · Chang Gung University</p>
                <ul className="space-y-2">
                  {team.map((m) => (
                    <li key={m.name} className="flex flex-wrap gap-x-2 text-[15px]">
                      <span className={m.name === "Ahmed Alghaili" ? "font-bold text-white" : "font-semibold text-white"}>
                        {m.name}
                      </span>
                      <span className="text-[#C9D3E0]">· {m.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
