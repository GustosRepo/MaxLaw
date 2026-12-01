import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FIRM_NAME, FIRM_PHONE_DISPLAY, FIRM_PHONE_E164, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, carAccidentReportGuide, truckAccidentEvidenceGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, description, date, dateLabel } = truckAccidentEvidenceGuide
const canonical = `${SITE_URL}${path}`
const leadImage = {
  src: '/content/las-vegas-truck-accident-evidence.webp',
  width: 1440,
  height: 811,
  alt: 'White semi-truck and trailer parked in front of desert mountains',
}
const socialImage = {
  url: `${SITE_URL}${leadImage.src}`,
  width: leadImage.width,
  height: leadImage.height,
  alt: leadImage.alt,
}
const imageSizes = '(min-width: 832px) 768px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)'
const linkClass = 'text-[#f1d47f] underline underline-offset-4 hover:text-white'
const tableClass = 'w-full border-collapse text-left text-sm leading-relaxed [&_td]:align-top [&_th]:align-top [&_td]:px-2 [&_th]:px-2 [&_td]:py-2.5 [&_th]:py-2.5 [&_tr]:border-b [&_tr]:border-white/15 sm:[&_td]:px-3 sm:[&_th]:px-3'
const driverLogsRule = 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-395/subpart-A/section-395.8'
const courtRules = 'https://www.leg.state.nv.us/CourtRules/NRCP.html'

export const metadata: Metadata = {
  title: { absolute: `${title} | Max Law` },
  description,
  authors: [],
  alternates: { canonical },
  openGraph: { type: 'article', title, description, url: canonical, siteName: FIRM_NAME, images: [socialImage] },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
}

const articleData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${canonical}#article`,
  mainEntityOfPage: canonical,
  url: canonical,
  headline: title,
  description,
  image: socialImage.url,
  datePublished: date,
  publisher: { '@type': 'Organization', '@id': BUSINESS_ID, name: FIRM_NAME, url: SITE_URL },
}

const evidenceRecords = [
  ['Driver logs and supporting trip records', 'Carrier, driver or service provider', 'Driving time, rest periods and trip sequence'],
  ['Dispatch messages and delivery information', 'Carrier, dispatcher or logistics provider', 'Instructions, schedules and the work being performed'],
  ['Electronic vehicle data', 'Vehicle owner, carrier or technology provider', 'Vehicle operation or a recorded driving event'],
  ['Maintenance, repair and inspection records', 'Carrier, repair shop or equipment owner', 'Reported defects, repairs and vehicle condition'],
  ['Loading records and photographs', 'Shipper, warehouse, loader or carrier', 'Cargo condition, loading and securement'],
  ['Video', 'Fleet operator, motorist, business or public agency', 'Vehicle movements and visible road conditions'],
  ['Driver qualification records', 'Carrier', 'Licensing and qualifications'],
]

const retentionRules = [
  {
    record: 'Duty-status records and required supporting documents',
    rule: '49 CFR 395.8(k)',
    href: driverLogsRule,
    period: 'At least six months after the carrier receives them.',
  },
  {
    record: 'Electronic logging device backup',
    rule: '49 CFR 395.22(i)',
    href: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-395/subpart-B/section-395.22',
    period: 'Six months on a separate device from the original records.',
  },
  {
    record: 'Required inspection, repair and maintenance records',
    rule: '49 CFR 396.3(b)–(c)',
    href: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.3',
    period: 'The rule specifies one year of retention and six months of retention after the vehicle leaves the carrier’s control. Carrier recordkeeping generally covers vehicles it controls for 30 consecutive days.',
  },
  {
    record: 'Accident register and required accident report copies',
    rule: '49 CFR 390.15(b)',
    href: 'https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-390/subpart-B/section-390.15',
    period: 'Three years after each covered accident.',
  },
]

export default function TruckAccidentEvidencePage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Resources', href: RESOURCES_PATH },
        { name: 'Truck Accident Evidence', href: path },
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
          <p>Save your original photos and video, write down the crash location and keep the police incident number and tow paperwork. If a business camera or the truck’s onboard systems may have captured information, tell your attorney where to look. The trucking company, a camera owner and a repair shop may each hold records that answer different questions about the crash.</p>

          <figure>
            <Image src={leadImage.src} width={leadImage.width} height={leadImage.height} alt={leadImage.alt} sizes={imageSizes} fetchPriority="high" loading="eager" className="h-auto w-full rounded-xl" />
            <figcaption className="mt-2 text-sm text-white/65">AI-generated illustration.</figcaption>
          </figure>

          <section>
            <h2>What you can save yourself</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li><strong>Crash details.</strong> Write down the date, approximate time, direction of travel and nearest exit or cross street. If the crash was on I-15, include the exit or mile marker if you know it. Save the incident number and responding agency’s name.</li>
              <li><strong>Vehicle identifiers.</strong> Keep full photos of the tractor and trailer if you already have them. A plate, unit number or U.S. Department of Transportation (USDOT) number may help identify the vehicle or carrier.</li>
              <li><strong>Original files and witness details.</strong> Save original dashcam clips and photos, along with witness names and contact details. Make a note of businesses whose cameras might have had a view of the crash.</li>
              <li><strong>Tow, repair and claim paperwork.</strong> Keep the tow receipt or storage address, repair estimates, insurance messages and treatment records. If a repair or disposal is already scheduled, tell your attorney so they can evaluate whether an inspection is needed.</li>
            </ul>
            <figure className="py-2">
              <Image src="/content/truck-accident-evidence-checklist.webp" width={1120} height={631} alt="Dashcam and memory card beside a folder and notebook" sizes={imageSizes} className="h-auto w-full rounded-xl" />
              <figcaption className="mt-2 text-sm text-white/65">AI-generated illustration of items you can use to save footage and organize crash records.</figcaption>
            </figure>
            <p>
              Search by USDOT number or company name in the Federal Motor Carrier Safety Administration’s free Company Snapshot. Save the result as a lead for identifying the carrier. The company’s role in the crash depends on what the investigation finds.{' '}
              <a href="https://safer.fmcsa.dot.gov/companysnapshot.aspx" className={linkClass}>FMCSA Company Snapshot</a>
            </p>
            <p>If you need a copy of the crash report, see <Link href={carAccidentReportGuide.path} className={linkClass}>how to request a Las Vegas crash report</Link>.</p>
          </section>

          <section>
            <h2 id="truck-records">Which records may be held by someone else?</h2>
            <p>The records that matter depend on what happened. A possible brake failure raises different questions from a lane-change dispute or a crash where fatigue may have played a role.</p>
            <table aria-labelledby="truck-records" className={tableClass}>
              <thead><tr><th scope="col">Evidence</th><th scope="col">Possible holder</th><th scope="col">What it may show</th></tr></thead>
              <tbody>
                {evidenceRecords.map(([record, holder, purpose]) => (
                  <tr key={record}><th scope="row">{record}</th><td>{holder}</td><td>{purpose}</td></tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2>Driver logs, vehicle event data and video</h2>
            <p>
              <strong>Electronic logging devices.</strong> An electronic logging device (ELD) records a driver’s duty status where federal rules require its use. Investigators can use the entries to check driving time and periods off duty. Whether a driver had to use an ELD depends on the trip and any applicable exceptions.{' '}
              <a href={driverLogsRule} className={linkClass}>49 CFR 395.8(a)</a>
            </p>
            <p>
              <strong>Truck event data.</strong> Depending on the equipment, a truck’s engine control module (ECM) may store data from a driving event. In a Kansas crash investigation, the National Transportation Safety Board used ECM data to estimate the truck’s speed at impact and roadway marks to assess where the driver took evasive action. An expert can help identify what equipment was installed and which data may be recoverable.{' '}
              <a href="https://www.ntsb.gov/investigations/pages/hwy16fh017.aspx" className={linkClass}>NTSB crash investigation</a>{' · '}
              <a href="https://www.nhtsa.gov/research-data/event-data-recorder" className={linkClass}>NHTSA event data recorder research</a>
            </p>
            <p>
              <strong>Cameras in the Las Vegas Valley.</strong> Nevada 511’s traffic-monitoring cameras provide live views and have no saved footage. If you spotted another possible camera, write down the business name or camera location and the time window to check. A nearby business, a passing driver or the truck’s fleet operator may have footage.{' '}
              <a href="https://www.nvroads.com/about/faq" className={linkClass}>Nevada 511 FAQ</a>
            </p>
          </section>

          <section>
            <h2 id="record-retention">How long must trucking records be kept?</h2>
            <p>
              Federal rules prescribe retention periods for specific records in covered operations. Nevada adopts federal motor-carrier safety rules with state-specific provisions. Which rules apply depends on the vehicle and trip.{' '}
              <a href="https://www.leg.state.nv.us/NAC/NAC-706.html#NAC706Sec2472" className={linkClass}>NAC 706.2472</a>
            </p>
            <table aria-labelledby="record-retention" className={tableClass}>
              <thead><tr><th scope="col" className="w-2/5">Record and rule</th><th scope="col">What the rule requires</th></tr></thead>
              <tbody>
                {retentionRules.map(({ record, rule, href, period }) => (
                  <tr key={rule}>
                    <th scope="row">{record}<br /><a href={href} className={`${linkClass} font-normal`}>{rule}</a></th>
                    <td>{period}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Ask about video and vehicle event data promptly. Availability depends on the system and its operator. A duty to preserve evidence for anticipated or ongoing litigation can apply separately from routine record retention.</p>
          </section>

          <section>
            <h2>How an attorney can request records</h2>
            <p>
              A preservation request asks the holder to keep specific evidence available. If an attorney needs to obtain records in a Nevada state-court case, Rule 34 governs requests to parties for documents, data or inspections, and Rule 45 governs subpoenas.{' '}
              <a href={courtRules} className={linkClass}>Nevada Rules of Civil Procedure 34 and 45</a>
            </p>
            <p>
              Nevada Rule 37(e) addresses electronic information that a party should have preserved for anticipated or ongoing litigation. If the information was lost because the party failed to take reasonable steps and discovery cannot restore or replace it, the court may order measures to address harm it finds another party suffered. The rule’s most serious remedies require a finding that the party intended to deprive another party of the information’s use.{' '}
              <a href={courtRules} className={linkClass}>Nevada Rule of Civil Procedure 37(e)</a>
            </p>
            <p>Tell your attorney what you believe is missing and why. Another copy, a witness account or a related record may help answer the same question.</p>
          </section>

          <section className="border-t border-white/10 pt-6">
            <h2>Talk with Max Law about your truck accident</h2>
            <p>Bring the records you have and a short list of possible cameras or record holders. {FIRM_NAME} can discuss what evidence may matter in your <Link href="/practice/truck-accidents" className={linkClass}>Las Vegas truck accident claim</Link>.</p>
            <p><Link href="/contact" className={linkClass}>Request a free consultation</Link> or call <a href={`tel:${FIRM_PHONE_E164}`} className={linkClass}>{FIRM_PHONE_DISPLAY}</a>.</p>
            <p className="text-sm text-white/65">General information only. Available evidence and applicable rules depend on the circumstances of the crash.</p>
          </section>
        </div>
      </article>
    </>
  )
}
