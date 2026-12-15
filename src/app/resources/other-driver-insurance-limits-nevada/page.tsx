import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, insuranceLimitsGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = insuranceLimitsGuide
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

export default function InsuranceLimitsPage() {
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
          <p>Ask the other driver&apos;s insurer for the declarations page of the auto policy that covered the vehicle on the date of the crash. It identifies the policy&apos;s coverage amounts and limits. If you are making an injury claim, Nevada law provides a procedure for obtaining that page. Under NRS 690B.024(1)–(2), you or your attorney may provide a written medical authorization to the other party (or that party&apos;s attorney) and the insurer. The insurer must disclose a copy of the declarations page within five business days after receiving the authorization. Simply opening a claim or asking for the policy limits does not trigger that statutory deadline. <a href="https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRs/NRS-690B.html#NRS690BSec024">NRS 690B.024(1)–(2)</a></p>
          <h2>Why Is the Adjuster Asking for My Medical Records?</h2>
          <p>Suppose you ask how much coverage is available for your injuries and the adjuster emails you a form to sign. Read who will receive the authorization and what information it covers. Under Nevada&apos;s disclosure procedure, you or your attorney may provide written authorization to the other party, that party&apos;s attorney, and the party&apos;s insurer to obtain medical reports, records, films, and bills related to your injury claim from your health care providers.</p>
          <p>An authorization given under this law may be revoked only for cause. Before signing, review the form to understand what medical information it authorizes the recipients to obtain. If you have questions about the scope of the authorization, ask for clarification and have the wording reviewed. Keep a copy of the authorization and confirmation of when the insurer received it. The insurer may redact personal information from the declarations page, but it must leave the other party&apos;s name and policy limits visible. <a href="https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRs/NRS-690B.html#NRS690BSec024">NRS 690B.024(1)–(2)</a></p>
          <h2>What Does 25/50/20 Mean If My Passenger Was Hurt Too?</h2>
          <p>Imagine another driver hits your car on Flamingo Road. Both you and your passenger need treatment. The adjuster sends a declarations page showing 25/50/20 liability coverage. These three figures describe the policy&apos;s bodily injury and property damage liability limits. Nevada&apos;s minimum required auto liability coverage is 25/50/20. <a href="https://doi.nv.gov/uploadedFiles/doi.nv.gov/Content/News_and_Notices/CG%20to%20Auto%20Insurance%20Rates%202026%20-%20Final.pdf#page=8">Nevada Division of Insurance, 2026 Auto Insurance Rates Guide</a>; <a href="https://www.leg.state.nv.us/NRS/NRS-485.html#NRS485Sec185">NRS 485.185(1)(a)-(c)</a></p>
          <ul className="space-y-4">
            <li><strong>$25,000 per injured person.</strong> This is the maximum amount of bodily injury liability coverage available for one person&apos;s injuries in a crash.</li>
            <li><strong>$50,000 per crash.</strong> This is the maximum the policy will pay for all covered bodily injury claims arising from the same crash, subject to the individual per-person limits.</li>
            <li><strong>$20,000 for property damage.</strong> This is the maximum the policy will pay for covered property damage, such as damage to your vehicle.</li>
          </ul>
          <p>Suppose your injuries total $32,000 and your passenger&apos;s injuries total $8,000. Together, your claims total $40,000, which is below the policy&apos;s $50,000 per-crash limit. However, the policy will pay no more than $25,000 toward your injuries because of the individual per-person limit. It may pay the full $8,000 toward your passenger&apos;s injuries, bringing the combined payment to $33,000. Even though $17,000 of the per-crash limit remains available, it cannot be used to cover the remaining $7,000 of your injuries. If you have underinsured motorist (UIM) coverage, ask your insurer whether it may provide additional coverage. Whether UIM benefits are available depends on your policy and applicable law. <Link href="/practice/underinsured-and-uninsured-accidents">Nevada uninsured and underinsured motorist claims</Link></p>
          <p>These limits establish the maximum available liability coverage, not a guaranteed settlement. Actual payment depends on liability, covered damages, applicable policy terms, and the available limits.</p>
          <h2>Can I See Which Records the Insurer Received?</h2>
          <p>You or your attorney can request copies in writing. Under NRS 690B.024(3), copies of the medical reports, records, films, and bills obtained through the authorization must be provided within 30 days after the other party, that party&apos;s attorney, or the insurer receives them. You or your attorney must pay reasonable copying costs. If you have questions about how an insurer handled your request, the Nevada Division of Insurance&apos;s Southern Nevada Consumer Services office can be reached at <strong>(702) 486-4009</strong>. <a href="https://www.leg.state.nv.us/Division/Legal/LawLibrary/NRs/NRS-690B.html#NRS690BSec024">NRS 690B.024(3)</a> · <a href="https://doi.nv.gov/contact-us/">Nevada Division of Insurance consumer assistance</a></p>
          <p>If you were injured and the available insurance may not cover all your losses, bring the declarations page, any medical authorization form, and your own auto insurance policy to your consultation. Call the Law Offices of Saggese &amp; Associates at <strong><a href="tel:+17027788883">(702) 778-8883</a></strong> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
