import { Button } from "antd";
import AddExpenseModal from "./AddExpenseModal";
import { useModal } from "@/shared/hooks/useModal";

export const AddExpenseTrigger  = () => {
  const { open, setOpen } = useModal(false);
  return (
    <>
      <Button
        type="primary"
        onClick={() => {
          setOpen(true);
        }}
      >
        Добавить трату
      </Button>
      <AddExpenseModal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
};
export default AddExpenseTrigger;
