import { supabase } from "@/shared/api/supabase/client";
import { formatDateISO } from "@/shared/lib/date";
import type { HabitCompletion } from "../model/types";

export const habitCompletionApi = {
  async getSince(since: Date): Promise<HabitCompletion[]> {
    const { data, error } = await supabase
      .from("habit_completions")
      .select("*")
      .gte("date", formatDateISO(since));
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
    return data;
  },
};
