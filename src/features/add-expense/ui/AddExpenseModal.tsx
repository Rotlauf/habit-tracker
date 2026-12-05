import { Form, Modal } from "antd";
import { useAddExpenseSubmit } from "../model/useAddExpenseSubmit";
import type { ExpenseFormValues } from "@/entities/expense";
import { ExpenseForm } from "@/entities/expense/ui/ExpenseForm";

export type AddExpenseModalProps = {
  open: boolean;
  onClose: () => void;
};

export const AddExpenseModal = ({ open, onClose }: AddExpenseModalProps) => {
  const { submit, submitting } = useAddExpenseSubmit(onClose);
  const [form] = Form.useForm<ExpenseFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const onFinish = async (values: ExpenseFormValues) => {
    await submit(values);
    onCloseForm();
  };

  return (
    <Modal
      title="Новая трата"
      open={open}
      onCancel={onCloseForm}
      width={480}
      centered
      destroyOnHidden
      footer={null}
    >
      <ExpenseForm
        form={form}
        onFinish={onFinish}
        isSubmitting={submitting}
        onCancel={onCloseForm}
      />
    </Modal>
  );
};

export default AddExpenseModal;
