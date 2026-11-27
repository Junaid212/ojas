import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ConcernsExplorer } from "./ConcernsExplorer";

export function HealthConcernsSection({ id = "health-concerns" }: { id?: string }) {
  return (
    <Section aria-labelledby={`${id}-title`} id={id} tone="ivory">
      <Container>
        <SectionHeading
          eyebrow="Health concerns"
          title="Concerns we care for"
          id={`${id}-title`}
          text="The concerns below are those listed by Ojas. Select any to see how care begins — with an individual consultation."
        />
        <div className="mt-12">
          <ConcernsExplorer />
        </div>
      </Container>
    </Section>
  );
}
