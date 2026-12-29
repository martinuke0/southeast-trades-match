# Southeast Trades Match

Practical solution for the skilled trades shortage in the Southeast US.

## The Opportunity

**Market:** Florida, Georgia, Texas, South Carolina  
**Service:** HVAC repair/replacement + Plumbing (emergency and service)

### Why demand > supply right now
- BLS: ~40,600 HVAC openings/year, ~42,000 plumbing openings nationally
- Florida alone: ~4,430 HVAC openings/year, 18%+ projected growth
- Georgia has one of the worst plumber shortages in the country
- Texas adding 670k+ households by 2031; massive HVAC/plumbing need
- Data centers + aging housing + population growth in Sun Belt
- 46% of homeowners struggle to find available tradespeople

Homeowners wait days or weeks. Independent techs can charge premium rates.

## What this is
A dead-simple marketplace that connects homeowners with independent HVAC and plumbing technicians. No heavy enterprise bloat. Easy to deploy, easy to customize, ready for real revenue.

### Core features (MVP)
- Location-based provider directory (FL/GA/TX/SC)
- Simple booking request form
- Provider profiles with services + rates
- Mobile-friendly

## Profit model (practical)
1. **Commission** on completed jobs (10-15%) — easiest start
2. **Subscription** for providers ($49-99/mo) once you have volume
3. **Lead fees** ($25-50 per qualified booking)

Realistic first-year target in one metro (e.g. Atlanta or Tampa): $8k-25k/mo once 30+ active techs.

## Action plan — how to actually start this
1. **This week:** Deploy this repo to Vercel. Get a domain. Add real phone numbers and a Stripe or Calendly link for bookings.
2. **Week 2:** Cold outreach to 20 independent HVAC/plumbing techs in one city (Facebook groups, Nextdoor, local supply houses). Offer free listing + first 5 leads free.
3. **Week 3-4:** Post in local Facebook groups / Nextdoor as "Need HVAC or plumber fast? We connect you with available independents." Collect real demand.
4. **Month 2:** Add simple payments (Stripe Connect or just collect deposit). Track completed jobs.
5. **Month 3:** Expand to second city or add electrical. Hire one VA for provider onboarding.

Keep it local. Solve the real pain ("I can't get a tech this week"). Don't build features until you have 10 paying providers.

## Tech (KISS)
- Next.js App Router
- Tailwind
- Static mock data for demo
- Deploy: Vercel in 2 minutes

```bash
npm install
npm run dev
```

Push to Vercel, connect domain, done.

## Next practical steps
- Swap mock data for a real Google Sheet or Supabase
- Add SMS notifications (Twilio)
- Add reviews

Built to solve a real shortage, not to look like a SaaS demo.
