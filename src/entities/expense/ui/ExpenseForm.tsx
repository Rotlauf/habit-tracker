import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  type FormInstance,
} from "antd";
import { MAX_DESCRIPTION_LENGTH } from "../model/constants";
import type { ExpenseFormValues } from "../model/expense-form.types";
import styles from "./ExpenseForm.module.scss";
import dayjs from "dayjs";
import { expenseRules } from "../model/expense-rules";
import { EXPENSE_CATEGORIES } from "../model/types";

export type ExpenseFormProps = {
  form: FormInstance<ExpenseFormValues>;
  onFinish: (values: ExpenseFormValues) => void;
  isSubmitting: boolean;
  onCancel: () => void;
  initialValues?: ExpenseFormValues;
};

export const ExpenseForm = ({
  form,
  onFinish,
  isSubmitting,
  initialValues = { date: dayjs() },
  onCancel,
}: ExpenseFormProps) => {
  return (
    <Form
      layout="vertical"
      requiredMark={false}
      className={styles.form}
      form={form}
      onFinish={onFinish}
      initialValues={initialValues}
    >
      <Form.Item label="Сумма" required>
        <div className={styles.amountField}>
          <Form.Item name="amount" noStyle rules={expenseRules.amount}>
            <InputNumber
              min={1}
              variant="borderless"
              controls={false}
              placeholder="Введите сумму"
              styles={{
                root: {
                  border: "none",
                  boxShadow: "none",
                  outline: "none",
                  background: "transparent",
                },
                input: {
                  boxShadow: "none",
                },
              }}
            />
          </Form.Item>
          <span className={styles.currency} aria-hidden>
            ₽
          </span>
        </div>
      </Form.Item>

      <Form.Item
        label="Категория"
        name="category_id"
        rules={expenseRules.category_id}
      >
        <Select
          placeholder="Выберите категорию"
          options={EXPENSE_CATEGORIES.map((category) => ({
            label: category.label,
            value: category.id,
          }))}
        />
      </Form.Item>

      <Form.Item label="Дата" name="date" rules={expenseRules.date}>
        <DatePicker style={{ width: "100%" }} format="DD.MM.YYYY" />
      </Form.Item>

      <Form.Item
        label="Комментарий (необязательно)"
        name="description"
        rules={expenseRules.description}
      >
        <Input.TextArea
          rows={3}
          placeholder="Например: обед с коллегами"
          maxLength={MAX_DESCRIPTION_LENGTH}
          showCount
          style={{ resize: "none" }}
        />
      </Form.Item>

      <div className={styles.footer}>
        <Space size={16}>
          <Button onClick={onCancel}>Отмена</Button>
          <Button
            type="primary"
            loading={isSubmitting}
            htmlType="submit"
            onClick={() => form.submit()}
          >
            Сохранить
          </Button>
        </Space>
      </div>
    </Form>
  );
};
