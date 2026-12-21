import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, parkedCarGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = parkedCarGuide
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

export default function ParkedCarPage() {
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

        <div className="space-y-4 text-lg leading-relaxed text-white/85 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_a]:text-[#f1d47f] [&_a]:underline">
          <p>You’re backing out of a space at a Las Vegas shopping center when your mirror scrapes the door of the car beside you. Nobody’s around. You write your first name and phone number on the back of a receipt and tuck it under the windshield wiper. Have you done enough?</p>
          <p>No. The note is missing your address and the vehicle owner&apos;s information. Nevada requires you to provide the name and address of both the driver and the owner of the vehicle that caused the damage. If you borrowed the car, you must include the registered owner&apos;s name and address, too. A phone number is helpful, but it does not replace the required information. <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec040">NRS 484E.040(1)</a>.</p>
          <h2>Does the Rule Apply in a Privately Owned Parking Lot?</h2>
          <p>Yes. Nevada specifically includes parking lots, parking garages, and other parking structures in its definition of premises to which the public has access. A shopping center can own its parking lot and still have premises to which the public has access. <a href="https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec185">NRS 484A.185</a>.</p>
          <p>Stop immediately. If your vehicle creates a hazard or blocks traffic and you can move it safely, first move it out of the traffic lanes to a safe spot where it will not create another hazard or obstruct traffic. Then either locate the other car’s owner or operator and provide the required information, or securely attach a written notice in a conspicuous place on or in the damaged vehicle. The notice must include the name and address of both the driver and the owner of the vehicle that caused the damage. <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec040">NRS 484E.040(1)–(2)</a>.</p>
          <h2>What Should I Write If I Was Driving Someone Else’s Car?</h2>
          <p>Suppose you borrowed your sister’s SUV. Here’s how you could write the note:</p>
          <blockquote className="border-l-2 border-[#d4af37] pl-5">I scraped your driver&apos;s side door while backing out of the space next to you today at [time]. I was driving the SUV. My name is [full name] and my address is [full address]. My sister [full name] owns the SUV. Her address is [full address]. You can reach me at [phone number].</blockquote>
          <p>The phone number gives the owner a quick way to reach you. Include both addresses even if you expect the owner to call. Take a photo of the note and another showing where you securely attached it.</p>
          <h2>What If the Car Was Parked Along the Curb?</h2>
          <p>If you hit an unattended car on a public street that qualifies as a highway under Nevada law, even a complete note leaves one more immediate step. You must notify the nearest office of a police authority or the Nevada Highway Patrol right away using the quickest means of communication. <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec050">NRS 484E.050(1)</a>.</p>
          <p>An ordinary neighborhood street can qualify. Nevada defines a highway as the entire width between the boundary lines of a way dedicated to a public authority when any part of that way is open to public vehicle traffic, whether or not the public authority maintains it. That is why a car parked along a qualifying public street can fall under this rule. <a href="https://www.leg.state.nv.us/NRS/NRS-484A.html#NRS484ASec095">NRS 484A.095</a>.</p>
          <p>Importantly, the immediate police-notification requirement under <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec050">NRS 484E.050</a> applies to crashes on highways. It does not extend to every privately owned parking lot simply because the public has access to it. The separate written-notice requirement under <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec040">NRS 484E.040</a> does apply to qualifying premises to which the public has access.</p>
          <h2>What If the Repair Estimate Comes Back at $900?</h2>
          <p>Back at the shopping center, suppose the owner calls three days later with a $900 estimate for the door. No one was hurt, and police did not investigate the crash. You generally have 10 days from the date of the crash to report it to the Nevada DMV. Receiving the repair estimate on day three does not restart the clock.</p>
          <p>The reporting threshold is apparent damage of $750 or more to any one vehicle or item of property. It applies to crashes on highways and premises to which the public has access, including qualifying parking lots. A separate DMV report is not required if a police officer investigated the crash and the officer&apos;s report includes each party&apos;s insurance company&apos;s name and address, policy number, and the beginning and ending dates of coverage. <a href="https://www.leg.state.nv.us/NRS/NRS-484E.html#NRS484ESec070">NRS 484E.070(2)–(3)</a>.</p>
          <p>For this example, the driver who caused the crash must complete the Nevada DMV&apos;s SR-1 Report of Traffic Crash. Attach a qualifying repair estimate for the damaged vehicle, which the vehicle&apos;s owner can obtain from an established repair garage or another qualifying source, along with a copy of the insurance card showing coverage for the SUV on the crash date. Sign the second page and mail the completed report and required attachments to the address listed on the form. <a href="https://dmv.nv.gov/pdfforms/sr1.pdf">Download the Nevada DMV SR-1 Report of Traffic Crash</a></p>
          <p>If you were injured in a Las Vegas parking lot crash, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
