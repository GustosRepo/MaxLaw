import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FIRM_NAME, FIRM_PHONE_DISPLAY, FIRM_PHONE_E164, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, carAccidentMedicalBillsGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, description, date, dateLabel } = carAccidentMedicalBillsGuide
const canonical = `${SITE_URL}${path}`
const diagram = {
  src: '/content/medical-bill-and-explanation-of-benefits.webp',
  width: 1200,
  height: 680,
  alt: 'Compare a provider bill and explanation of benefits for the same provider and visit date. Call the billing office if the balances differ.',
}
const diagramUrl = `${SITE_URL}${diagram.src}`
const linkClass = 'text-[#f1d47f] underline underline-offset-4 hover:text-white'
const autoCoverageGuide = 'https://doi.nv.gov/Consumers/Automobile_Insurance/Automobile_Insurance/'
const umcBillingGuide = 'https://www.umcsn.com/patients-visitors/patient-information/billing-insurance'
const autoCoverageStatute = 'https://www.leg.state.nv.us/NRS/NRS-687B.html#NRS687BSec145'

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
    images: [{ url: diagramUrl, width: diagram.width, height: diagram.height, alt: diagram.alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [diagramUrl] },
}

const articleData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${canonical}#article`,
  mainEntityOfPage: canonical,
  url: canonical,
  headline: title,
  description,
  image: diagramUrl,
  publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: FIRM_NAME, url: SITE_URL },
}

export default function CarAccidentMedicalBillsPage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Resources', href: RESOURCES_PATH },
        { name: 'Medical Bills After a Car Accident', href: path },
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

        <div className="space-y-8 text-lg leading-relaxed text-white/85 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_section]:space-y-3">
          <p>
            While a Nevada car accident claim is pending, treatment bills may be paid through health insurance, medical payments coverage on an auto policy, or a payment arrangement with the provider. You may owe part of the bill yourself. The driver who caused your injuries may be liable for damages under Nevada law, and the driver’s liability insurer may still be investigating when the bills arrive.{' '}
            <a href="https://www.leg.state.nv.us/NRS/NRS-041.html#NRS041Sec130" className={linkClass}>NRS 41.130</a>{' · '}
            <a href={autoCoverageGuide} className={linkClass}>Nevada Division of Insurance auto coverage guide</a>
          </p>

          <section>
            <h2>Start with the bill in front of you</h2>
            <p>Call the number on the statement. Ask which visit the bill covers, who received the insurance claim and what the billing office says you owe today. If the office submitted a claim, ask for the claim number and date it was sent. If the insurer denied it, ask for the written reason and who can supply any missing information.</p>
            <p>
              Ask for an itemized statement. If your health plan processed the claim, match the provider and service date on the bill to the plan’s explanation of benefits (EOB). The EOB shows how the plan processed the charges and what it assigned to you. If the amounts differ, ask the billing office to confirm whether it recorded the insurance payment, adjustments and any payments you made.{' '}
              <a href="https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/guides-resources/read-explanation-benefits" className={linkClass}>CMS guide to reading an EOB</a>
            </p>
            <figure>
              <Image
                src={diagram.src}
                width={diagram.width}
                height={diagram.height}
                alt={diagram.alt}
                sizes="(min-width: 832px) 768px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)"
                className="h-auto w-full rounded-xl"
              />
            </figure>
            <p>
              One emergency visit can generate separate accounts. University Medical Center of Southern Nevada (UMC) tells patients that doctors may bill separately from the hospital. If your plan shows it processed the hospital claim, use the doctor’s billing number to check the doctor’s statement. Keep one entry per account with the service date, provider balance, insurer response and next follow-up. If you continued treatment after returning home from Las Vegas, keep those accounts in the same list.{' '}
              <a href={umcBillingGuide} className={linkClass}>UMC billing and insurance</a>
            </p>
          </section>

          <section>
            <h2>Check which insurance may pay</h2>
            <h3 className="text-xl font-semibold text-white">Health insurance and Nevada hospital bills</h3>
            <p>Ask your provider and health plan how to submit the accident-related charges and whether either needs details about other coverage. Check the plan’s response for what it covered and any deductible, copay or coinsurance it says you owe.</p>
            <p>
              Nevada limits what a hospital can collect while certain claims are pending. If the person responsible for the bill has health insurance or may qualify for a public program that could pay the hospital bill in whole or in part, the hospital generally must submit the bill and wait for the insurer or program to make a payment determination before pursuing collection. The statute makes an exception for copayments and deductibles. If the hospital is asking you to pay the full bill, ask whether it submitted the claim and what decision it received.{' '}
              <a href="https://www.leg.state.nv.us/NRS/NRS-449A.html#NRS449ASec159" className={linkClass}>NRS 449A.159(1)</a>
            </p>

            <h3 className="pt-3 text-xl font-semibold text-white">Medical payments coverage (MedPay)</h3>
            <p>
              Nevada requires auto insurers doing business in the state to offer people insured under a passenger-car or motorcycle policy the option to buy at least $1,000 in coverage for reasonable and necessary crash-related medical expenses. If your policy includes MedPay, it can pay qualifying expenses regardless of fault. Check the policy in effect on the crash date. Ask your insurer who is covered, how much coverage remains and what documents it needs to process a bill.{' '}
              <a href={autoCoverageStatute} className={linkClass}>NRS 687B.145(3)</a>{' · '}
              <a href={autoCoverageGuide} className={linkClass}>Nevada Division of Insurance auto coverage guide</a>
            </p>

            <h3 className="pt-3 text-xl font-semibold text-white">Uninsured or underinsured motorist coverage (UM/UIM)</h3>
            <p>
              If the other driver has no insurance or carries too little, check your policy for UM/UIM coverage. Nevada generally requires insurers to offer UM/UIM on passenger-car and motorcycle policies. Its separate uninsured-vehicle coverage statute allows a named insured to reject that coverage in writing on the insurer’s form. A UM/UIM claim depends on your coverage and what you are legally entitled to recover. Keep following up on your bills while the claim is being evaluated.{' '}
              <a href={autoCoverageStatute} className={linkClass}>NRS 687B.145(2), (5)</a>{' · '}
              <a href="https://www.leg.state.nv.us/NRS/NRS-690B.html#NRS690BSec020" className={linkClass}>NRS 690B.020</a>{' · '}
              <Link href="/practice/underinsured-and-uninsured-accidents" className={linkClass}>Max Law’s UM/UIM guide</Link>
            </p>
          </section>

          <section>
            <h2>If you’re uninsured or can’t afford the balance</h2>
            <p>
              Ask the billing office about financial assistance and payment plans. UMC lists discounts for uninsured Clark County residents who qualify. If a doctor billed you separately, ask that office which assistance or payment terms it offers for its account.{' '}
              <a href={umcBillingGuide} className={linkClass}>UMC billing and insurance</a>
            </p>
            <p>If a provider offers to wait for payment from a future settlement, ask for the terms in writing. Find out what you would owe if the claim ends without a recovery or the recovery falls short of the balance.</p>
          </section>

          <section>
            <h2>If you receive a collection notice</h2>
            <p>
              For medical debt incurred on or after January 1, 2026, Nevada requires health care entities covered by NRS 439B.2841 to give patients an itemized statement with billing codes and contact information for someone who can discuss and adjust the balance before taking or authorizing collection action. Small practitioner group practices as defined by Nevada law are exempt from this section.{' '}
              <a href="https://www.leg.state.nv.us/NRS/NRS-439B.html#NRS439BSec2841" className={linkClass}>NRS 439B.2841(1), (7)</a>{' · '}
              <a href="https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB343_EN.pdf" className={linkClass}>2025 Assembly Bill 343, §§ 26 and 28</a>
            </p>
            <p>Keep a copy of the notice and check any response deadline. Ask for the itemized balance and the status of any insurance claim. If you have an injury attorney, send them the notice and any EOB or proof of payment so they can see which amount is in dispute.</p>
          </section>

          <section>
            <h2>If someone asks for repayment after a settlement</h2>
            <p>
              Medicare can make a conditional payment for covered treatment when a responsible primary payer does not pay promptly. Medicare can recover those payments after a settlement, judgment, award or other qualifying payment. If you have Medicare and a pending liability case, CMS directs you to report it to the Benefits Coordination &amp; Recovery Center.{' '}
              <a href="https://www.cms.gov/medicare/coordination-benefits-recovery/beneficiary-services/recovery-process" className={linkClass}>CMS Medicare recovery guidance</a>{' · '}
              <a href="https://www.cms.gov/medicare/coordination-benefits-recovery/attorney-services/conditional-payment-information" className={linkClass}>CMS conditional-payment guidance</a>
            </p>
            <p>
              Keep any reimbursement request or hospital lien notice with your billing records. Ask which payments or charges it covers and give a copy to your attorney before you sign a settlement.{' '}
              <Link href="/practice/insurance-settlements-and-checks" className={linkClass}>Max Law’s insurance settlement guide</Link>
            </p>
          </section>

          <section className="border-t border-white/10 pt-6">
            <h2>Talk with Max Law about your medical bills</h2>
            <p>
              Bring the bills, insurance responses and payment records you have. {FIRM_NAME} can discuss how those records and available insurance may affect your <Link href="/practice/car-accidents" className={linkClass}>Nevada car accident claim</Link>.
            </p>
            <p><Link href="/contact" className={linkClass}>Request a free consultation</Link> or call <a href={`tel:${FIRM_PHONE_E164}`} className={linkClass}>{FIRM_PHONE_DISPLAY}</a>.</p>
            <p className="text-sm text-white/65">General information only. Your options depend on your coverage, billing agreements and circumstances.</p>
          </section>
        </div>
      </article>
    </>
  )
}
