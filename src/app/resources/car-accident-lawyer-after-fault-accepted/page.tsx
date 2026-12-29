import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, faultAcceptedGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = faultAcceptedGuide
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

export default function FaultAcceptedPage() {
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
          <p>You were stopped at a red light on Sahara Avenue when a driver rear-ended you. The next morning, the other driver’s insurance company emailed you: “We accept full responsibility for the accident.”</p>
          <p>Two weeks later, you get an offer to settle your injury claim. Your wrist is still in a cast, you’ve missed six shifts at a Las Vegas hotel, and your next appointment with the orthopedic surgeon is ten days away.</p>
          <p>Is it worth calling a lawyer when the insurance company already agrees you did nothing wrong?</p>
          <p>Yes, especially if you’re still missing work or your doctor hasn’t determined what treatment you’ll need. The insurer can agree that its driver caused the crash and still dispute how much income you lost, which medical expenses were caused by the accident, or whether you need additional treatment. Accepting responsibility for the collision does not mean the insurance company has agreed to pay every damage you claim. A lawyer can review the settlement offer and explain what you could be giving up before you sign.</p>
          <h2>What Could the Offer Be Missing?</h2>
          <p>Take those six missed shifts. Your doctor’s note says you can return to work on Monday, so the offer includes lost pay through Sunday. But the next line of the note says you can’t lift more than five pounds for another month.</p>
          <p>You work as a banquet server. Your supervisor tells you there’s no way to carry loaded trays with that restriction, and the hotel has no lighter assignment available. When the new schedule comes out, your name is missing.</p>
          <p>That second schedule may be just as important to your claim as the first one. Even though your doctor cleared you to return to work, your medical restrictions may still prevent you from performing your regular job. Save both schedules, along with the full doctor’s note, recent pay stubs, and any messages from your supervisor about available work. Together, these records can help explain why you continued to lose income after the crash, despite being medically cleared to return to work with restrictions. Learn more about documenting lost wages after a Las Vegas car accident. (<Link href="/resources/lost-wages-las-vegas-car-accident">https://www.maxlawnv.com/resources/lost-wages-las-vegas-car-accident</Link>).</p>
          <h2>What Would a Lawyer Check Before I Sign?</h2>
          <p>Bring the settlement offer and every page of the proposed release to your consultation. A lawyer can help you answer three important questions:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li><strong>Which claims would I be settling?</strong> If you’ve been discussing car repairs and your injuries with the same insurer, ask your lawyer to identify exactly what the settlement covers and which claims you would be giving up. Make sure you understand whether the release applies only to property damage or also includes your bodily-injury claims.</li>
            <li><strong>What’s still unknown about my wrist injury?</strong> If your surgeon plans to review new X-rays before deciding whether you need surgery, ask how signing the release now could affect your ability to seek additional compensation for future treatment.</li>
            <li><strong>How much would I actually receive?</strong> Ask which outstanding medical balances, health insurance reimbursement claims, attorney fees, and case expenses could be deducted from the settlement and which amounts still need to be confirmed.</li>
          </ul>
          <h2>Can I Wait Until I’m Back at Work to Call?</h2>
          <p>You can talk to a lawyer while you’re still receiving treatment. If all you have is the insurer’s email and the offer on your phone, start there. Tell the lawyer when your next appointment is scheduled and what your employer said about returning to work.</p>
          <p>Nevada generally allows two years to file a personal injury lawsuit arising from another person&apos;s wrongful act or negligence. See NRS 11.190(4)(e). When that deadline begins to run and whether an exception applies depend on the circumstances of the case. Don’t assume that ongoing medical treatment or settlement negotiations will extend the filing deadline. <a href="https://www.leg.state.nv.us/NRS/NRS-011.html#NRS011Sec190">https://www.leg.state.nv.us/NRS/NRS-011.html#NRS011Sec190</a></p>
          <p>If another driver caused your crash and you’re facing an injury settlement decision, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas car accident lawyer (<Link href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>) before you accept the offer.</p>
        </div>
      </article>
    </>
  )
}
