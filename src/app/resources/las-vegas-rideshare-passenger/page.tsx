import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, ridesharePassengerGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = ridesharePassengerGuide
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

export default function RidesharePassengerPage() {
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
          <p>Your friend books a ride for the two of you after dinner in Las Vegas. As your driver turns left from Flamingo Road into your hotel driveway, an oncoming car hits the rear door beside you. You leave in an ambulance with a broken shoulder. The next morning, you open your rideshare app and find no record of the trip.</p>
          <h2>Can You Still Make an Injury Claim If Your Friend Booked the Ride?</h2>
          <p>Yes. You do not have to be the person who requested or paid for the rideshare to pursue an injury claim. If a driver’s negligence caused the crash and injured you, you may bring a claim for your injuries. Which insurance policy may cover your damages depends on who was at fault and what insurance coverage applied when the crash occurred. NRS 41.130 (<a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec130">https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec130</a>)</p>
          <h2>Which Driver’s Insurance Should My Lawyer Look At?</h2>
          <p>If your Uber or Lyft driver turned left in front of an oncoming vehicle when it was unsafe to do so, the rideshare driver&apos;s liability coverage may apply. If the oncoming driver was speeding or otherwise contributed to the crash, that driver&apos;s bodily injury liability coverage may also apply. If both drivers contributed to the crash, your lawyer can investigate both insurance policies. Nevada Division of Insurance guide to auto coverage (<a href="https://doi.nv.gov/uploadedFiles/doi.nv.gov/Content/News_and_Notices/CG%20to%20Auto%20Insurance%20Rates%202026%20-%20Final.pdf#page=6">https://doi.nv.gov/uploadedFiles/doi.nv.gov/Content/News_and_Notices/CG%20to%20Auto%20Insurance%20Rates%202026%20-%20Final.pdf#page=6</a>)</p>
          <p>While a rideshare driver is providing transportation services, Nevada requires at least $1 million in liability coverage for bodily injury, death, and property damage combined in any one crash. This is a shared per-crash limit, not a separate $1 million limit for each injured passenger. NRS 690B.470(1)(a), (3).</p>
          <p>(<a href="https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec470">https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec470</a>)</p>
          <h2>What If the Driver Ended the Ride in the App Before We Got Out?</h2>
          <p>Suppose your driver taps “end trip” while waiting to turn into the hotel entrance. The receipt shows 11:48 p.m. The collision happens a minute later, while you and your friend are still in the back seat.</p>
          <p>That minute matters. Under Nevada law, transportation services for a prearranged ride through a transportation network company begin when the driver accepts the ride request and continue until the last passenger fully exits the vehicle.</p>
          <p>If you were still inside the vehicle when the collision occurred, tell your lawyer that the driver marked the trip complete before you got out. The app&apos;s trip history and timestamps may help establish when the driver ended the trip and whether the transportation service period had legally ended. NRS 690B.430 and NRS 706A.060. (<a href="https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec430">https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec430</a>) (<a href="https://www.leg.state.nv.us/NRS/NRS-706A.html#NRS706ASec060">https://www.leg.state.nv.us/NRS/NRS-706A.html#NRS706ASec060</a>)</p>
          <h2>What Can I Save If the Trip Is on My Friend’s Phone?</h2>
          <p>Ask your friend to forward the complete electronic receipt. Nevada requires the rideshare company to send the passenger an electronic receipt that includes the point of origin, destination, total trip time, distance traveled, and an itemized fare, if one was charged. A credit card charge alone will not show where the trip began or how long it lasted. NRS 706A.210. (<a href="https://www.leg.state.nv.us/NRS/NRS-706A.html#NRS706ASec210">https://www.leg.state.nv.us/NRS/NRS-706A.html#NRS706ASec210</a>)</p>
          <p>If a hotel employee opened the door to help you out after the crash, write down where that person was stationed and how to contact them. A witness who saw you being helped out of the back seat may provide important evidence about whether you had exited the vehicle when the collision occurred.</p>
          <p>Nevada also requires the rideshare company, driver, and applicable rideshare insurer to cooperate and share information with other parties to the incident and insurers involved in the investigation. This includes the crash date and time, the driver&apos;s app login and logout times for the 12 hours immediately before and after the crash, and a clear description of applicable insurance coverage, exclusions, and limits. NRS 690B.490.</p>
          <p>(<a href="https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec490">https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec490</a>)</p>
          <p>If the ambulance bill arrives while the drivers dispute fault, see who may pay medical bills while a Nevada car accident claim is pending (<Link href="/resources/medical-bills-after-nevada-car-accident">https://www.maxlawnv.com/resources/medical-bills-after-nevada-car-accident</Link>).</p>
          <p>If you were injured in an Uber or Lyft in Las Vegas, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas car accident lawyer (<Link href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>). You can call even if your friend has not yet found the ride receipt.</p>
        </div>
      </article>
    </>
  )
}
