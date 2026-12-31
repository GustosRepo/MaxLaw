import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, sharedFaultGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = sharedFaultGuide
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

export default function SharedFaultPage() {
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
          <p>A pickup pulls out of a private driveway on West Charleston Boulevard and hits your car. You break your wrist and miss three weeks of work. The pickup driver’s insurance company says you were driving too fast for traffic and should have seen the truck sooner. The insurer considers you 50% responsible for the crash and offers $12,000.</p>
          <p>If the insurer says the accident was 50/50, do you have to accept half of what you lost?</p>
          <p>No. You can dispute both the percentage of fault and the amount of damages the insurer used to calculate its offer. Under Nevada&apos;s comparative negligence law, you can still recover damages if your negligence is not greater than the negligence of the defendant or the combined negligence of multiple defendants. If you are found 50% at fault and the other driver is found 50% at fault, you are not barred from recovery. However, your total damages are reduced by your percentage of fault. NRS 41.141(1)–(2). (<a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141">https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141</a>)</p>
          <h2>How Did the Insurance Company Get to $12,000?</h2>
          <p>Suppose the letter values your entire injury claim at $24,000. The insurer then reduces that amount by half because it says you were 50% at fault.</p>
          <p>You notice the letter includes your emergency room visit and the first week you missed work. But where are the hand surgeon’s bill and the other two weeks of lost pay?</p>
          <p>Those are two separate reasons to question the offer. Even if you agreed with the insurer’s assessment of fault, you would still want to know whether it included all your accident-related losses before reducing the total by your percentage of fault.</p>
          <h2>What’s the Difference Between 50% and 51% at Fault?</h2>
          <p>Suppose a jury finds that your total damages are $40,000 before considering your share of the fault. Here’s how the outcome changes in a two-driver case under Nevada’s comparative negligence law, NRS 41.141 (<a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141">https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec141</a>):</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>If you were 25% at fault: Your damages are reduced by $10,000, leaving you with $30,000.</li>
            <li>If you and the pickup driver were each 50% at fault: You could recover $20,000.</li>
            <li>If you were 51% at fault and the pickup driver was 49% at fault: You could not recover damages from that driver under this negligence claim.</li>
          </ul>
          <h2>How Can I Show When I First Saw the Pickup?</h2>
          <p>Nevada requires a driver entering a highway from a private driveway to yield to approaching vehicles. NRS 484B.260. (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec260">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec260</a>)</p>
          <p>You remember driving below the speed limit. Can the insurer still argue that you were driving too fast for the conditions? Yes. Nevada law requires drivers to travel at a speed that is reasonable or proper, considering traffic, road surface and width, weather, and other highway conditions. NRS 484B.600(1)(a). (<a href="https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec600">https://www.leg.state.nv.us/NRS/NRS-484B.html#NRS484BSec600</a>)</p>
          <p>A store camera above the driveway shows the pickup waiting for several seconds. From that camera&apos;s angle, the truck appears easy to see. But your dashcam shows a delivery van stopped in the lane to your right. From your perspective, the pickup remains hidden until its front bumper clears the van and enters your lane.</p>
          <p>Save the full video showing your approach to the driveway. Review the footage to determine how much time passed between the moment the pickup first became visible and the collision. A short clip that begins at impact leaves out important evidence of what you could see and how much time you had to react.</p>
          <h2>What Should I Bring to a Lawyer?</h2>
          <p>Bring the insurance company&apos;s offer letter, any available video footage, the hand surgeon&apos;s bill, and employment records showing the three weeks of missed work, such as pay stubs, time records, or an employer verification letter. Your lawyer can compare the insurer&apos;s explanation of fault with the available footage and determine whether the offer accounts for all your accident-related losses. Here&apos;s how to document lost wages after a Las Vegas crash. (<Link href="/resources/lost-wages-las-vegas-car-accident">https://www.maxlawnv.com/resources/lost-wages-las-vegas-car-accident</Link>)</p>
          <p>If you were injured and the other driver&apos;s insurance company says you share the blame, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
