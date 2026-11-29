import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { stats } from "@/content/stats";

/**
 * The three counters (home and about): a big number with its label beside it,
 * as on the old site. A <dl>: label is the term, number the description. The
 * number is moved in front visually with `order-first`, keeping the source
 * order — and so the reading order — label then value.
 */
export function StatsRow() {
  return (
    <div className="py-14 sm:py-20">
      <Container>
        <dl className="mx-auto grid max-w-5xl gap-8 border-b border-line pb-14 sm:grid-cols-3 sm:pb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-3"
            >
              <dt className="max-w-32 text-lg/snug">{stat.label}</dt>
              <dd className="order-first text-7xl font-bold tracking-tight">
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
