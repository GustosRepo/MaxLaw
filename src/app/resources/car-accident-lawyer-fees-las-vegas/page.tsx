import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, carAccidentFeesGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, description, date, dateLabel } = carAccidentFeesGuide
const canonical = `${SITE_URL}${path}`
export const metadata: Metadata = {
  title: { absolute: `${title} | Max Law` },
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

export default function CarAccidentFeesPage() {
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
          <p>At The Law Offices of Saggese &amp; Associates, the initial car accident consultation is free. For injury cases handled on a contingency-fee basis, the firm charges an attorney fee only if it obtains a recovery for you. The firm calculates its 33⅓% attorney fee on the full amount recovered, then deducts case expenses from the remaining balance. You can ask to review the written contingency-fee agreement at your consultation.</p>
          <h2>What percentage will the lawyer charge?</h2>
          <p>Your agreement should spell out the percentage that applies if the case settles, goes to trial, or goes to appeal. If you see more than one rate, ask what event triggers the next one. For example, if a lawsuit is filed and the case then settles before trial, which rate applies? Getting that answer while the agreement is in front of you makes it easier to understand the fee.</p>
          <p>Nevada Rule of Professional Conduct 1.5(c) requires a contingency-fee agreement to be in writing and signed by the client. The agreement must explain how the fee is calculated, including the applicable percentages and when case expenses are deducted. It must also disclose whether you may owe expenses even if there is no recovery, as well as certain potential liabilities for the opposing party’s attorney fees and costs. These required disclosures must appear in boldface type. At the end of the matter, the attorney must provide a written statement explaining the outcome and, if there is a recovery, how the client’s share was calculated. <a href="https://www.leg.state.nv.us/CourtRules/RPC.html">Nevada Rules of Professional Conduct, Rule 1.5(c)</a>.</p>
          <h2>How would the firm calculate my share of a $30,000 recovery?</h2>
          <p>Suppose the firm recovers $30,000 for you and your case expenses total $3,000. The firm first takes its one-third fee of $10,000 from the full recovery, leaving $20,000. It then deducts the $3,000 in case expenses. That leaves <strong>$17,000</strong> before any medical balances or liens that may also affect the final payment.</p>
          <p>If you already have a settlement offer, bring it to the consultation and ask the lawyer to walk through the calculation using your figures.</p>
          <h2>Could I owe expenses if there’s no recovery?</h2>
          <p>Look for the paragraph covering case expenses. These can include a filing fee, a medical-record retrieval charge, or the cost of a deposition transcript. Ask who pays those bills as they arise and who ultimately bears them if the claim ends without payment. Those are separate questions. A firm advancing an expense tells you who pays it today. The agreement should also explain who is responsible for it at the end.</p>
          <p>Nevada Rule of Professional Conduct 1.5(c) requires the written agreement to state whether you remain responsible for expenses regardless of the outcome. Do not assume that having no attorney fee means you will have no financial responsibility. <a href="https://www.leg.state.nv.us/CourtRules/RPC.html">Nevada Rules of Professional Conduct, Rule 1.5(c)</a>.</p>
          <h2>What should I ask at a free consultation?</h2>
          <p>Bring any fee agreement you are considering, your insurance correspondence, and any written settlement offer. Ask the lawyer to show you where the agreement answers three questions:</p>
          <ul>
            <li>If my case settles before a lawsuit is filed, how will you calculate your fee?</li>
            <li>Which expenses might my case require, and when will you discuss larger costs with me?</li>
            <li>If the case ends without a payment, which expenses, if any, would I owe?</li>
          </ul>
          <p>To discuss representation after a Las Vegas car accident, call The Law Offices of Saggese &amp; Associates at <a href="tel:+17027788883">(702) 778-8883</a> for a free consultation.</p>
        </div>
      </article>
    </>
  )
}
