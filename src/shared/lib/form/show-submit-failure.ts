import { message, type FormInstance } from "antd";

export type SubmitFailure = {
  ok: false;
  fieldErrors?: Partial<Record<string, string>>;
  error?: string;
};

export function showSubmitFailure(form: FormInstance, failure: SubmitFailure) {
  if (failure.fieldErrors) {
    form.setFields(
      Object.entries(failure.fieldErrors).map(([name, error]) => ({
        name,
        errors: error ? [error] : [],
      })),
    );
    return;
  }
  message.error(failure.error ?? "Не удалось сохранить");
}
