import { CtaActions } from "@/components/CtaActions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { clubPlan } from "@/content/specials";

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-copper" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function ClubPlan() {
  return (
    <Card className="gap-0 overflow-hidden rounded-2xl bg-white p-0 ring-line">
      <div className="h-1.5 bg-navy" aria-hidden="true" />
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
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
          <p className="mt-1 text-sm text-mute">{clubPlan.renewal}</p>
          <CardDescription className="mt-5 max-w-md text-lg leading-relaxed text-mute">
            {clubPlan.intro}
          </CardDescription>
          <CtaActions
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            callClassName="btn btn-primary"
            scheduleClassName="btn btn-line"
            scheduleLabel="Join online"
          />
        </CardHeader>

        <CardContent className="p-8 md:p-12">
          <p className="kicker text-copper">Included every year</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {clubPlan.visits.map((visit) => (
              <li key={visit.title} className="rounded-xl bg-cream p-5 ring-1 ring-line">
                <p className="display text-3xl text-navy">{visit.points}</p>
                <p className="mt-1 font-bold text-navy">{visit.title}</p>
                <p className="text-sm text-mute">{visit.season} visit</p>
              </li>
            ))}
          </ul>

          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {clubPlan.perks.map((perk) => (
              <li key={perk.title} className="flex gap-3">
                <Check />
                <div>
                  <h3 className="font-bold text-navy">{perk.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-mute">{perk.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl bg-navy p-6 text-white">
            <h3 className="text-lg font-bold">{clubPlan.credit.title}</h3>
            <p className="mt-1 text-sm text-white/75">{clubPlan.credit.body}</p>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              {clubPlan.credit.tiers.map((tier) => (
                <div key={tier.amount}>
                  <dt className="display text-3xl text-apricot">{tier.amount}</dt>
                  <dd className="text-sm text-white/80">{tier.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
