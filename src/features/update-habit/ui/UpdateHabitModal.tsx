import type { Habit, HabitFormValues } from "@/entities/habit";
import { HabitForm } from "@/entities/habit/ui/HabitForm";
import { Form, Modal } from "antd";
import { useUpdateHabitSubmit } from "../modal/useUpdateHabitSubmit";
import { mapHabitToFormValues } from "@/entities/habit/lib/map-habit-to-form";
import { showSubmitFailure } from "@/shared/lib/form";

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
  const [form] = Form.useForm<HabitFormValues>();
  const onCloseForm = () => {
    form.resetFields();
    onClose();
  };
  const { submit, submitting } = useUpdateHabitSubmit({
    id: habit.id,
    onSuccess: onCloseForm,
  });
  const onFinish = async (values: HabitFormValues) => {
    const result = await submit(values);
    if (!result.ok) showSubmitFailure(form, result);
  };
  return (
    <Modal
      open={open}
      onCancel={onCloseForm}
      title="Редактирование привычки"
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
        initialValues={mapHabitToFormValues(habit)}
      />
    </Modal>
  );
}
