import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, lostWagesGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, description, date, dateLabel } = lostWagesGuide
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
  description,
  publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: FIRM_NAME, url: SITE_URL },
}

export default function LostWagesPage() {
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
          <p>If a car accident injury caused you to miss work, start with three records: the schedule showing when you were supposed to work, the pay stub showing what you actually earned, and a dated record explaining why you missed those hours. Together, these records help establish how much income you lost because of the accident.</p>
          <p>If an accident injury kept you from working, you may seek compensation for lost earnings as part of your personal injury claim. In Silver State Disposal Co. v. Shelley, the Nevada Supreme Court addressed the recovery of lost wages and future lost wages, also known as reduced earning capacity, in connection with a personal injury verdict. [1] The State Bar of Nevada&#x27;s 2018 model civil jury instructions also identify lost earnings from the date of an accident to the present as a recoverable category of damages. [2]</p>
          <h2>What if your manager already reassigned your shift?</h2>
          <p>Say you were scheduled for an eight-hour Friday shift at a Las Vegas hotel. After you called out because of your injuries, your manager reassigned the shift, and the scheduling app now shows your coworker&#x27;s name. Save any earlier schedule, shift reminder, or message about the reassignment. Ask your manager to confirm the original hours and how many hours you actually worked. Payroll records can establish your hourly rate and whether you received any sick or vacation pay during that period.</p>
          <p>Keep your request simple: &quot;Could you confirm which shifts I was scheduled for from November 12 through 18, the hours I worked, my rate, and any paid leave used?&quot;</p>
          <p>Your employer can help document your scheduled hours and earnings. You should also keep medical records, treatment notes, or work restrictions that explain how your injuries affected your ability to perform your job. These records help connect the time you missed to the injuries sustained in the accident.</p>
          <h2>How do you document a partial shift or lost tips?</h2>
          <p>Suppose you missed one eight-hour shift at $20 an hour, then worked only four hours of your next scheduled eight-hour shift. That amounts to 12 missed hours, or $240 in scheduled base pay, before accounting for any paid leave or additional compensation. Record both dates and the hours missed. If payroll shows that you used four hours of sick leave, keep that information separate so the pay stub and your lost-wage calculation can be reviewed together.</p>
          <p>If tips make up a significant part of your income, gather your tip reports and pay stubs for comparable shifts. A Friday dinner shift and a Tuesday lunch shift may produce very different totals. Use records from comparable days and shifts when estimating lost tips. Clearly identify any estimated amounts and keep them separate from documented base pay. If reported tips are already included in your payroll records, make sure you do not count them twice.</p>
          <h2>What if you work for yourself?</h2>
          <p>If you are self-employed, documenting lost income may require additional records. For a canceled job, keep the booking confirmation, agreed price, cancellation message, and any replacement date. A job you completed two weeks later presents a different financial loss from one the customer canceled and gave to someone else.</p>
          <p>Keep invoices, payment records, business bank statements, tax returns, and profit-and-loss statements that help establish your usual income. Also identify expenses you avoided when a job fell through. An invoice may show what you expected to charge, but your records should help establish the income you actually lost after accounting for expenses and any replacement work.</p>
          <p>If your hours are still reduced, continue documenting the changes after each pay period. Keep copies of your schedules, pay stubs, employer communications, and medical work restrictions.</p>
          <p>If you were injured in a Las Vegas car accident and your paychecks have changed, bring a recent pay stub, your shift log, and any work restrictions to a consultation. To request a free consultation with The Law Offices of Saggese &amp; Associates, call <a href="tel:+17027788883">(702) 778-8883</a>.</p>
          <p>This article provides general information and is not legal advice. An attorney can advise you about the evidence and damages involved in your individual claim.</p>
          <h2>Sources</h2>
          <p><a href="https://law.justia.com/cases/nevada/supreme-court/1989/19402-1.html">[1] Silver State Disposal Co. v. Shelley, 105 Nev. 309, 774 P.2d 1044 (1989).</a></p>
          <p><a href="https://ag.nv.gov/uploadedfiles/agnvgov/content/issues/09292021_nv-jury-instructions-civil-2018-pdf-version.pdf#page=81">[2] State Bar of Nevada, Nevada Jury Instructions: Civil (2018 ed.), Instruction 5.1, &quot;Measure of Damages,&quot; item 2, p. 81.</a></p>
        </div>
      </article>
    </>
  )
}
