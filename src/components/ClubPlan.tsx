import { CtaActions } from "@/components/CtaActions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { clubPlan } from "@/content/specials";

function Check({ className = "text-copper" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function Cell({ value, member }: { value: string | boolean; member?: boolean }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <Check className={member ? "text-copper" : "text-mute"} />
        <span className="sr-only">Yes</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="text-mute">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className={member ? "font-bold text-navy" : "text-mute"}>{value}</span>;
}

/** One featured Club card: price, the exact perk list, and the ways to join. */
export function ClubPlan() {
  return (
    <Card className="gap-0 overflow-hidden rounded-2xl bg-white p-0 ring-line">
      <div className="h-1.5 bg-navy" aria-hidden="true" />
      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <CardHeader className="flex flex-col gap-0 border-b border-line p-8 md:p-12 lg:border-r lg:border-b-0">
          <Badge className="h-7 w-fit bg-navy px-3 text-xs font-bold uppercase tracking-wider text-white">
            Membership
          </Badge>
          <CardTitle className="display mt-5 text-4xl text-navy md:text-5xl">
            <h2>{clubPlan.name}</h2>
          </CardTitle>
          <p className="mt-6 flex items-baseline gap-2">
            <span className="display text-6xl text-copper">{clubPlan.price}</span>
            <span className="text-lg font-semibold text-navy">{clubPlan.period}</span>
          </p>
          <CardDescription className="mt-2 text-mute">{clubPlan.renewal}</CardDescription>
          <CtaActions
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            callClassName="btn btn-primary"
            scheduleClassName="btn btn-line"
            scheduleLabel="Join online"
          />
        </CardHeader>

        <CardContent className="p-8 md:p-12">
          <p className="kicker text-copper">What members get</p>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {clubPlan.perks.map((perk) => (
              <li key={perk.title} className="flex gap-3">
                <Check className="mt-0.5 text-copper" />
                <div>
                  <h3 className="font-bold text-navy">{perk.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-mute">{perk.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </div>
    </Card>
  );
}

/** Club Member vs. Non-member comparison. */
export function ClubComparison() {
  return (
    <div className="relative overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
      <table className="w-full min-w-[520px] border-collapse text-left">
        <caption className="sr-only">Club Member vs. Non-member</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="p-4 text-sm font-semibold text-mute md:px-6">What you get</th>
            <th scope="col" className="w-36 bg-navy p-4 text-center text-sm font-bold text-white md:w-44">
              Club Member
            </th>
            <th scope="col" className="w-36 p-4 text-center text-sm font-semibold text-navy md:w-44">
              Non-member
            </th>
          </tr>
        </thead>
        <tbody>
          {clubPlan.comparison.map((row) => (
            <tr key={row.feature} className="border-b border-line last:border-b-0">
              <th scope="row" className="p-4 text-sm font-medium text-ink md:px-6">{row.feature}</th>
              <td className="bg-navy/[0.04] p-4 text-center text-sm"><Cell value={row.member} member /></td>
              <td className="p-4 text-center text-sm"><Cell value={row.nonMember} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
