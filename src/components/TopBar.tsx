import { Siren, PhoneCall, MapPin, Clock3 } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[var(--color-navy)] w-full h-[44px] flex items-center justify-between px-[72px]">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-[var(--color-soft-teal)] rounded-lg px-[10px] py-[6px]">
          <Siren className="w-4 h-4 text-[var(--color-teal)]" strokeWidth={2} />
          <span className="text-[13px] font-semibold text-[var(--color-navy)]">
            24/7 Emergency
          </span>
        </div>
        <PhoneCall className="w-4 h-4 text-[var(--color-teal)]" strokeWidth={2} />
        <span className="text-[14px] font-semibold text-[var(--color-white)]">
          Hotline: 0700 IKEJA CARE
        </span>
      </div>

      <div className="flex items-center gap-[18px]">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-[14px] h-[14px] text-[var(--color-teal)]" strokeWidth={2} />
          <span className="text-[13px] font-medium text-[#CBD5E1]">Ikeja, Lagos</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock3 className="w-[14px] h-[14px] text-[var(--color-teal)]" strokeWidth={2} />
          <span className="text-[13px] font-medium text-[#CBD5E1]">
            ER, ICU and ambulance response
          </span>
        </div>
      </div>
    </div>
  );
}
