import { SectionWrapper } from '@/components/public/SectionWrapper';
import { ScrollReveal } from '@/components/public/animations/ScrollReveal';

export function ScheduleSection({ schedule }) {
  return (
    <SectionWrapper
      id="schedule"
      eyebrow="Availability"
      title="Weekly Schedule"
      subtitle={schedule.note}
      variant="muted"
    >
      <div className="space-y-8">
        {schedule.locations.map((location, index) => (
          <ScrollReveal key={location.id} delay={index * 0.05}>
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <h3 className="border-b border-border bg-muted/50 px-6 py-4 font-semibold text-foreground">
                {location.name}
              </h3>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="px-6 py-3 text-left font-medium text-muted-foreground">Day</th>
                    <th scope="col" className="px-6 py-3 text-left font-medium text-muted-foreground">Time</th>
                    <th scope="col" className="hidden px-6 py-3 text-left font-medium text-muted-foreground sm:table-cell">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {location.slots.map((slot) => (
                    <tr key={`${location.id}-${slot.day}`} className="border-b border-border last:border-0">
                      <td className="px-6 py-3 font-medium text-foreground">{slot.day}</td>
                      <td className="px-6 py-3 text-muted-foreground">{slot.time}</td>
                      <td className="hidden px-6 py-3 sm:table-cell">
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {slot.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
