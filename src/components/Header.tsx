import { Phone, CalendarPlus } from "lucide-react";

const NAV_ITEMS = ["Services", "Doctors", "Emergency", "Clinics", "Contact"];

export default function Header() {
  return (
    <div className="bg-[var(--color-white)] w-full h-[84px] flex items-center justify-between px-[72px] border-b border-[var(--color-border)]">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 bg-[var(--color-navy)] rounded-lg">
          <span
            className="absolute bg-[var(--color-white)] rounded-[3px]"
            style={{ width: 6, height: 22, left: 17, top: 9 }}
          />
          <span
            className="absolute bg-[var(--color-white)] rounded-[3px]"
            style={{ width: 22, height: 6, left: 9, top: 17 }}
          />
          <span
            className="absolute bg-[var(--color-teal)] rounded-full"
            style={{ width: 7, height: 7, left: 28, top: 28 }}
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[20px] font-bold text-[var(--color-navy)] leading-none">
            IkejaCare Hospital
          </span>
          <span className="text-[12px] font-medium text-[var(--color-muted)] leading-none">
            Premium specialist care
          </span>
        </div>
      </div>

      <nav className="flex items-center gap-7">
        {NAV_ITEMS.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[15px] font-medium text-[var(--color-navy)] hover:text-[var(--color-teal)]"
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-[14px]">
        <button
          type="button"
          className="flex items-center gap-2 bg-[var(--color-light-gray)] border border-[var(--color-border)] rounded-lg px-[14px] py-3"
        >
          <Phone className="w-4 h-4 text-[var(--color-navy)]" strokeWidth={2} />
          <span className="text-[14px] font-semibold text-[var(--color-navy)]">Call</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 bg-[var(--color-teal)] rounded-lg px-[18px] py-3 shadow-[0_8px_18px_0_#10B98133]"
        >
          <CalendarPlus className="w-4 h-4 text-[var(--color-white)]" strokeWidth={2} />
          <span className="text-[14px] font-bold text-[var(--color-white)]">
            Book Appointment
          </span>
        </button>
      </div>
    </div>
  );
}
