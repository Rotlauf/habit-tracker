import { supabase } from "@/shared/api/supabase/client";
import type { Expense, CreateExpenseDto } from "../model/types";

export const expenseApi = {
  async getAll(): Promise<Expense[]> {
    const { data, error } = await supabase
      .from("expenses")
      .select("*")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data ?? [];
  },

  async create(dto: CreateExpenseDto): Promise<Expense> {
    const { data, error } = await supabase
      .from("expenses")
      .insert(dto)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async remove(id: string): Promise<void> {
    const { error } = await supabase.from("expenses").delete().eq("id", id);

    if (error) throw error;
  },

  async update(id: string, dto: CreateExpenseDto): Promise<Expense> {
    const { data, error } = await supabase
      .from("expenses")
      .update(dto)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
