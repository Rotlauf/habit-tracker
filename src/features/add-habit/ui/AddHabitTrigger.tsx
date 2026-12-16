import { Button } from "antd";
import { useModal } from "@/shared/hooks/useModal";
import { AddHabitModal } from "./AddHabitModal";

export const AddHabitTrigger = () => {
  const { open, setOpen } = useModal(false);
  return (
    <>
      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
        }}
      >
        Добавить привычку
      </Button>
      <AddHabitModal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
};
