import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function DegreesSection({ degrees }) {
  return (
    <SectionWrapper
      id="degrees"
      eyebrow="Academic Degrees"
      title="Degrees & Fellowships"
      variant="muted"
    >
      <ScrollReveal>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th scope="col" className="px-6 py-4 font-semibold text-foreground">Degree</th>
                <th scope="col" className="hidden px-6 py-4 font-semibold text-foreground sm:table-cell">Field</th>
                <th scope="col" className="px-6 py-4 font-semibold text-foreground">Institution</th>
                <th scope="col" className="px-6 py-4 font-semibold text-foreground">Year</th>
              </tr>
            </thead>
            <tbody>
              {degrees.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 font-medium text-foreground">{item.degree}</td>
                  <td className="hidden px-6 py-4 text-muted-foreground sm:table-cell">{item.field}</td>
                  <td className="px-6 py-4 text-muted-foreground">{item.institution}</td>
                  <td className="px-6 py-4 text-primary">{item.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
