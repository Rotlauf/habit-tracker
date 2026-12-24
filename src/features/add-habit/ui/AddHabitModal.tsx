import type { HabitFormValues } from "@/entities/habit";
import { useAddHabitSubmit } from "../model/useAddHabitSubmit";
import { Form, Modal } from "antd";
import { HabitForm } from "@/entities/habit/ui/HabitForm";
import { showSubmitFailure } from "@/shared/lib/form";

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
}

export const AddHabitModal = ({ open, onClose }: AddHabitModalProps) => {
  const [form] = Form.useForm<HabitFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const { submit, submitting } = useAddHabitSubmit(onCloseForm);
  const onFinish = async (values: HabitFormValues) => {
    const result = await submit(values);
    if (!result.ok) showSubmitFailure(form, result);
  };

  return (
    <Modal
      title="Новая привычка"
      open={open}
      onCancel={onCloseForm}
      width={480}
      centered
      destroyOnHidden
      footer={null}
    >
      <HabitForm
        form={form}
        onFinish={onFinish}
        isSubmitting={submitting}
        onCancel={onCloseForm}
      />
    </Modal>
  );
};
