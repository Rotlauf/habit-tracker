import { Form, Modal } from "antd";
import { useUpdateExpenseSubmit } from "../model/useUpdateExpenseSubmit";
import {
  mapExpenseToFormValues,
  type Expense,
  type ExpenseFormValues,
} from "@/entities/expense";
import { ExpenseForm } from "@/entities/expense/ui/ExpenseForm";
import { showSubmitFailure } from "@/shared/lib/form";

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
  const [form] = Form.useForm<ExpenseFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const { submit, submitting } = useUpdateExpenseSubmit({
    expenseId: expense.id,
    onSuccess: onCloseForm,
  });
  const onFinish = async (values: ExpenseFormValues) => {
    const result = await submit(values);
    if (!result.ok) showSubmitFailure(form, result);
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
