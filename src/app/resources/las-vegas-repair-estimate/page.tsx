import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, repairEstimateGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = repairEstimateGuide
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

export default function RepairEstimatePage() {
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
          <p>Suppose a Las Vegas body shop gives you a $2,400 estimate after a rear-end crash. You authorize the repairs. Once the technician removes the bumper cover, the shop finds a bent reinforcement bar. Replacing it will add $650. Can the shop go ahead and put the extra $650 on your bill?</p>
          <p>If you haven’t waived the notice requirement in writing, the shop must notify both you and your insurer when additional repair charges exceed 20% of the original estimate or $100, whichever is less. Before performing repairs involving those additional charges, the shop must wait until you and your insurer elect either to authorize the additional expense or take possession of the vehicle after paying the authorized charges. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6877">NRS 487.6877</a>, <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6879">NRS 487.6879</a> and <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6881">NRS 487.6881</a>.</p>
          <h2>How Much Can the Estimate Change Before the Shop Has to Tell Me?</h2>
          <p>Start with the written estimate you received from the shop. Nevada generally requires a written estimate or statement for repairs costing more than $50. The estimate must be signed by the person preparing it on behalf of the shop and include the total charge for the necessary work, including labor, parts and accessories. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6875">NRS 487.6875(1)</a>.</p>
          <p>To determine whether the shop must notify you of additional charges, calculate 20% of the original estimate and compare that figure with $100. The shop must provide notice when the additional charges exceed the lower amount. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6877">NRS 487.6877</a>.</p>
          <p>On a $2,400 estimate, 20% is $480. The lower figure is $100. The extra $650 for the reinforcement bar exceeds that threshold.</p>
          <p>On a $300 estimate, 20% is $60. An extra $85 would trigger the notice requirement even though it is less than $100.</p>
          <p>Check the paperwork you signed when you authorized the repairs. Nevada allows the person authorizing the work to waive the written estimate requirement or the notice requirement for additional charges. The waiver must be in writing and signed when the repairs are authorized. Check which requirement, if any, you agreed to waive. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6879">NRS 487.6879</a>.</p>
          <h2>What If My Insurer Has Only Approved the Original Estimate?</h2>
          <p>If you&apos;re using your own collision coverage, ask the shop for a revised estimate showing the new total of $3,050. Request photos of the bent reinforcement bar and an itemized breakdown of the additional parts and labor. Find out when the shop notified your adjuster and whether the insurer has addressed the additional charges.</p>
          <p>If your insurer prepared its own estimate, it must give you a copy. The estimate must be for an amount that can reasonably be expected to cover satisfactory repairs. <a href="https://www.leg.state.nv.us/NAC/NAC-686A.html#NAC686ASec680">NAC 686A.680(6)</a>.</p>
          <p>Compare the two estimates line by line. Did the insurer leave out the reinforcement bar entirely, or did it allow a different price for the same part? Ask your adjuster how much the insurer will pay toward the revised bill. Also ask the shop how much you would owe at pickup, including your deductible.</p>
          <p>If your insurer has agreed to pay for the repairs, ask whether it will cover the supplemental charges. If the insurer disputes the additional amount, find out whether you would be responsible for any difference before authorizing the work.</p>
          <h2>What Happens If I Decline the Additional Work?</h2>
          <p>After the required notice, Nevada law gives the owner and insurer two options: authorize the additional repairs at the increased expense or take possession of the vehicle without delay after paying the authorized charges. The shop cannot perform work involving the additional charges until that election is made. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6881">NRS 487.6881(1)-(2)</a>.</p>
          <p>Before arranging pickup, ask whether the vehicle can be safely reassembled and driven or whether you will need a tow. Nevada does not require the shop to reassemble a vehicle if the shop determines that doing so would make it unsafe to operate. <a href="https://www.leg.state.nv.us/NRS/NRS-487.html#NRS487Sec6875">NRS 487.6875(4)</a>.</p>
          <p>If you elect to take possession of the vehicle, arrange pickup promptly. Under NRS 487.6881(3), the shop or garage may impose applicable storage charges if the vehicle is not retrieved within 24 hours after the election to take possession.</p>
          <p>If you were also injured in the crash, keep the original estimate, the revised estimate and the photos showing what the technician found behind the bumper. These documents may help establish the extent of the vehicle damage and support your property damage claim. Bring them to your consultation.</p>
          <p>Call the Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
