import { Form, Modal } from "antd";
import { useAddExpenseSubmit } from "../model/useAddExpenseSubmit";
import type { ExpenseFormValues } from "@/entities/expense";
import { ExpenseForm } from "@/entities/expense/ui/ExpenseForm";
import { showSubmitFailure } from "@/shared/lib/form";

export type AddExpenseModalProps = {
  open: boolean;
  onClose: () => void;
};

export const AddExpenseModal = ({ open, onClose }: AddExpenseModalProps) => {
  const [form] = Form.useForm<ExpenseFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const { submit, submitting } = useAddExpenseSubmit(onCloseForm);
  const onFinish = async (values: ExpenseFormValues) => {
    const result = await submit(values);
    if (!result.ok) showSubmitFailure(form, result);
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
