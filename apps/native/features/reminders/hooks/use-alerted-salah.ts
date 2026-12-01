import { alertedSalah } from "@alrisali/domain/reminders";
import type { Salah } from "@alrisali/domain/reminders";
import { DEFAULT_CALCULATION_METHOD } from "@alrisali/domain/shared";

import { useBelieverSettings } from "@/shared/lib/believer-settings";

/**
 * The Salah that get alerts under the Believer's Calculation Method: a Shia
 * timetable joins Asr and Isha with Dhuhr and Maghrib, so they have none.
 */
export const useAlertedSalah = (): readonly Salah[] => {
  const { data: believer } = useBelieverSettings();
  return alertedSalah(
    believer?.calculationMethod ?? DEFAULT_CALCULATION_METHOD
  );
};
