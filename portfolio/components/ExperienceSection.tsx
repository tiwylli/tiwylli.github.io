/**
 * ExperienceSection (timeline)
 * - Items come from `data/portfolio.ts`.
 */
import { SectionHeading } from "@/components/SectionHeading";
import { TimelineList } from "@/components/TimelineList";
import { roles } from "@/data/portfolio";
import { messages } from "@/lib/messages";
import { sectionWrapper } from "@/lib/utils";

export default function ExperienceSection() {
  return (
    <section className="scroll-mt-24" id="experience">
      <div className={`${sectionWrapper} text-left`}>
        <SectionHeading title={messages.experience} />
        <TimelineList
          items={roles.map((role) => ({
            ...role,
            bullets: role.bullets?.length ? role.bullets : [role.summary],
          }))}
        />
      </div>
    </section>
  );
}
