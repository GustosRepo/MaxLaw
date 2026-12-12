import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, leftTurnGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = leftTurnGuide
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

export default function LeftTurnAccidentPage() {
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
          <p>Two drivers can both remember having a green light and both be right. At a Las Vegas intersection, a driver turning left on a circular green may face oncoming drivers who also have a green light. Nevada generally requires the turning driver to yield to an approaching vehicle that is already in the intersection or close enough to pose an immediate hazard. After yielding and giving the required signal, the driver may make the turn, and other approaching drivers from the opposite direction must yield to the vehicle making the turn. Timing matters on both sides. Nevada’s left-turn rule (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec253">NRS 484B.253</a>).</p>
          <h2>Was the light a green circle or a green arrow?</h2>
          <p>The type of green signal can make a difference when determining who had the right-of-way. Under Nevada law, a driver facing a circular green light may proceed straight or turn left or right, unless another traffic-control device prohibits the movement, but must yield to vehicles and pedestrians lawfully within the intersection or an adjacent crosswalk. When a circular green signal is displayed with a green turn arrow, drivers may make the movement indicated by the arrow or another movement permitted by the circular green signal. While that turn arrow is illuminated, opposing traffic faces a steady red light. A green turn arrow displayed alone permits traffic to proceed in the direction indicated, subject to the driver&apos;s duty to yield to pedestrians and other traffic lawfully using the intersection. If you remember seeing green, write down whether it was a circular light or an arrow, which lane it controlled, and when you saw it. If you cannot recall the shape, leave that detail open. Nevada&apos;s traffic signal rules (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec307">NRS 484B.307(2)–(4)</a>).</p>
          <p>Suppose you&apos;re waiting to turn left on Sahara Avenue. You see a green arrow while the car ahead of you turns. By the time you begin your turn, the signal may have changed. You can say what signal you saw when the first car turned. A passenger who kept watching the arrow may be able to say what it showed when your car started across. Those are two different moments worth recording.</p>
          <h2>Which witnesses could see the turn?</h2>
          <p>A driver waiting behind the turning car might have had a clear view of the arrow. Someone in the opposite turn lane might remember whether a van blocked the two drivers’ view of each other. When you take down a witness’s contact information, jot down where they were and what caught their attention. Someone who looked up at the sound of impact can still describe where the cars ended up.</p>
          <p>If a dashcam captured the collision, save the entire recording, including the approach, impact, and immediate aftermath. The earlier seconds may show when the turn began or when the oncoming car first came into view. If the signal is outside the frame, ask a driver who stopped whether their camera faced the light. The Regional Transportation Commission of Southern Nevada says its Traffic Management Center does not record footage from the cameras that detect vehicles at traffic signals. <a href="https://www.rtcsnv.com/traffic-cams/about-traffic-management/">RTC traffic signal camera FAQ</a> · <Link href="/resources/las-vegas-car-accident-camera-footage">How to find Las Vegas crash camera footage</Link></p>
          <h2>Can I still have an injury claim if I was turning left?</h2>
          <p>Yes, depending on how each driver contributed to the crash. Under Nevada&apos;s comparative negligence law, an injured driver who is found 50% responsible may still recover damages, but the recovery is reduced by that driver&apos;s percentage of fault. If the injured driver&apos;s share of fault is greater than the negligence of the other driver or the combined negligence of multiple defendants, Nevada&apos;s comparative negligence rule bars recovery. The fact that you made the turn is only one part of that assessment. Nevada&apos;s comparative negligence law (<a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141">NRS 41.141(1)–(2)(a)</a>).</p>
          <p>If you were injured and the drivers disagree about the light, bring the crash report number, any saved footage, and your notes about who could see each signal. To discuss your claim with a Las Vegas car accident lawyer at the Law Offices of Saggese &amp; Associates, call <a href="tel:+17027788883">(702) 778-8883</a>. <Link href="/practice/car-accidents">Las Vegas car accident representation</Link></p>
        </div>
      </article>
    </>
  )
}
