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

  async create(dto: CreateHabitDto): Promise<Habit> {
    const { data, error } = await supabase
      .from("habits")
      .insert(dto)
      .select()
      .single();
    if (error) throw error;
    return data ?? [];
  },

  async update(id: string, dto: CreateHabitDto): Promise<Habit> {
    const { data, error } = await supabase
      .from("habits")
      .update(dto)
      .eq("id", id)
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
