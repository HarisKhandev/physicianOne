import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function FeesSection({ fees }) {
  return (
    <SectionWrapper
      id="fees"
      eyebrow="Transparent Pricing"
      title="Consultation Fees"
      subtitle={fees.note}
    >
      <ScrollReveal>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th scope="col" className="px-6 py-4 text-left font-semibold text-foreground">Service</th>
                <th scope="col" className="hidden px-6 py-4 text-left font-semibold text-foreground sm:table-cell">Duration</th>
                <th scope="col" className="px-6 py-4 text-right font-semibold text-foreground">Fee</th>
              </tr>
            </thead>
            <tbody>
              {fees.items.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 font-medium text-foreground">{item.service}</td>
                  <td className="hidden px-6 py-4 text-muted-foreground sm:table-cell">{item.duration}</td>
                  <td className="px-6 py-4 text-right font-semibold text-primary">{item.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
