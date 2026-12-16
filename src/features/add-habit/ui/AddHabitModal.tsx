import type { HabitFormValues } from "@/entities/habit";
import { useAddHabitSubmit } from "../model/useAddHabitSubmit";
import { Form, Modal } from "antd";
import { HabitForm } from "@/entities/habit/ui/HabitForm";

interface AddHabitModalProps {
  open: boolean;
  onClose: () => void;
}

export const AddHabitModal = ({ open, onClose }: AddHabitModalProps) => {
  const { submit, submitting } = useAddHabitSubmit(onClose);
  const [form] = Form.useForm<HabitFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const onFinish = async (values: HabitFormValues) => {
    await submit(values);
    onCloseForm();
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
