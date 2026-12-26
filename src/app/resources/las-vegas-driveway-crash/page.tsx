import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, drivewayCrashGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = drivewayCrashGuide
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

export default function DrivewayCrashPage() {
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

        <div className="space-y-4 text-lg leading-relaxed text-white/85 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_a]:text-[#f1d47f] [&_a]:underline [&_a]:wrap-anywhere">
          <p>You’re driving in the left lane on a Las Vegas street. Cars in the right lane are backed up at a red light. A pickup leaves a gap in the line of traffic in front of a house. Just as you reach the gap, a sedan pulls out of the driveway, crosses in front of the pickup, and hits your passenger door.</p>
          <p>At the scene, the sedan driver points to the pickup and says, “He waved me through.” Did that mean you had to let the sedan out?</p>
          <p>No. The sedan driver still had a duty to yield to approaching traffic. Nevada law requires a driver entering or crossing a highway from a private way to yield the right-of-way to all vehicles approaching on that highway. A wave from another driver does not eliminate that statutory duty or establish that it was safe to enter the roadway. NRS 484B.260 (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec260">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec260</a>).</p>
          <h2>Does That Rule Apply on a Neighborhood Street?</h2>
          <p>You might picture U.S. 95 when you hear the word “highway.” Nevada’s definition is broader. It includes the entire width of any way dedicated to a public authority when any part of that way is open to public vehicular traffic, whether or not the public authority maintains it. That means an ordinary neighborhood street can qualify as a highway under Nevada law. NRS 484A.095 (<a href="https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec095">https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec095</a>)</p>
          <p>Nevada also defines a “private way” or “driveway” as every way or place in private ownership used for vehicular travel by the owner and those who have the owner’s express or implied permission, but not by others. NRS 484A.190 (<a href="https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec190">https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec190</a>)</p>
          <h2>What Could the Pickup Driver Actually See?</h2>
          <p>Suppose the pickup driver tells you, “I was just letting her know I’d wait.” That helps explain the wave, but it does not establish that the sedan could safely enter the roadway. A Las Vegas car accident lawyer would also want to know what happened immediately before the collision.</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>Did the sedan stop before entering your lane? The driver may have stopped at the sidewalk, then crossed both lanes in one continuous turn.</li>
            <li>When did the sedan become visible to you? A tall pickup could hide most of a small car until its front bumper reached your lane.</li>
            <li>Where were you when the pickup driver waved? The pickup driver may remember seeing you in the side mirror before the sedan started moving.</li>
          </ul>
          <h2>What If the Sedan Driver Says I Had Time to Stop?</h2>
          <p>A doorbell camera across the street might show the sedan sitting in the gap for several seconds. Look at where the front bumper was during that pause. Was it already extending into your lane, or was it still behind the pickup? The footage may help establish when the sedan entered your path and whether you had a reasonable opportunity to avoid the collision.</p>
          <p>If a neighbor offers a recording, ask for the footage beginning before the pickup stopped and continuing through the collision. Save the original file and avoid editing it. If you left in an ambulance, write down which side of the street the driveway was on and any landmarks you remember. Those details can help your lawyer identify the right house and locate potential camera footage. Here’s how to look for camera footage after a Las Vegas crash (<Link href="/resources/las-vegas-car-accident-camera-footage">https://www.maxlawnv.com/resources/las-vegas-car-accident-camera-footage</Link>).</p>
          <p>If you were injured when a driver pulled out of a driveway, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas car accident lawyer (<Link href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>).</p>
        </div>
      </article>
    </>
  )
}
