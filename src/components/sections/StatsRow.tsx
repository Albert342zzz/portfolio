import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { stats } from "@/content/stats";

/**
 * The three counters (home and about). A <dl>: label is the term, number the
 * description. The number is shown first visually via flex-col-reverse, keeping
 * the source order — and so the reading order — label then value.
 */
export function StatsRow() {
  return (
    <div className="py-section">
      <Container>
        <dl className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-3 border-t border-ink pt-6"
            >
              <dt className="text-sm font-medium tracking-widest text-ink-muted uppercase">
                {stat.label}
              </dt>
              <dd className="text-display font-medium">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
