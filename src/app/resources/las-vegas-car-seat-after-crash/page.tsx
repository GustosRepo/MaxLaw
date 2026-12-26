import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, carSeatAfterCrashGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = carSeatAfterCrashGuide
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

export default function CarSeatAfterCrashPage() {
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
          <p>On Christmas morning, you’re getting ready to drive your four-year-old to Grandma’s house. Yesterday, another car hit the rear passenger door of your car in Las Vegas. Your child was home at the time. You drove away from the crash, and the empty car seat beside that door looks fine.</p>
          <p>Can you put your child back in it for the trip?</p>
          <p>Use another appropriate car seat for this trip. The damage to the door closest to the seat means the crash does not meet the National Highway Traffic Safety Administration’s (NHTSA) criteria for a minor crash. A car seat involved in a crash that does not meet all five criteria should not automatically be considered safe for reuse, even if the seat was empty and appears undamaged. Check the manufacturer’s instructions before using it again. (<a href="https://www.nhtsa.gov/car-seats-and-booster-seats/car-seat-use-after-crash">https://www.nhtsa.gov/car-seats-and-booster-seats/car-seat-use-after-crash</a>).</p>
          <h2>What Counts as a Minor Crash for a Car Seat?</h2>
          <p>The National Highway Traffic Safety Administration (NHTSA) recommends replacing a car seat after a moderate or severe crash. Under NHTSA’s guidance, a crash qualifies as minor only if all five of the following conditions are met:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>The vehicle could be driven away from the crash scene.</li>
            <li>The vehicle door nearest the car seat was not damaged.</li>
            <li>Nobody in the vehicle was injured.</li>
            <li>If the vehicle is equipped with airbags, none of the airbags deployed.</li>
            <li>There is no visible damage to the car seat.</li>
          </ul>
          <p>If even one condition is not met, the crash does not qualify as minor under NHTSA’s checklist. If all five conditions are met, the seat may be eligible for reuse but check the manufacturer’s instructions first. Some manufacturers recommend replacing a car seat after any crash, including a minor one. Follow the instructions for your particular model. (<a href="https://www.nhtsa.gov/car-seats-and-booster-seats/car-seat-use-after-crash">https://www.nhtsa.gov/car-seats-and-booster-seats/car-seat-use-after-crash</a>)</p>
          <h2>Can I Move the Seat Into Grandma’s Car?</h2>
          <p>Moving the same car seat into a different vehicle won’t change what happened to it during the crash. If Grandma already has an appropriate car seat installed, check that it fits your child’s height and weight and that it is installed according to the manufacturer’s instructions.</p>
          <p>For example, suppose your four-year-old is 40 inches tall. Under Nevada law, a child who is under six years old and shorter than 57 inches must ride in an approved child restraint system appropriate for the child’s size and weight. The restraint must also be securely installed in the vehicle. This requirement applies even if Grandma lives just a few blocks away. NRS 484B.157(1)(a) (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec157">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec157</a>)</p>
          <p>If you don’t have a suitable car seat available, ask Grandma to come to you or postpone the trip.</p>
          <h2>What Should I Save If I Buy a Replacement?</h2>
          <p>A repair estimate might identify damage to the “right rear door” without showing where the car seat was positioned. If you can safely take a photo before removing the seat, try to capture both the car seat and the damaged door in the same picture.</p>
          <p>Photograph the car seat’s model label, save the manufacturer’s replacement instructions, and keep the receipt for the replacement seat. Ask your auto insurer what documentation it needs to evaluate the expense under your policy. If you’re unsure whether the seat can be reused, contact the manufacturer before using it again.</p>
          <p>If you or your child was injured in a crash, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas car accident lawyer (<Link href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>).</p>
        </div>
      </article>
    </>
  )
}
