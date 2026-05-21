import {
  User,
  Mail,
  Phone,
  CalendarDays,
  ArrowRight,
  MapPin,
  type LucideIcon,
} from "lucide-react";

function FieldInline({
  icon: Icon,
  placeholder,
}: {
  icon: LucideIcon;
  placeholder: string;
}) {
  return (
    <div className="flex-1 flex items-center gap-2.5 h-[54px] px-[14px] rounded-lg bg-[#F8FAFC] border border-[var(--color-border)]">
      <Icon className="w-[17px] h-[17px] text-[var(--color-muted)]" strokeWidth={2} />
      <span className="text-[14px] font-normal text-[var(--color-muted)]">{placeholder}</span>
    </div>
  );
}

type ContactDetail = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const DETAILS: ContactDetail[] = [
  {
    icon: MapPin,
    title: "Isaac John Street, GRA, Ikeja, Lagos",
    description:
      "Easy access from Maryland, Allen Avenue, and the Lagos airport corridor.",
  },
  {
    icon: Phone,
    title: "+234 700 555 0123  |  Emergency: +234 800 911 0000",
    description: "24/7 emergency line and direct patient services desk.",
  },
  {
    icon: Mail,
    title: "care@ikejapremiumhospital.ng",
    description: "Appointment confirmations and follow-up enquiries.",
  },
];

function DetailCard({ detail }: { detail: ContactDetail }) {
  const Icon = detail.icon;
  return (
    <div className="flex gap-4 rounded-lg bg-[#FFFFFF12] border border-[#FFFFFF24] p-5 w-full">
      <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[#10B98126] shrink-0">
        <Icon className="w-[22px] h-[22px] text-[var(--color-teal)]" strokeWidth={2} />
      </div>
      <div className="flex flex-col gap-1.5 flex-1">
        <span className="text-[16px] font-bold text-[var(--color-white)] leading-[1.3]">
          {detail.title}
        </span>
        <span className="text-[14px] font-normal text-[#CBD5E1] leading-[1.45]">
          {detail.description}
        </span>
      </div>
    </div>
  );
}

function MapSnippet() {
  return (
    <div className="relative w-full h-[250px] rounded-lg bg-[#F8FAFC] border border-[#FFFFFF33] overflow-hidden">
      <svg
        className="absolute"
        style={{ left: 28, top: 58 }}
        width={470}
        height={130}
        viewBox="0 0 470 130"
        fill="none"
      >
        <path
          d="M0 100 C 100 100, 160 20, 280 60 S 430 110, 470 30"
          stroke="#CBD5E1"
          strokeWidth={14}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <svg
        className="absolute"
        style={{ left: 42, top: 34 }}
        width={430}
        height={170}
        viewBox="0 0 430 170"
        fill="none"
      >
        <path
          d="M0 30 C 80 70, 160 130, 250 100 S 380 30, 430 80"
          stroke="#E2E8F0"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span
        className="absolute rounded-full bg-[#10B98133]"
        style={{ width: 54, height: 54, left: 230, top: 92 }}
      />
      <span
        className="absolute rounded-full bg-[var(--color-teal)]"
        style={{ width: 24, height: 24, left: 245, top: 107 }}
      />
      <div
        className="absolute flex flex-col gap-0.5 bg-[var(--color-white)] rounded-lg w-[220px] h-[50px] px-3 py-2 shadow-[0_8px_20px_0_#0F172A1A]"
        style={{ left: 24, top: 176 }}
      >
        <span className="text-[14px] font-bold text-[var(--color-navy)]">Ikeja GRA</span>
        <span className="text-[12px] font-normal text-[var(--color-muted)]">
          Isaac John Street
        </span>
      </div>
    </div>
  );
}

function AppointmentForm() {
  return (
    <div className="flex-1 flex flex-col gap-5 bg-[var(--color-white)] rounded-lg p-8 shadow-[0_20px_44px_0_#00000026]">
      <h3 className="text-[24px] font-bold text-[var(--color-navy)] leading-[1.2]">
        Request a visit
      </h3>
      <p className="text-[14px] font-normal text-[var(--color-muted)] leading-[1.55]">
        A coordinator will call to confirm.
      </p>
      <div className="flex gap-3 w-full">
        <FieldInline icon={User} placeholder="Full name" />
        <FieldInline icon={Mail} placeholder="Email" />
      </div>
      <div className="flex gap-3 w-full">
        <FieldInline icon={Phone} placeholder="Phone" />
        <FieldInline icon={CalendarDays} placeholder="Preferred date" />
      </div>
      <div className="flex flex-col gap-1.5 h-24 px-[14px] py-[14px] rounded-lg bg-[#F8FAFC] border border-[var(--color-border)]">
        <span className="text-[14px] font-normal text-[var(--color-muted)]">Message</span>
        <span className="text-[12px] font-normal text-[#94A3B8]">Optional note</span>
      </div>
      <button
        type="button"
        className="flex items-center justify-center gap-2.5 h-[54px] w-full rounded-lg bg-[var(--color-teal)]"
      >
        <span className="text-[15px] font-bold text-[var(--color-white)]">Send request</span>
        <ArrowRight className="w-[18px] h-[18px] text-[var(--color-white)]" strokeWidth={2} />
      </button>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="bg-[var(--color-navy)] w-full flex flex-col gap-10 px-[72px] pt-[88px] pb-12">
      <div className="flex flex-col items-center gap-[14px] w-full">
        <h2 className="w-[680px] text-[40px] font-bold text-[var(--color-white)] text-center leading-[1.08]">
          Book an Appointment
        </h2>
        <p className="w-[600px] text-[17px] font-normal text-[#CBD5E1] text-center leading-[1.55]">
          Choose a time. Our team will confirm by phone.
        </p>
      </div>

      <div className="flex gap-8 w-full">
        <AppointmentForm />
        <div className="w-[520px] flex flex-col gap-5">
          {DETAILS.map((d) => (
            <DetailCard key={d.title} detail={d} />
          ))}
          <MapSnippet />
        </div>
      </div>

      <div className="flex items-center justify-between w-full pt-6 border-t border-[#FFFFFF1F]">
        <div className="flex items-center gap-2.5">
          <div className="w-[30px] h-[30px] rounded-lg bg-[var(--color-teal)]" />
          <span className="text-[15px] font-bold text-[var(--color-white)]">
            Ikeja Premium Hospital
          </span>
        </div>
        <span className="text-[13px] font-normal text-[#94A3B8]">
          © 2026 Ikeja Premium Hospital. Patient-first care in Lagos.
        </span>
      </div>
    </section>
  );
}
