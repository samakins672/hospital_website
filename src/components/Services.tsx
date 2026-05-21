import {
  Stethoscope,
  Baby,
  Scissors,
  Microscope,
  Pill,
  type LucideIcon,
} from "lucide-react";

type Service = { icon: LucideIcon; title: string; description: string };

const SERVICES: Service[] = [
  {
    icon: Stethoscope,
    title: "General Practice",
    description:
      "Same-day consultations, wellness checks, chronic care reviews, and referrals led by experienced family physicians.",
  },
  {
    icon: Baby,
    title: "Maternity & Pediatrics",
    description:
      "Antenatal care, safe delivery planning, immunisations, and child health support from birth through adolescence.",
  },
  {
    icon: Scissors,
    title: "Surgery",
    description:
      "Planned and urgent procedures supported by modern theatres, careful pre-op review, and attentive recovery care.",
  },
  {
    icon: Microscope,
    title: "Diagnostics & Lab",
    description:
      "Fast laboratory testing, imaging coordination, and clear reporting to help clinicians make informed decisions.",
  },
  {
    icon: Pill,
    title: "Pharmacy",
    description:
      "Reliable prescriptions, medication counselling, and discharge medicines managed by hospital pharmacists.",
  },
];

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <div className="flex-1 flex flex-col gap-[14px] bg-[var(--color-white)] border border-[var(--color-border)] rounded-lg p-[22px] h-[190px] shadow-[0_4px_6px_0_#00000008,0_16px_40px_0_#00000012]">
      <div className="flex items-center justify-center bg-[var(--color-soft-teal)] rounded-lg w-11 h-11">
        <Icon className="w-[22px] h-[22px] text-[#047857]" strokeWidth={2} />
      </div>
      <h3 className="text-[19px] font-bold text-[var(--color-navy)] leading-[1.2]">
        {service.title}
      </h3>
      <p className="text-[14px] font-normal text-[var(--color-muted)] leading-[1.5]">
        {service.description}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section className="bg-[var(--color-light-gray)] w-full h-[720px] flex flex-col items-center gap-7 px-[72px] py-[52px]">
      <div className="w-[1120px] flex flex-col items-center gap-7">
        <div className="w-[720px] flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 bg-[var(--color-soft-teal)] rounded-full px-[14px] py-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-teal)]" />
            <span className="text-[12px] font-bold text-[#065F46]">OUR SERVICES</span>
          </div>
          <h2 className="text-[36px] font-bold text-[var(--color-navy)] text-center leading-[1.12]">
            Specialist care for every stage of your health
          </h2>
          <p className="w-[640px] text-[16px] font-normal text-[var(--color-muted)] text-center leading-[1.5]">
            From everyday consultations to advanced diagnostics and surgical support, our
            Ikeja clinical teams coordinate care with calm precision.
          </p>
        </div>

        <div className="flex flex-col gap-[18px] w-full">
          <div className="flex gap-[18px] w-full">
            {SERVICES.slice(0, 3).map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
          <div className="flex gap-[18px] w-full">
            {SERVICES.slice(3).map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
