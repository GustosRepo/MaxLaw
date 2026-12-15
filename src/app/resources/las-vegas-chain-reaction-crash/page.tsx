import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, chainReactionGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = chainReactionGuide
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

export default function ChainReactionCrashPage() {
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
          <p>You aren’t automatically at fault. The Nevada Supreme Court explained in <a href="https://law.justia.com/cases/nevada/supreme-court/1981/11593-1.html"><em>Nehls v. Leonard</em>, 97 Nev. 325, 328, 630 P.2d 258, 261 (1981)</a> that a rear-end collision alone does not establish that the following driver was negligent as a matter of law. Liability depends on the circumstances of the collision and the evidence. If you were the middle driver in a three-car crash, was there still space between your vehicle and the car ahead when the vehicle behind you struck you?</p>
          <h2>Why Does It Matter Which Car Hit First?</h2>
          <p>Imagine traffic comes to a stop on I-15 near the Spaghetti Bowl. You stop behind a sedan. A pickup hits you from behind and pushes your car into the sedan. The sedan driver looks in the rearview mirror and sees your front bumper against theirs. From that position, the sedan’s driver may not have seen the pickup strike your vehicle.</p>
          <p>Now change one detail. You bump the sedan while slowing down. A moment later, the pickup hits you and pushes your car into the sedan a second time. The same three cars could end up in the same positions. This time, the sedan driver may remember feeling two separate impacts.</p>
          <p>Under Nevada&apos;s following-distance law, <a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec127">NRS 484B.127(1)</a>, drivers must maintain a reasonable and prudent distance from the vehicle ahead, considering vehicle speeds, traffic, and road conditions. In the second example, both following distances may matter when evaluating how the collision happened. How much room did you leave behind the sedan? How much room did the pickup driver leave behind you?</p>
          <h2>What If I Felt One Hard Jolt and Can’t Tell What Happened First?</h2>
          <p>Write down the last thing you remember before the impact. If you remember stopping and seeing pavement between your car and the one ahead, include that detail. If you cannot tell which bumper made contact first, do not guess. Leave the sequence open until you have more information.</p>
          <ul className="space-y-4">
            <li><strong>Review the seconds before impact.</strong> A forward-facing dashcam may show your car coming to a stop, the gap between vehicles remaining open, and your car suddenly moving forward. Save the complete, original recording, including audio, and any rear-facing footage. Even if your recording does not capture the actual collision, it may help establish what happened immediately beforehand. For more information, see <Link href="/resources/las-vegas-car-accident-camera-footage">How to Find Camera Footage After a Las Vegas Crash</Link>.</li>
            <li><strong>Ask witnesses what drew their attention.</strong> Someone in the next lane may have seen the pickup approach while your car was stopped. A driver who turned after hearing the crash may have witnessed only the final impact. Record where each witness was positioned, what they actually saw, and how to reach them.</li>
            <li><strong>Review the crash report for details about the sequence.</strong> The diagram may show where the vehicles came to rest, while the officer’s narrative may describe the reported sequence of impacts and identify witnesses. However, the report may not establish which vehicles made contact first, particularly if no one witnessed the entire collision.</li>
          </ul>
          <p>If the Nevada State Police Highway Patrol investigated the crash, you can request a report through its <a href="https://www.nhp.nv.gov/crashes-citations/crash-report-request">Crash Report Request page</a>. You will need the crash number, including the NHP prefix, the last name of an involved party, and the crash date. To request crash photographs, contact the appropriate regional office separately. Southern Command, which serves the Las Vegas area, can be reached at <strong>(702) 668-4100</strong>.</p>
          <h2>Can I Still Recover for My Injuries If I Share Fault?</h2>
          <p>Possibly. Under Nevada’s comparative negligence law, <a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141">NRS 41.141(1), (2), and (4)</a>, your share of fault does not automatically prevent you from recovering compensation. If your negligence is not greater than the combined negligence of the defendants you are seeking damages from, you may still recover. Your recovery depends on how fault is allocated among the parties.</p>
          <p>Consider a different crash where the lead driver cuts into your lane just before braking. Suppose you sue both other drivers for your injuries, and a jury assigns you 40% of the fault, the rear driver 35%, and the lead driver 25%. Your share of fault is greater than either driver&apos;s individual share, but the two defendants&apos; combined fault is 60%. Because your fault is not greater than their combined fault, you could still recover 60% of your damages. Generally, each defendant would be responsible for the portion of the judgment corresponding to that driver&apos;s share of fault.</p>
          <p>If you were hurt in a chain-reaction crash and the drivers disagree about which vehicle made contact first, bring your notes, any available video, and the crash report number to your consultation. Call the Law Offices of Saggese &amp; Associates at <strong><a href="tel:+17027788883">(702) 778-8883</a></strong> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
