import { EditOutlined } from "@ant-design/icons";
import { Button } from "antd";
import type { Habit } from "@/entities/habit";
import { useState } from "react";
import { UpdateHabitModal } from "./UpdateHabitModal";

interface UpdateHabitTriggerProps {
  habit: Habit;
}

export function UpdateHabitTrigger({ habit }: UpdateHabitTriggerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <Button
        type="text"
        icon={<EditOutlined />}
        aria-label="Редактировать привычку"
        onClick={() => {
          setIsModalOpen(true);
        }}
      />
      <UpdateHabitModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        habit={habit}
      />
    </>
  );
}
