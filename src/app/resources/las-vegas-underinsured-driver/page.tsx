import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, underinsuredDriverGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = underinsuredDriverGuide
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

export default function UnderinsuredDriverPage() {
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
          <p>A driver runs a red light on Flamingo Road in Las Vegas and hits your car. You need surgery for a broken ankle. Six weeks later, you’re still using crutches and can’t get back to your job as a restaurant server.</p>
          <p>The other driver’s insurance company offers you $25,000, the most it says the policy will pay for one person’s injuries. You check your own policy. Under “Uninsured/Underinsured Motorist,” you see the same number.</p>
          <p>Does that mean your insurance company owes you nothing?</p>
          <p>No. Even if both policies have identical limits, you may still have a UIM claim. Under Nevada law, your own insurer may be required to pay damages exceeding the at-fault driver&apos;s bodily injury liability limits, up to your UIM coverage limits. The key is whether your legally recoverable injury damages exceed the other driver&apos;s $25,000 limit. NRS 687B.145(2) (<a href="https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145">https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145</a>)</p>
          <h2>What Could My Own Insurance Pay?</h2>
          <p>Suppose you can prove the other driver owes you $42,000 for your injuries, including surgery, follow-up care, and lost earnings. Here’s how the two policies could work together if both provide $25,000 in coverage per person:</p>
          <ul className="list-disc space-y-3 pl-6">
            <li>The other driver’s liability insurance pays its full $25,000 limit.</li>
            <li>That leaves $17,000 in unpaid damages.</li>
            <li>Your own underinsured motorist (UIM) coverage could pay the remaining $17,000, if your claim is covered.</li>
          </ul>
          <p>Why $17,000? You subtract the other driver&apos;s $25,000 liability limit from your $42,000 in damages. Because your own UIM coverage also has a $25,000 limit, it could cover the $17,000 difference.</p>
          <p>Now suppose your damages total $60,000. After the other driver&apos;s $25,000 payment, $35,000 remains unpaid. Your UIM coverage could pay up to its $25,000 limit, leaving $10,000 in uncompensated damages. NRS 687B.145(2)</p>
          <p>(<a href="https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145">https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145</a>)</p>
          <h2>Which $25,000 Figure Am I Looking At?</h2>
          <p>Look at the declarations page of your own auto insurance policy for the policy period that includes the crash. You may see several different coverage amounts listed.</p>
          <p>“Bodily Injury Liability” covers injuries you cause to someone else. Look for a separate entry labeled “Uninsured/Underinsured Motorist” or “UM/UIM.” That is the coverage that may protect you if another driver causes an accident and does not have enough insurance to cover your injuries.</p>
          <p>Check the limit for one person. If you cannot find it, ask your insurer for the declarations page and complete policy in effect on the date of the crash.</p>
          <p>See the <a href="https://doi.nv.gov/uploadedFiles/doi.nv.gov/Content/News_and_Notices/CG%20to%20Auto%20Insurance%20Rates%202026%20-%20Final.pdf">Nevada Division of Insurance’s 2026 Auto Insurance Rates Guide</a>.</p>
          <h2>What Should I Bring to a Lawyer Before I Accept the Offer?</h2>
          <p>Bring the other driver&apos;s insurance offer, any proposed release, and your own auto insurance policy. A lawyer can review the limits, explain what the release covers, and check your UIM policy for notice or consent requirements before you accept the settlement.</p>
          <p>If you earn tips, a pay stub showing only your hourly rate may not reflect your actual lost income. Bring tip reports and shift schedules from before the crash. If you typically worked Friday and Saturday dinners, identify the shifts you missed. These records can help document your lost earnings. (<Link href="/resources/lost-wages-las-vegas-car-accident">https://www.maxlawnv.com/resources/lost-wages-las-vegas-car-accident</Link>)</p>
          <p>If another driver injured you in Las Vegas and the insurance offer won’t cover your losses, call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> (<a href="tel:+17027788883">tel:+17027788883</a>) to speak with a Las Vegas car accident lawyer (<Link href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>) before you sign the release.</p>
        </div>
      </article>
    </>
  )
}
