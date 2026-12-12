import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, sideswipeGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = sideswipeGuide
const canonical = `${SITE_URL}${path}`
export const metadata: Metadata = {
  title: { absolute: `${seoTitle} | Max Law` },
  description,
  authors: [],
  alternates: { canonical },
  openGraph: {
    type: 'article',
    title,
    description,
    url: canonical,
    siteName: FIRM_NAME,
  },
  twitter: { card: 'summary', title, description },
}

const articleData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${canonical}#article`,
  mainEntityOfPage: canonical,
  url: canonical,
  headline: title,
  datePublished: date,
  description,
  publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: FIRM_NAME, url: SITE_URL },
}

export default function SideswipeAccidentPage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Resources', href: RESOURCES_PATH },
        { name: title, href: path },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleData) }} />
      <article>
        <header className="mb-8 border-b border-white/10 pb-6">
          <h1 className="text-4xl leading-tight font-bold text-[#d4af37] md:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-white/70">
            {FIRM_NAME} <span aria-hidden="true">·</span>{' '}
            <time dateTime={date}>{dateLabel}</time>
          </p>
        </header>

        <div className="space-y-4 text-lg leading-relaxed text-white/85 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-[#f1d47f] [&_a]:underline">
          <p>If another car scraped the side of yours and both drivers say they held their lane, start with the lane markings between the vehicles. Who could see either vehicle cross the line? Under Nevada law, drivers on highways with two or more clearly marked lanes traveling in the same direction must remain within a single lane as nearly as practicable and must signal before moving from that lane, after making sure the movement can be made safely. (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec223">NRS 484B.223(1)(a)-(b)</a>). Witness testimony, photographs, and video footage may help establish which vehicle crossed the lane markings and whether the driver signaled before changing lanes.</p>
          <h2>What can the damage to my car show?</h2>
          <p>Suppose you were driving on I-15 and first heard a scrape by your passenger door. The other driver says you drifted right. A close-up of the scrape can show where the cars touched. Either car could have crossed the stripe and left damage in that spot. A wider photo that shows which door, fender, or wheel was struck gives someone reviewing the close-up a way to place it.</p>
          <p>Once you’re safely off the road, photograph the full side of your car and then the individual marks. If you already have photos showing where the cars stopped, keep those originals too. Make a note if either driver pulled onto the shoulder before the photos were taken. There’s no need to step back into traffic to recreate the scene.</p>
          <h2>Where Did the Cars First Make Contact?</h2>
          <p>Pinpoint where the cars first touched. A driver entering I-15 from an entrance ramp must yield to freeway traffic approaching closely enough to present an immediate hazard and continue yielding until it is reasonably safe to enter. (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec263">NRS 484B.263</a>). Farther down the freeway, the dispute may involve two drivers who were already traveling in separate lanes before one moved over. In that situation, Nevada&apos;s marked-lane and lane-change requirements under <a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec223">NRS 484B.223(1)(a)-(b)</a> may also apply. A note such as &quot;beside the entrance ramp, just before the dotted line ended&quot; gives an investigator more useful information than the name of the nearest exit alone.</p>
          <h2>What If a Witness Saw It but My Dashcam Missed the Impact?</h2>
          <p>Ask the witness where they were positioned and what they saw in the seconds before, during, and after the collision. A driver following both cars may remember which vehicle crossed a lane marker or whether either car was straddling a lane. Write down the witness&apos;s own description and a phone number or other contact information where they can be reached. Save your original, unedited dashcam footage even if it does not show the impact. Lane markings, nearby signs, and exit markers may help identify the location the witness described.</p>
          <p>If police responded, check the investigating agency&apos;s name on the officer&apos;s paperwork. If Nevada State Police Highway Patrol investigated your I-15 crash, use <a href="https://www.nhp.nv.gov/crashes-citations/crash-report-request">its crash report request page</a>. You will generally need the NHP crash number, the last name of an involved party, and the crash date. If Las Vegas Metropolitan Police Department (LVMPD) investigated, use <a href="https://www.lvmpd.com/about/bureaus/records-and-fingerprint-bureau/requesting-report-copies-with-lvmpd">Metro&apos;s Traffic Collision Report request page</a>. Have your LVMPD event number ready, if available.</p>
          <p>If the report includes a diagram, check its orientation before labeling a lane &quot;left&quot; or &quot;right.&quot; If a vehicle appears in a different lane than you remember, preserve the original report and mark the difference on a separate copy. Identify any photograph, video, or witness statement that may help explain the discrepancy. For additional guidance, see <Link href="/resources/las-vegas-car-accident-report">our guide to getting a Las Vegas car accident report</Link>.</p>
          <p>If you were injured in a sideswipe and the insurer disputes who changed lanes, bring the report, your original photos, and the witness’s contact information to your consultation. Call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> to discuss your claim with a Las Vegas car accident lawyer. <Link href="/practice/car-accidents">Las Vegas car accident representation</Link></p>
        </div>
      </article>
    </>
  )
}
