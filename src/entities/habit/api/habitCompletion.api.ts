import { supabase } from "@/shared/api/supabase/client";
import type { HabitCompletion } from "../model/types";
import { formatDateISO, type WeekRange } from "../lib/week-range";

export const habitCompletionApi = {
  async getSince(since: Date): Promise<HabitCompletion[]> {
    const { data, error } = await supabase
      .from("habit_completions")
      .select("*")
      .gte("date", formatDateISO(since));
    if (error) throw error;
    return data ?? [];
  },

  async getAll(weekRange: WeekRange): Promise<HabitCompletion[]> {
    const { data, error } = await supabase
      .from("habit_completions")
      .select("*")
      .gte("date", formatDateISO(weekRange.startDate))
      .lte("date", formatDateISO(weekRange.endDate));
    if (error) throw error;
    return data ?? [];
  },

  async upsert(
    habitId: string,
    date: string,
    status: "done" | "missed",
  ): Promise<HabitCompletion> {
    const { data, error } = await supabase
      .from("habit_completions")
      .upsert(
        { habit_id: habitId, date, status },
        { onConflict: "habit_id,date" },
      )
      .select()
      .single();
    if (error) throw error;
    return data ?? null;
  },
};
