import { Button, Form, Input, Space, type FormInstance } from "antd";
import styles from "./HabitForm.module.scss";
import type { HabitFormValues } from "../model/types";
import { MAX_TITLE_LENGTH } from "../model/constants";
import { habitRules } from "../model/habit-rules";

export type HabitFormProps = {
  form: FormInstance<HabitFormValues>;
  onFinish: (values: HabitFormValues) => void;
  isSubmitting: boolean;
  onCancel: () => void;
  initialValues?: HabitFormValues;
};

export const HabitForm = ({
  form,
  onFinish,
  isSubmitting,
  initialValues = { title: "" },
  onCancel,
}: HabitFormProps) => {
  return (
    <Form
      layout="vertical"
      requiredMark={false}
      className={styles.form}
      form={form}
      onFinish={onFinish}
      initialValues={initialValues}
    >
      <Form.Item label="Название" name="title" rules={habitRules.title}>
        <Input
          placeholder="Например: выпить 2 литра воды"
          maxLength={MAX_TITLE_LENGTH}
          showCount
          style={{ resize: "none" }}
        />
      </Form.Item>

      <div className={styles.footer}>
        <Space size={16}>
          <Button onClick={onCancel}>Отмена</Button>
          <Button type="primary" loading={isSubmitting} htmlType="submit">
            Сохранить
          </Button>
        </Space>
      </div>
    </Form>
  );
};
