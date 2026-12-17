import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, totalLossOfferGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = totalLossOfferGuide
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

export default function TotalLossOfferPage() {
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
          <p>If you filed a claim under your own collision coverage, ask your insurer for the valuation report and a written breakdown of its cash offer. Start with the page that describes your car. If the insurer used the wrong mileage or left out a factory-installed option, even a report full of Las Vegas listings can give you an inaccurate estimate of what it would cost to replace your car with a comparable vehicle. Nevada’s total-loss valuation requirements are set out in <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(1)</a>.</p>
          <p>Never give a recorded or written statement to the at-fault party’s insurance company. The steps below apply only to your own insurer.</p>
          <p>Suppose your insurer declares your SUV a total loss after a crash on Sahara Avenue. The report lists 98,000 miles. Your service receipt from the week before the crash shows 68,000 miles. It also lists your vehicle identification number (VIN). That receipt gives the adjuster a specific mileage discrepancy to review before you agree to a settlement.</p>
          <h2>How Did the Insurer Choose the Cars in the Report?</h2>
          <p>Under Nevada law, an insurer adjusting and settling an automobile total-loss claim can offer a specific comparable replacement vehicle or make a cash settlement. For a cash offer, ask which of the three valuation methods the insurer used under <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(1)(b)</a>.</p>
          <ul className="space-y-4">
            <li><strong>Local vehicles.</strong> The insurer can average the cost of at least two comparable vehicles currently available, or available within the previous 90 days, in the local market area. If two comparable vehicles cannot be identified within that period in the local market, the insurer can extend the search period or expand the market area only as much as necessary to find two.</li>
            <li><strong>Dealer quotes.</strong> The insurer can average at least two price quotations for comparable vehicles obtained from at least two licensed dealers located within the local market area.</li>
            <li><strong>Market data.</strong> The insurer can use a qualifying statistical valuation service. The service must give primary consideration to values in the claimant’s local market and can use outside-market data only if relevant local information is unavailable or insufficient to produce a statistically valid value.</li>
          </ul>
          <p>If you live in Las Vegas and the report lists a car in Phoenix, ask why the insurer searched that far away and how the vehicle fits the valuation method it used. An out-of-area vehicle is not automatically improper, but the regulation limits when an insurer may rely on vehicles or data from outside the local market.</p>
          <p>Save dated copies of nearby listings that match your car’s year, make, model, trim, mileage, and major equipment. Include the dealer’s name, listing URL, and VIN or stock number if available. This information can help the adjuster locate and review each vehicle even if the online listing later disappears.</p>
          <p>Nevada also generally requires the cash settlement to be no less than the lowest valuation obtained using one of the three authorized methods, after applicable adjustments for the deductible, taxes, license fees, and other transfer fees. <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(1)(b)</a>.</p>
          <h2>Why Is the Check Smaller Than the Value in the Report?</h2>
          <p>Follow the calculation from the cost of a comparable car to the amount offered. Under <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(1)(b)</a>, a cash settlement is based on the cost of purchasing a comparable vehicle, less the applicable policy deductible, and includes applicable taxes, license fees, and other fees associated with transferring ownership. Check the deductible against your policy’s declarations page.</p>
          <p>Now look for any additional deductions. Suppose the report takes off $750 for “interior condition.” Ask what damage the adjuster observed and how the insurer calculated the $750 deduction. If you have photographs of the seats from before the crash, keep them with your valuation report.</p>
          <p>Nevada requires documentation of the vehicle’s condition to support any departure from the calculated valuation. Deductions must be measurable, discernible, itemized, specified as to amount, and appropriate in amount. The insurer must document the basis for the settlement in its claim file and fully disclose that basis to you in writing. <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(2)</a>.</p>
          <h2>What If My Insurer Won’t Correct the Valuation?</h2>
          <p>Compare your insurer’s response with the original report. In the SUV example, check whether the revised report uses the corrected mileage and whether the $750 deduction changed. Keep both versions so you can identify any remaining discrepancies. Ask the insurer to explain its settlement calculation and any disputed deductions in writing.</p>
          <p>If you cannot resolve the issue directly with the insurance company, the <a href="https://doi.nv.gov/Consumers/File_A_Complaint/">Nevada Division of Insurance</a> accepts consumer complaints online. Its Consumer Services Section can review insurance-related concerns and work with consumers and insurers to try to resolve them. It also cautions that it may not be able to pursue a complaint if an attorney already represents you or a legal action is pending over the issue.</p>
          <p>If you were also injured in the crash and the insurer has asked you to sign a release, bring the release and the written settlement offer to your consultation. Call the Law Offices of Saggese &amp; Associates at <strong><a href="tel:+17027788883">(702) 778-8883</a></strong> to speak with a Las Vegas car accident lawyer <Link className="break-words" href="/practice/car-accidents">https://www.maxlawnv.com/practice/car-accidents</Link>).</p>
        </div>
      </article>
    </>
  )
}
