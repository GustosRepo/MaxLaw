import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, tBoneCrashGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = tBoneCrashGuide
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

export default function TBoneCrashPage() {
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
          <p>You’re driving east on Sahara Avenue through the intersection at Maryland Parkway when an SUV entering from your right slams into your passenger-side door. You leave in an ambulance with a broken collarbone. Later, you read the crash report. The SUV driver says the light was green. You remember seeing green, too.</p>
          <p>Can you still pursue an injury claim? Yes. A Las Vegas car accident lawyer can start by determining what each traffic signal showed when the drivers entered the intersection and whether either driver had a duty to yield. A witness who saw a green light at the moment of impact may have missed the few seconds that explain how the collision happened.</p>
          <h2>What If the Other Driver Really Did See Green?</h2>
          <p>Suppose traffic slowed as you crossed Maryland Parkway. You entered the intersection on a green light but were still crossing when the SUV driver’s light turned green. Could the SUV driver proceed while you were still in the intersection?</p>
          <p>Under Nevada law, a driver facing a circular green light may proceed but must yield to other vehicles and pedestrians lawfully within the intersection or an adjacent crosswalk when the signal is exhibited. In other words, the SUV driver’s green light would not automatically establish that you were at fault if you had already lawfully entered the intersection and were still crossing when the signal changed. NRS 484B.307(2)(a) (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec307">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec307</a>)</p>
          <p>Now suppose the SUV entered the intersection while its light was still red. A driver facing a steady red signal must stop before entering the intersection and remain stopped until the green signal appears. Footage showing the SUV approaching and entering the intersection could help establish whether the driver ran the red light. NRS 484B.307(8)(a) (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec307">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec307</a>)</p>
          <h2>How Can a Car Accident Lawyer Check What Happened?</h2>
          <p>Imagine a driver behind the SUV offers you a dashcam clip. It starts with the sound of the crash. The light above the SUV is green. Before drawing a conclusion, a lawyer would want to review the original recording and determine what happened before the impact.</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>When did the SUV start moving?</strong> An earlier part of the recording might show whether the SUV stopped, when its light changed, and where your car was as the SUV pulled forward.</li>
            <li><strong>Which light did the witness see?</strong> A driver waiting to turn left may have been watching a turn arrow rather than the signal controlling your lane. A lawyer can ask which lane the witness was in and whether they actually saw the signal before hearing the crash.</li>
            <li><strong>Could the SUV driver see you?</strong> A store camera facing the intersection might show whether a van or another vehicle blocked the driver&apos;s view and when your car came into sight.</li>
          </ul>
          <p>If someone offers you video, ask them to preserve the full recording promptly. A short clip showing only the impact may leave out the most important evidence. If you went straight to the hospital, tell your lawyer about any cameras or witnesses you remember, even if you never got a name. Here’s how to look for camera footage after a Las Vegas crash (<Link href="/resources/las-vegas-car-accident-camera-footage">how to find camera footage after a Las Vegas car accident</Link>).</p>
          <h2>What If the Other Driver Says I Was Partly at Fault?</h2>
          <p>Suppose the SUV driver says you were speeding or entered the intersection too late. Under Nevada law, you can still recover damages if your percentage of fault is not greater than the negligence of the other driver or the combined negligence of multiple defendants. However, if your fault is greater than the other driver&apos;s fault, or the combined fault of multiple defendants, you cannot recover damages. If you are entitled to recover, your damages are reduced in proportion to your percentage of fault. <a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141">NRS 41.141(1)–(2)</a></p>
          <h2>What Should I Bring to a Consultation?</h2>
          <p>Bring what you have, even if it&apos;s just the crash report number and your hospital discharge paperwork. If your broken collarbone kept you from lifting boxes at work, bring the written lifting restriction and the schedule showing which shifts you missed. Together, those records can help explain why you lost pay while you recovered.</p>
          <p>If you were injured in a T-bone crash and the other driver disputes who had the light, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
