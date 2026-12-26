import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, fallingTruckCargoGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = fallingTruckCargoGuide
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

export default function FallingTruckCargoPage() {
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
          <p>You’re heading south on I-15 near the Spring Mountain Road exit when a ladder slides off a work truck. You swerve, hit the concrete barrier, and break your wrist. The truck keeps going. Your dashcam shows the ladder bouncing across the freeway, but the camera never caught the truck’s license plate.</p>
          <p>Can you pursue a claim against the truck driver even though you missed the ladder?</p>
          <p>Potentially, yes. You do not necessarily have to hit the ladder or the truck to pursue an injury claim. A Las Vegas truck accident lawyer would look for evidence that the ladder fell from that truck and that avoiding it was a substantial factor in causing your crash. The scrape along your door may help show where you hit the barrier, while your dashcam footage and witness accounts may help explain why you swerved and how the falling ladder led to your injuries.</p>
          <h2>What Was the Truck Driver Required to Do?</h2>
          <p>Nevada law requires vehicles traveling on a highway to be constructed or loaded to prevent cargo, such as a ladder, from falling off. It also requires the load and any covering to be securely fastened so they cannot come loose, detach, or create a hazard for other drivers. NRS 484D.850(1)–(2) (<a href="https://www.leg.state.nv.us/NRS/NRS-484D.html#NRS484DSec850">https://www.leg.state.nv.us/NRS/NRS-484D.html#NRS484DSec850</a>)</p>
          <p>Suppose a photo shows a strap hanging from the truck’s ladder rack. Was it already loose before the ladder fell? A recording from a driver who followed the truck for several miles could help answer that question.</p>
          <h2>What If My Dashcam Only Shows the Ladder on the Road?</h2>
          <p>There’s a difference between seeing a ladder fall off a truck and seeing a truck pass over a ladder that was already on the road. If the first clear frame shows the ladder on the pavement, go back a few minutes and review the footage leading up to the collision.</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>Look for an earlier view of the truck. When the truck passed you, could you see a ladder on its rack? Does the footage show the truck’s company name, markings, or other identifying details?</li>
            <li>Listen to the audio. A passenger may have read a company name or unit number aloud. Save the recording with the sound intact.</li>
            <li>Compare views. A driver one lane over may have seen the ladder come off the truck while your view was blocked. If you can identify that driver, ask what they saw before you swerved. Their account may help establish how the ladder ended up on the freeway.</li>
          </ul>
          <p>Keep the entire recording, even if you’ve already made a shorter clip. See what evidence to save after a Las Vegas truck accident. <Link href="/resources/truck-accident-evidence-nevada">https://www.maxlawnv.com/resources/truck-accident-evidence-nevada</Link>).</p>
          <h2>How Can I Identify the Truck Without a Plate Number?</h2>
          <p>“White work truck” could describe dozens of vehicles. “White work truck with a blue palm tree on the door and unit 17 on the fender” gives your lawyer a place to start. Write down which details you saw yourself and which ones came from a witness. Include the direction of travel, the nearest exit, and the approximate time.</p>
          <p>If the truck belongs to a business, your lawyer can ask the company to preserve dispatch records and any available location data for that vehicle. Those records may help establish whether the truck was near the exit when the ladder fell.</p>
          <p>If you were injured avoiding cargo that fell from a truck, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas truck accident lawyer (<Link href="/practice/truck-accidents">https://www.maxlawnv.com/practice/truck-accidents</Link>).</p>
        </div>
      </article>
    </>
  )
}
