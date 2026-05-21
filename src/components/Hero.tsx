import { ShieldCheck, CalendarCheck, PhoneCall, HeartPulse } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1698795635846-cd9049746761?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzkzNjQ2NDl8&ixlib=rb-4.1.0&q=80&w=1080";

const STATS: { value: string; label: string }[] = [
  { value: "15 min", label: "ER triage" },
  { value: "24/7", label: "ICU support" },
  { value: "Same day", label: "Specialist clinics" },
];

export default function Hero() {
  return (
    <section className="bg-[var(--color-white)] w-full h-[680px] flex items-center gap-[56px] px-[72px] py-[80px]">
      <div className="w-[606px] flex flex-col gap-[30px]">
        <div className="flex items-center gap-2 self-start bg-[var(--color-light-gray)] border border-[var(--color-border)] rounded-lg px-3 py-2">
          <ShieldCheck className="w-4 h-4 text-[var(--color-teal)]" strokeWidth={2} />
          <span className="text-[14px] font-semibold text-[var(--color-navy)]">
            Ikeja, Lagos · Consultant-led hospital care
          </span>
        </div>

        <div className="flex flex-col gap-[18px] w-full">
          <h1 className="text-[58px] font-bold text-[var(--color-navy)] leading-[1.05]">
            Premium emergency and specialist care in Ikeja
          </h1>
          <p className="text-[20px] font-normal text-[var(--color-muted)] leading-[1.45]">
            Fast access to experienced Nigerian doctors, modern diagnostics, and calm
            private hospital care when every minute matters.
          </p>
        </div>

        <div className="flex items-center gap-[14px]">
          <button
            type="button"
            className="flex items-center gap-2.5 bg-[var(--color-teal)] rounded-lg px-[22px] py-[15px] shadow-[0_10px_24px_0_#10B9812E]"
          >
            <CalendarCheck className="w-[18px] h-[18px] text-[var(--color-white)]" strokeWidth={2} />
            <span className="text-[16px] font-bold text-[var(--color-white)]">
              Book appointment
            </span>
          </button>
          <button
            type="button"
            className="flex items-center gap-2.5 bg-[var(--color-white)] border border-[var(--color-border)] rounded-lg px-5 py-[15px]"
          >
            <PhoneCall className="w-[18px] h-[18px] text-[var(--color-navy)]" strokeWidth={2} />
            <span className="text-[16px] font-bold text-[var(--color-navy)]">Call hotline</span>
          </button>
        </div>

        <div className="flex items-center gap-[18px] w-full">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-[5px] flex-1">
              <span className="text-[22px] font-bold text-[var(--color-navy)]">
                {stat.value}
              </span>
              <span className="text-[13px] font-medium text-[var(--color-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="relative flex-1 h-[520px] rounded-3xl overflow-hidden shadow-[0_4px_6px_0_#00000008,0_16px_40px_0_#00000012] bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A00] to-[#0F172A66]" />

        <div
          className="absolute flex items-center gap-[14px] bg-[#FFFFFFE6] rounded-lg p-[18px] w-[296px] shadow-[0_12px_28px_0_#0F172A24]"
          style={{ left: 28, top: 380 }}
        >
          <div className="flex items-center justify-center bg-[var(--color-teal)] rounded-lg w-[42px] h-[42px] shrink-0">
            <HeartPulse className="w-[22px] h-[22px] text-[var(--color-white)]" strokeWidth={2} />
          </div>
          <div className="flex flex-col gap-1 flex-1">
            <span className="text-[15px] font-bold text-[var(--color-navy)] leading-[1.2]">
              Preventive care, close to home
            </span>
            <span className="text-[13px] font-medium text-[var(--color-muted)] leading-[1.3]">
              Modern consultations in Ikeja
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
