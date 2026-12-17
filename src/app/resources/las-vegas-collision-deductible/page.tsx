import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, collisionDeductibleGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = collisionDeductibleGuide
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

export default function CollisionDeductiblePage() {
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
          <p>If you paid a collision deductible even though another driver caused the crash, you may be able to get some or all of that money back. Ask your own insurance company to include your deductible in any subrogation demand it makes against the responsible party. Under Nevada law, your insurer must include your deductible in its subrogation demand if you request it. How much you get back depends on how much your insurer recovers. <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(5)</a>. Never give a recorded or written statement to the at-fault party’s insurance company. The request below goes to your own insurer.</p>
          <h2>Why Did I Have to Pay the Body Shop If the Other Driver Was at Fault?</h2>
          <p>Suppose you&apos;re stopped at a red light on Charleston Boulevard in Las Vegas when another driver rear-ends you. You use your own collision coverage to get your car repaired. The shop&apos;s final bill is $5,000. Your insurer pays $4,000, and the shop asks you for the remaining $1,000 when you pick up your car.</p>
          <p>Check the collision deductible on your policy&apos;s declarations page. If it&apos;s $1,000, that explains the balance. Your deductible is the amount you must pay out of pocket toward a covered repair before your collision insurance pays the remaining covered cost.</p>
          <p>Paying your deductible tells you how the repair bill was divided between you and your insurer. It does not determine who caused the accident or prevent you from seeking reimbursement from the responsible party.</p>
          <p>Nevada Division of Insurance, <a href="https://doi.nv.gov/Consumers/Automobile-Insurance/">Automobile Insurance</a>.</p>
          <h2>What Should I Ask My Insurance Company?</h2>
          <p>After paying for repairs, your insurer may try to recover the money it paid from the responsible party. That process is called subrogation.</p>
          <p>In the Charleston Boulevard example, your insurer paid $4,000, and you paid the remaining $1,000. The total repair bill was $5,000. The important question is whether your insurer is including the full $5,000 in its subrogation demand or seeking reimbursement for only the $4,000 it paid.</p>
          <p>Send your own adjuster the claim number and a copy of the receipt showing your $1,000 payment. You can use this wording in an email to your insurer:</p>
          <blockquote className="border-l-2 border-[#d4af37] pl-5">Please include my $1,000 collision deductible in any subrogation demand for this claim. If you&apos;ve already sent a demand, please confirm whether it included my deductible. If it didn&apos;t, please add it. Also, please let me know when any recovery is received and how much of that recovery will be reimbursed to me.</blockquote>
          <h2>Why Did I Get Only $600 of My $1,000 Deductible Back?</h2>
          <p>Suppose your insurer seeks reimbursement for the full $5,000 repair bill but collects only $3,000. Nevada requires your insurer to share that recovery proportionately with you unless you have already recovered your deductible another way. <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(5)</a>.</p>
          <p>In this example, you paid 20% of the repair bill ($1,000 of $5,000). Your proportional share of the $3,000 recovery is therefore 20%, or $600.</p>
          <p>If your insurer recovered the full $5,000, you would generally receive your entire $1,000 deductible back, subject to any expense deduction permitted under Nevada law.</p>
          <p>If your reimbursement check is smaller than you expected, ask your insurer for the total amount it recovered, the percentage used to calculate your share, and an explanation of any expenses deducted.</p>
          <p>Nevada also limits the expenses an insurer may deduct from your deductible recovery. An insurer cannot deduct expenses unless it retained an outside attorney to collect the recovery. Even then, the deduction cannot exceed your proportional share of the allocated loss adjustment expense. <a href="https://www.leg.state.nv.us/nac/NAC-686A.html#NAC686ASec680">NAC 686A.680(5)</a>.</p>
          <p>If you were also injured in the accident and received a release or settlement offer, have an attorney review those documents before signing. A release may affect your ability to pursue additional compensation for your injuries or other losses. Call the Law Offices of Saggese &amp; Associates at <strong><a href="tel:+17027788883">(702) 778-8883</a></strong> to speak with a <Link href="/practice/car-accidents">Las Vegas car accident lawyer</Link>.</p>
        </div>
      </article>
    </>
  )
}
