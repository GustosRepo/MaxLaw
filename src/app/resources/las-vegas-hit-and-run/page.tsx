import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, hitAndRunGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, description, date, dateLabel } = hitAndRunGuide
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

export default function HitAndRunPage() {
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
          <p>If another driver hits you and leaves, move to a safe location near the crash scene if you can do so without creating an additional hazard. Call 911 if anyone is injured, traffic is obstructed, or the scene is dangerous. Tell the dispatcher that the other driver left, provide your location, and state which direction the vehicle went if you saw it. Follow the dispatcher’s instructions.</p>
          <p>A driver involved in a crash on a highway or other premises to which the public has access that results in injury, death, or damage to a vehicle or other property attended by a person must provide identifying information and the vehicle’s registration number, exhibit a driver’s license upon request if available, provide the required information to an investigating officer, and render reasonable assistance to anyone injured. Nev. Rev. Stat. § 484E.030 (2025).</p>
          <h2>Who takes a hit-and-run report in Las Vegas?</h2>
          <p>For nonemergency assistance in Las Vegas Metropolitan Police Department (LVMPD) territory, contact LVMPD at 311 or (702) 828-3111. LVMPD does not accept traffic-collision or hit-and-run vehicle-damage reports through its general online citizen reporting system. Traffic collision reports can be filed at an LVMPD Area Command or the Records and Fingerprint Bureau. For a freeway crash, LVMPD directs callers to Nevada State Police. For crashes within Henderson, North Las Vegas, or Boulder City, contact the appropriate city police department. Ask which agency is handling the crash and write down its event or report number.</p>
          <p>When no officer is present, Nevada law requires a driver involved in a crash resulting in injury or death, or a crash occurring on a highway, to report the crash promptly to the nearest police authority or Nevada State Police after fulfilling the driver&#x27;s other applicable duties at the scene insofar as possible. Those duties include providing identifying information and rendering reasonable assistance to an injured person. Nev. Rev. Stat. § 484E.030 (2025).</p>
          <p>A separate Nevada Department of Motor Vehicles (DMV) crash report, commonly submitted on Form SR-1, is generally required when a crash occurs on a highway or other premises open to the public and results in bodily injury, death, or apparent total damage of at least $750 to any vehicle or other property. The report must be submitted to the DMV within 10 days after the crash. If a motor vehicle was damaged, the filing must include a qualifying repair estimate or total-loss statement. Nev. Rev. Stat. § 484E.070 (2025).</p>
          <p>The DMV&#x27;s regulations also require the person filing the report to submit proof of insurance that was in effect on the crash date. When applicable, the filing must include the required damage statement and, if the person submitting the report was injured, a physician&#x27;s statement concerning the injury. Except where Nevada law provides otherwise, the DMV will not accept a report received more than 10 days after the crash. Nev. Admin. Code § 484E.070 (2025).</p>
          <p>An SR-1 report generally is not required when a peace officer investigated the crash and the officer&#x27;s report contains the required insurance information for each involved person, including the insurer&#x27;s name and address, policy number, and coverage dates. Nevada law also addresses circumstances in which physical incapacity prevents a driver from filing and may place a reporting obligation on the vehicle&#x27;s owner. Because a hit-and-run investigation may not identify the fleeing driver or that driver&#x27;s insurance information, do not assume that an officer&#x27;s response automatically eliminates the SR-1 requirement. Contact the DMV promptly if required information is unavailable. Nev. Rev. Stat. § 484E.070 (2025).</p>
          <p>Once the investigating agency assigns an event or report number, keep it with your other crash records. You can use the number when following up with the agency, requesting a report, or communicating with your insurer.</p>
          <h2>What if you only saw part of the license plate?</h2>
          <p>Give police every license-plate character you saw, along with the vehicle&#x27;s color, approximate year, make or model if known, body style, visible damage, distinctive markings, and direction of travel. Clearly identify any detail you are unsure about rather than presenting it as certain.</p>
          <p>At an intersection, record the cross streets, traffic-signal phase if remembered, and the direction each vehicle was traveling. On a freeway, identify the route, direction of travel, nearest exit, and approximate mile marker if known. Note the approximate time of the crash.</p>
          <p>If a witness saw the other vehicle or driver, ask for the witness&#x27;s name and contact information. Do not pressure the witness to reach a conclusion about fault. Tell the investigating officer what the witness may have observed and provide the witness&#x27;s contact information.</p>
          <h2>Where can you look for video of the crash?</h2>
          <p>Traffic cameras operated by transportation agencies and traffic-management systems are often used for live traffic monitoring. Do not assume that a camera recorded or preserved footage of your crash. Contact the appropriate agency promptly to ask whether footage exists and whether it can be preserved.</p>
          <p>If you have a dashcam, save the original recording, including the minutes before and after the impact. Avoid editing, compressing, or overwriting the original file. Preserve a separate copy and note the device&#x27;s displayed date and time, particularly if its clock may have been inaccurate.</p>
          <p>Nearby businesses, residences, parking garages, buses, or other vehicles may have cameras facing the roadway. Ask the owner or operator promptly to preserve any footage from the date, approximate time, and location of the crash. Video systems may overwrite recordings after a short period. Provide the camera&#x27;s location and your event or report number to the investigating agency so that an officer can follow up.</p>
          <p>If it is safe, photograph your vehicle before repairs. Take close-up photographs of impact damage, paint transfer, debris, and tire marks, as well as wider photographs showing the vehicle&#x27;s position and surrounding roadway. Preserve damaged parts and repair documentation when reasonably possible.</p>
          <h2>Can your insurance help if police never find the driver?</h2>
          <p>Notify your insurer promptly and ask about all notice deadlines, cooperation requirements, and documents required under your policy. Nevada automobile liability policies generally must include uninsured-vehicle coverage for insured persons legally entitled to recover damages for bodily injury, sickness, disease, or death caused by an uninsured or hit-and-run vehicle, unless the named insured rejected that coverage in writing. Uninsured-vehicle coverage concerns bodily injury and does not, by itself, establish coverage for damage to your car. Nev. Rev. Stat. § 690B.020 (2021).</p>
          <p>When the owner or driver of the other vehicle is unknown or cannot be located after reasonable diligence, Nevada&#x27;s statutory conditions include the following:</p>
          <ul>
            <li>The unknown owner or operator cannot be identified after reasonable diligence.</li>
            <li>The claimant&#x27;s bodily injury or death must result from physical contact between the unidentified vehicle and the named insured, the person claiming coverage, or a vehicle occupied by either person.</li>
            <li>The crash must be reported within the time required by Nevada law to the city police department, the county sheriff when the crash occurs in an unincorporated area, or Nevada State Police, as applicable.</li>
            <li>The claimant must otherwise satisfy the insurance policy&#x27;s terms and establish a legal right to recover damages from the unidentified driver.</li>
          </ul>
          <p>Nev. Rev. Stat. § 690B.020(3)(f) (2021).</p>
          <p>The Nevada Supreme Court has explained that the statutory physical-contact requirement applies to claims involving an unidentified or hit-and-run vehicle. It does not impose a universal physical-contact requirement on every uninsured-motorist claim involving an identified uninsured vehicle. Estate of LoMastro v. American Family Insurance Group, 124 Nev. 1060, 1075 (2008).</p>
          <p>Physical contact should not be assumed merely because an unidentified vehicle allegedly created a road hazard. In one Nevada Supreme Court case, the requirement was not satisfied when a driver lost control after encountering a long patch of an oil-like substance already present on Interstate 15 and could not establish the required contact with an unidentified vehicle. Kern v. Nevada Insurance Guaranty Association, 109 Nev. 752, 754 (1993). The court&#x27;s analysis also discussed decisions involving collisions with detached vehicle parts and the need for evidence connecting the part and the unidentified vehicle through an unbroken chain of events. Id. at 756.</p>
          <p>If an unidentified vehicle forced you to swerve without making contact, that fact alone may not satisfy Nevada&#x27;s physical-contact requirement for a hit-and-run uninsured-motorist claim. If the unidentified vehicle struck another vehicle or object that then struck you or your vehicle, coverage will depend on the precise sequence of contact, the available evidence, the statute, and the policy language. Report the entire sequence accurately, identify all intermediate vehicles or objects, and preserve video, photographs, witness information, and physical evidence. Do not characterize an indirect-contact event as covered until the facts and policy have been reviewed.</p>
          <p>For damage to your car, determine whether you purchased collision coverage and ask about the deductible. Collision coverage may apply regardless of whether the fleeing driver is identified, subject to the policy&#x27;s terms and exclusions. For medical expenses, ask whether your policy includes medical-payments coverage, often called MedPay. These coverages are policy-specific and should not be assumed to exist.</p>
          <p>Keep your police event or report number, insurance claim number, policy declarations, correspondence, medical records, bills, photographs, video, repair estimates, proof of lost income, and other crash-related records together. Do not dispose of damaged property or original recordings without first determining whether they may be needed as evidence.</p>
          <p>If you were injured and the other driver left, bring the report number, photographs or video, witness information, medical records, and your insurance declarations page to a consultation. The Law Offices of Saggese &amp; Associates can review your Las Vegas car-accident claim and help identify the reporting, evidence, and insurance-coverage issues that should be addressed. To request a consultation, call <a href="tel:+17027788883">(702) 778-8883</a>.</p>
        </div>
      </article>
    </>
  )
}
