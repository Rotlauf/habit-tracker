import type { Habit } from "@/entities/habit";
import { useModal } from "@/shared/hooks/useModal";
import { EditOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { UpdateHabitModal } from "./UpdateHabitModal";

type UpdateHabitTriggerProps = {
  habit: Habit;
};

export function UpdateHabitTrigger({ habit }: UpdateHabitTriggerProps) {
  const { open, setOpen } = useModal();
  return (
    <>
      <Button
        type="text"
        icon={<EditOutlined />}
        aria-label="Редактировать привычку"
        onClick={() => setOpen(true)}
      />
      <UpdateHabitModal
        open={open}
        onClose={() => setOpen(false)}
        habit={habit}
      />
    </>
  );
}
