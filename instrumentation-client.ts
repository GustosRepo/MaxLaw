import * as Sentry from "@sentry/nextjs";
import { CONSENT_EVENT, CONSENT_KEY, getConsentChoice } from "./src/lib/consent";

const isProduction = process.env.NODE_ENV === "production";

let started = false;
function syncMonitoring() {
  if (!isProduction) return;
  if (getConsentChoice() !== "accepted") {
    if (started) void Sentry.close(0);
    return;
  }
  if (started) return;
  started = true;
  Sentry.init({
    dsn: "https://2b373f938c207b122845ae4fac7d180c@o4511536973545472.ingest.us.sentry.io/4511896211226624",

    enabled: isProduction,

    // Add optional integrations for additional features
    integrations: isProduction ? [Sentry.replayIntegration()] : [],

    // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
    tracesSampleRate: isProduction ? 1 : 0,
    // Enable logs to be sent to Sentry
    enableLogs: isProduction,

    // Define how likely Replay events are sampled.
    // This sets the sample rate to be 10%. You may want this to be 100% while
    // in development and sample at a lower rate in production
    replaysSessionSampleRate: isProduction ? 0.1 : 0,

    // Define how likely Replay events are sampled when an error occurs.
    replaysOnErrorSampleRate: isProduction ? 1.0 : 0,

    dataCollection: {
      // To disable sending user data and HTTP bodies, uncomment the lines below. For more info visit:
      // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#dataCollection
      // userInfo: false,
      // httpBodies: [],
    },
    beforeSend(event) {
      const exception = event.exception?.values?.[0];
      const value = exception?.value || "";
      const frames = exception?.stacktrace?.frames || [];
      const isApexChatFrame = frames.some((frame) => {
        const filename = frame.filename || "";
        return (
          filename.includes("apexchat.net") ||
          filename.includes("apex.live") ||
          filename.includes("vialivechat.com")
        );
      });

      if (value.includes("googleAnalyticsMeasurementId") && isApexChatFrame) {
        return null;
      }

      return event;
    },
  });
}

if (typeof window !== "undefined") {
  window.addEventListener(CONSENT_EVENT, syncMonitoring);
  window.addEventListener("storage", event => {
    if (event.key !== CONSENT_KEY && event.key !== null) return;
    if (started && getConsentChoice() !== "accepted") window.location.reload();
    else syncMonitoring();
  });
  syncMonitoring();
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
