import { DeleteOutlined } from "@ant-design/icons";
import { Button, message, Modal } from "antd";
import { useRemoveHabitSubmit } from "../model/useRemoveHabitSubmit";

interface RemoveHabitButtonProps {
  id: string;
}

export function RemoveHabitButton({ id }: RemoveHabitButtonProps) {
  const { removeHabit } = useRemoveHabitSubmit();
  return (
    <Button
      type="text"
      danger
      icon={<DeleteOutlined />}
      onClick={() => {
        Modal.confirm({
          title: "Удалить привычку?",
          onOk: () => {
            removeHabit(id)
              .then(() => message.success("Привычка успешно удалена"))
              .catch(() => message.error("Не удалось удалить привычку"));
          },
        });
      }}
      aria-label="Удалить"
    />
  );
}
