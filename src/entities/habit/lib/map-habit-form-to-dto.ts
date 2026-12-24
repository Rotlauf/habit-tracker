import type { HabitFormValues, CreateHabitDto } from "../model/types";

export function mapHabitFormToDto(values: HabitFormValues): CreateHabitDto {
  return {
    title: values.title?.trim() ?? "",
  };
}
