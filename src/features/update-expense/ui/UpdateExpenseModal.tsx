import { Form, Modal } from "antd";
import { useUpdateExpenseSubmit } from "../model/useUpdateExpenseSubmit";
import {
  mapExpenseToFormValues,
  type Expense,
  type ExpenseFormValues,
} from "@/entities/expense";
import { ExpenseForm } from "@/entities/expense/ui/ExpenseForm";

export type UpdateExpenseModalProps = {
  open: boolean;
  onClose: () => void;
  expense: Expense;
};

export const UpdateExpenseModal = ({
  open,
  onClose,
  expense,
}: UpdateExpenseModalProps) => {
  const { submit, submitting } = useUpdateExpenseSubmit({
    expenseId: expense.id,
    onSuccess: onClose,
  });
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
      title="Редактирование траты"
      open={open}
      onCancel={onCloseForm}
      width={480}
      centered
      destroyOnHidden
      footer={null}
    >
      <ExpenseForm
        initialValues={mapExpenseToFormValues(expense)}
        form={form}
        onFinish={onFinish}
        isSubmitting={submitting}
        onCancel={onCloseForm}
      />
    </Modal>
  );
};

export default UpdateExpenseModal;
