import Reveal from "@/components/animations/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const Narrative = () => {
  return (
    <Section muted>
      <SectionHeading index="01" title="Narrative" subtitle="How I got here" />

      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="text-sm leading-7 text-ink-muted md:text-base">
            I started with a degree in Banking and Finance, where analytical
            thinking, attention to detail, and problem-solving shaped my
            approach to challenges. My journey into software began with a
            backend development bootcamp at The Curve Africa by Kora, where
            curiosity grew into a passion for building server-side applications.
            From developing REST APIs and managing databases to implementing
            authentication and handling application logic, I’ve continued to
            strengthen my skills in building secure, scalable, and reliable
            backend systems.
          </p>
          <p className="mt-5 text-sm leading-7 text-ink-muted md:text-base">
            Today, I build and maintain backend systems at SHANKS Africa,
            powering the entire ticketing platform, including its public site,
            attendee, organizer, gate staff, and admin dashboards. I also
            develop the backend for an internal communication tool, supporting
            real-time chat, staff management, and notifications. My focus goes
            beyond making APIs work — it’s about designing reliable services,
            securing data, optimizing database performance, and ensuring
            seamless communication across all parts of an application.
          </p>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.12}>
          <div className="theme-fade border-l-2 border-royal bg-surface p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-royal">
              Working principle
            </p>
            <p className="mt-4 text-sm leading-7 text-ink">
              Design for reliability, not just functionality. Error handling,
              data validation, security, and performance are what make users
              trust a backend system.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default Narrative;
