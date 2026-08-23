import { site } from "@/site.config";
import { Counter, Reveal, Stagger, StaggerItem } from "./Motion";

/**
 * Credentials, not vanity metrics. A newly qualified doctor's honest numbers:
 * years of training, consultations seen during internship, procedures learned.
 */
export function Credentials() {
  return (
    <div className="shell relative -mt-2">
      <Stagger className="grid grid-cols-2 gap-px overflow-hidden border border-tulsi/10 bg-tulsi/10 lg:grid-cols-4">
        {site.credentials.map((item) => (
          <StaggerItem key={item.label} className="bg-paper p-6 sm:p-7">
            <span aria-hidden className="mb-5 block h-0.5 w-10 brass" />
            <p className="font-display text-3xl font-semibold text-tulsi sm:text-4xl">
              <Counter value={item.value} suffix={item.suffix} />
            </p>
            <p className="mt-2 text-sm leading-snug text-muted">{item.label}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={2}>
        <p className="mt-5 max-w-xl font-mono text-2xs uppercase leading-relaxed tracking-[0.14em] text-muted/80">
          {site.doctor.credentialLong} · {site.doctor.college} · {site.doctor.graduationYear}
        </p>
      </Reveal>
    </div>
  );
}
