import { EXPENSE_CATEGORIES } from "@/entities/expense";
import {
  Button,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Space,
} from "antd";
import dayjs from "dayjs";
import styles from "./AddExpenseModal.module.scss";
import { addExpenseRules } from "../model/add-expense-rules";
import { useAddExpenseSubmit } from "../model/useAddExpenseSubmit";
import { MAX_DESCRIPTION_LENGTH } from "../lib/consts";
import type { AddExpenseFormValues } from "../model/add-expense-form.types";

export type AddExpenseModalProps = {
  open: boolean;
  onClose: () => void;
};

export const AddExpenseModal = ({ open, onClose }: AddExpenseModalProps) => {
  const { submit, submitting } = useAddExpenseSubmit(onClose);
  const [form] = Form.useForm<AddExpenseFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const onFinish = async (values: AddExpenseFormValues) => {
    await submit(values);
  };
  return (
    <Modal
      title="Новая трата"
      open={open}
      onCancel={onCloseForm}
      width={480}
      centered
      destroyOnHidden
      footer={
        <div className={styles.footer}>
          <Space size={16}>
            <Button onClick={onCloseForm}>Отмена</Button>
            <Button
              type="primary"
              loading={submitting}
              htmlType="submit"
              onClick={() => form.submit()}
            >
              Сохранить
            </Button>
          </Space>
        </div>
      }
    >
      <Form
        layout="vertical"
        requiredMark={false}
        className={styles.form}
        form={form}
        onFinish={onFinish}
        initialValues={{ date: dayjs() }}
      >
        <Form.Item label="Сумма" required>
          <div className={styles.amountField}>
            <Form.Item name="amount" noStyle rules={addExpenseRules.amount}>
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
          rules={addExpenseRules.category_id}
        >
          <Select
            placeholder="Выберите категорию"
            options={EXPENSE_CATEGORIES.map((category) => ({
              label: category.label,
              value: category.id,
            }))}
          />
        </Form.Item>

        <Form.Item label="Дата" name="date" rules={addExpenseRules.date}>
          <DatePicker style={{ width: "100%" }} format="DD.MM.YYYY" />
        </Form.Item>

        <Form.Item
          label="Комментарий (необязательно)"
          name="description"
          rules={addExpenseRules.description}
        >
          <Input.TextArea
            rows={3}
            placeholder="Например: обед с коллегами"
            maxLength={MAX_DESCRIPTION_LENGTH}
            showCount
            style={{ resize: "none" }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddExpenseModal;
