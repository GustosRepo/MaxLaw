import Link from 'next/link'
import type { Metadata } from 'next'
import { FIRM_NAME, SITE_URL } from '@/lib/constants'
import { RESOURCES_PATH, crashCameraGuide } from '@/lib/resources'
import { BUSINESS_ID, serializeJsonLd } from '@/lib/structured-data'
import Breadcrumbs from '../../components/Breadcrumbs'

const { path, title, seoTitle, description, date, dateLabel } = crashCameraGuide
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

export default function CrashCameraPage() {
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
          <p>If you saw a camera above the intersection where you crashed, it makes sense to start there. However, Nevada 511 cannot provide footage from its traffic cameras, and the Regional Transportation Commission of Southern Nevada (RTC) says its traffic management center does not record footage from the video cameras that detect vehicles at traffic signals. If you need video of a collision, your best option may be contacting a nearby business or a witness who stopped at the scene. <a href="https://www.nvroads.com/about/faq">Nevada 511 camera FAQ</a> · <a href="https://www.rtcsnv.com/traffic-cams/about-traffic-management/">RTC guide to traffic signal cameras</a></p>
          <h2>Who Might Have Recorded the Crash?</h2>
          <p>Start with the specific detail you need to verify. For example, if you were driving east on Flamingo Road when a car pulled out of a shopping center, a camera over a shop entrance might show the vehicle leaving the driveway—even if the impact occurred off-camera. Provide the manager with the driveway location and your direction of travel so they can identify the correct camera.</p>
          <p>If another driver stopped, ask whether their dashcam was recording and whether they can save the full clip, including the approach to the intersection. If you have your own dashcam, save the recording immediately, as many devices automatically overwrite older files. If your car was towed with the camera inside, contact the tow yard to retrieve it.</p>
          <p>For freeway crashes, a private archive may have captured a public camera&apos;s live feed. Before paying for a download, check the date, time, and camera direction to confirm that it covers the relevant stretch of road. <a href="https://lasvegas.trafficcamarchive.com/support.html">Las Vegas traffic camera archive FAQ</a></p>
          <h2>What Should I Say When I Ask a Business to Save Video?</h2>
          <p>Contact the business as soon as possible and ask for the person in charge of security recordings. Provide a narrow time window for the incident. If you only know the approximate time, reference your phone&apos;s call or text logs from immediately after the crash to help narrow it down.</p>
          <p>You can adapt the following template for your request:</p>
          <blockquote className="border-l-2 border-[#d4af37] pl-4">I was involved in a crash on [date] at approximately [time] near your driveway on [street]. I was driving a [color and type of vehicle] traveling [direction]. Could you please save any footage facing that driveway from [start time] to [end time]? Please let me know who handles requests for a copy. You can reach me at [contact information].</blockquote>
          <p>A manager may agree to save the footage but require higher authorization before releasing it. Ask for the appropriate contact person and request written confirmation that the footage has been preserved for the specified time window. Keep a record of whom you spoke with and when. If the business indicates that the footage may be overwritten soon, share that information with your personal injury attorney immediately.</p>
          <h2>What Should I Keep If Someone Sends Me a Clip?</h2>
          <p>Save the original video file along with the email or message from the sender. Create a separate copy for viewing or editing so you preserve the original recording. If the camera&apos;s internal clock is incorrect, note the discrepancy—for example, by comparing the timestamp of your first post-crash phone call to the time shown in the video footage.</p>
          <p>Even if the camera missed the impact, document what it did capture, such as a vehicle entering or exiting the scene. Keep all witness contact information alongside the footage. Additionally, review the official police report to verify witness details and location notes. <Link href="/resources/las-vegas-car-accident-report">How to get a Las Vegas car accident report</Link></p>
          <p>If you were injured and liability is disputed, bring your saved footage, incident report number, and any correspondence from camera owners to your legal consultation. To discuss your case with the Law Offices of Saggese &amp; Associates, call <a href="tel:+17027788883">(702) 778-8883</a>. <Link href="/practice/car-accidents">Las Vegas car accident representation</Link></p>
        </div>
      </article>
    </>
  )
}
