import type { CreateHabitDto, HabitFormValues } from "../model/types";

export function mapHabitFormToDto(values: HabitFormValues): CreateHabitDto {
  return {
    title: values.title,
  };
}
