"use client";

import { useEffect } from "react";
import {
  trackEvent,
  type AnalyticsEventName,
  type AnalyticsParams,
} from "@/lib/analytics";

export function PageViewTracker({
  event,
  params,
}: {
  event: AnalyticsEventName;
  params?: AnalyticsParams;
}) {
  useEffect(() => {
    trackEvent(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);

  return null;
}
