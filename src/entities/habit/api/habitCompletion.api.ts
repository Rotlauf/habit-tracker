import { supabase } from "@/shared/api/supabase/client";
import type { HabitCompletion } from "../model/types";
import type { WeekRange } from "../lib/week-range";

export const habitCompletionApi = {
  async getAll(weekRange: WeekRange): Promise<HabitCompletion[]> {
    const { data, error } = await supabase
      .from("habit_completions")
      .select("*")
      .gte("date", weekRange.startDate.toISOString())
      .lte("date", weekRange.endDate.toISOString());
    if (error) throw error;
    return data ?? [];
  },
};
