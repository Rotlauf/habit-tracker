import type { Rule } from "antd/es/form";
import { MAX_TITLE_LENGTH } from "../lib/consts";
export const habitRules = {
  title: [
    { required: true, whitespace: true, message: "Укажите название" },
    {
      max: MAX_TITLE_LENGTH,
      message: `Не больше ${MAX_TITLE_LENGTH} символов`,
    },
  ] satisfies Rule[],
};
