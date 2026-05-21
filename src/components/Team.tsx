import { Linkedin, Mail, Phone } from "lucide-react";

type Doctor = {
  name: string;
  specialty: string;
  bio: string;
  photo: string;
  dotColor: string;
  badgeBg: string;
  badgeBorder: string;
};

const DOCTORS: Doctor[] = [
  {
    name: "Dr. Tunde Adebayo",
    specialty: "Consultant Cardiology",
    bio: "Leads preventive heart care and calm diagnostic reviews for busy Lagos families.",
    photo:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&w=1080&h=584&q=80",
    dotColor: "#10B981",
    badgeBg: "#ECFDF5",
    badgeBorder: "#B7E4D2",
  },
  {
    name: "Dr. Amara Okafor",
    specialty: "Consultant Paediatrics",
    bio: "Delivers child-friendly consultations, vaccination planning, and practical parent guidance.",
    photo:
      "https://images.unsplash.com/photo-1659353886868-753b0c5c5772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzkzNjQ3MzB8&ixlib=rb-4.1.0&q=80&w=1080",
    dotColor: "#2563EB",
    badgeBg: "#EFF6FF",
    badgeBorder: "#BFDBFE",
  },
  {
    name: "Dr. Chinedu Eze",
    specialty: "Orthopaedic Surgery",
    bio: "Guides sports injury treatment, joint care, surgical recovery, and rehabilitation plans.",
    photo:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzkzNjQ4MDZ8&ixlib=rb-4.1.0&q=80&w=1080",
    dotColor: "#4F46E5",
    badgeBg: "#EEF2FF",
    badgeBorder: "#C7D2FE",
  },
  {
    name: "Dr. Zainab Bello",
    specialty: "Women\u2019s Health",
    bio: "Offers discreet wellness checks, pregnancy support, and evidence-based referrals.",
    photo:
      "https://images.unsplash.com/photo-1683348757495-a479b9cebe75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDM0ODN8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NzkzNjQ3MzF8&ixlib=rb-4.1.0&q=80&w=1080",
    dotColor: "#DB2777",
    badgeBg: "#FDF2F8",
    badgeBorder: "#FBCFE8",
  },
];

const TRUST_ITEMS = [
  "Board-certified consultants",
  "Warm bedside manner",
  "Premium diagnostic support",
];

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <div className="flex-1 h-full flex flex-col gap-[11px] bg-[var(--color-white)] border border-[#DDE8EA] rounded-lg p-[18px] shadow-[0_8px_18px_0_#0F172A0A,0_22px_46px_0_#0F172A12]">
      <div
        className="w-full h-[148px] rounded-lg bg-cover bg-center"
        style={{ backgroundImage: `url(${doctor.photo})` }}
      />
      <div
        className="flex items-center gap-2 self-start rounded-full px-[11px] py-[7px] border"
        style={{ backgroundColor: doctor.badgeBg, borderColor: doctor.badgeBorder }}
      >
        <span
          className="w-[7px] h-[7px] rounded-full"
          style={{ backgroundColor: doctor.dotColor }}
        />
        <span className="text-[12px] font-semibold text-[var(--color-navy)]">
          {doctor.specialty}
        </span>
      </div>
      <h3 className="text-[20px] font-bold text-[var(--color-navy)] leading-[1.15]">
        {doctor.name}
      </h3>
      <p className="text-[14px] font-normal text-[var(--color-muted)] leading-[1.42]">
        {doctor.bio}
      </p>
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          className="flex items-center justify-center w-[34px] h-[34px] rounded-full bg-[#ECFDF5] border border-[#B7E4D2]"
          aria-label={`${doctor.name} on LinkedIn`}
        >
          <Linkedin className="w-4 h-4 text-[#0F766E]" strokeWidth={2} />
        </button>
        <button
          type="button"
          className="flex items-center justify-center w-[34px] h-[34px] rounded-full bg-[#F8FAFC] border border-[#E2E8F0]"
          aria-label={`Email ${doctor.name}`}
        >
          <Mail className="w-4 h-4 text-[var(--color-navy)]" strokeWidth={2} />
        </button>
        <button
          type="button"
          className="flex items-center justify-center w-[34px] h-[34px] rounded-full bg-[#ECFDF5] border border-[#B7E4D2]"
          aria-label={`Call ${doctor.name}`}
        >
          <Phone className="w-4 h-4 text-[#0F766E]" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section className="bg-[var(--color-white)] w-full h-[744px] flex flex-col items-center gap-[34px] p-[72px]">
      <div className="w-[780px] flex flex-col items-center gap-[14px]">
        <div className="flex items-center gap-2 rounded-full bg-[#ECFDF5] px-[14px] py-2">
          <span className="w-2 h-2 rounded-full bg-[var(--color-teal)]" />
          <span className="text-[13px] font-semibold text-[#047857]">
            Consultant-led care in Ikeja
          </span>
        </div>
        <h2 className="text-[42px] font-bold text-[#1A1A1A] text-center leading-[1.08] w-full">
          Meet Our Team
        </h2>
        <p className="w-[680px] text-[17px] font-normal text-[var(--color-muted)] text-center leading-[1.55]">
          Experienced Nigerian specialists combining clinical depth, calm communication,
          and premium hospital standards for families across Lagos.
        </p>
      </div>

      <div className="flex gap-5 w-full h-[382px]">
        {DOCTORS.map((d) => (
          <DoctorCard key={d.name} doctor={d} />
        ))}
      </div>

      <div className="w-[780px] flex items-center justify-center gap-3 rounded-full bg-[#FAFAFA] border border-[#E5E5E5] px-[18px] py-[10px]">
        {TRUST_ITEMS.map((label) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)]" />
            <span className="text-[13px] font-semibold text-[#475569]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
