import type { Habit, HabitFormValues } from "@/entities/habit";
import { HabitForm } from "@/entities/habit/ui/HabitForm";
import { Form, Modal } from "antd";
import { useUpdateHabitSubmit } from "../modal/useUpdateHabitSubmit";
import { mapHabitToFormValues } from "@/entities/habit/lib/map-habit-to-form";

interface UpdateHabitModalProps {
  open: boolean;
  onClose: () => void;
  habit: Habit;
}

export function UpdateHabitModal({
  open,
  onClose,
  habit,
}: UpdateHabitModalProps) {
  const { submit, submitting } = useUpdateHabitSubmit({ id: habit.id });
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
      open={open}
      onCancel={() => onClose()}
      title="Редактирование привычки"
      footer={null}
    >
      <HabitForm
        form={form}
        onFinish={onFinish}
        isSubmitting={submitting}
        onCancel={onClose}
        initialValues={mapHabitToFormValues(habit)}
      />
    </Modal>
  );
}
