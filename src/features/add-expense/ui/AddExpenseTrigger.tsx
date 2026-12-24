import { useModal } from "@/shared/hooks/useModal";
import { Button } from "antd";
import { AddExpenseModal } from "./AddExpenseModal";

export const AddExpenseTrigger = () => {
  const { open, setOpen } = useModal();
  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Добавить трату
      </Button>
      <AddExpenseModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
