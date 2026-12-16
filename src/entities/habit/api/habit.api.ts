import { supabase } from "@/shared/api/supabase/client";
import type { CreateHabitDto, Habit } from "../model/types";

export const habitApi = {
  async getAll(): Promise<Habit[]> {
    const { data, error } = await supabase
      .from("habits")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },

  async create(habit: CreateHabitDto): Promise<Habit> {
    const { data, error } = await supabase
      .from("habits")
      .insert(habit)
      .select()
      .single();
    if (error) throw error;
    return data ?? [];
  },

  async update(habit: Habit): Promise<Habit> {
    const { data, error } = await supabase
      .from("habits")
      .update(habit)
      .eq("id", habit.id)
      .select()
      .single();
    if (error) throw error;
    return data ?? [];
  },

  async remove(id: string): Promise<void> {
    const { error } = await supabase.from("habits").delete().eq("id", id);
    if (error) throw error;
  },
};
