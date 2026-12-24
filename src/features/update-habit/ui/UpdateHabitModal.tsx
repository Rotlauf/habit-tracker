import {
  HabitForm,
  mapHabitToFormValues,
  type Habit,
  type HabitFormValues,
} from "@/entities/habit";
import { showSubmitFailure } from "@/shared/lib/form";
import { Form, Modal } from "antd";
import { useUpdateHabitSubmit } from "../model/useUpdateHabitSubmit";

type UpdateHabitModalProps = {
  open: boolean;
  onClose: () => void;
  habit: Habit;
};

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
      title="Редактирование привычки"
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
        initialValues={mapHabitToFormValues(habit)}
      />
    </Modal>
  );
}
