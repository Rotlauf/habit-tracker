import { Button } from "antd";
import UpdateExpenseModal from "./UpdateExpenseModal";
import { useModal } from "@/shared/hooks/useModal";
import { EditOutlined } from "@ant-design/icons";
import type { Expense } from "@/entities/expense";

type UpdateExpenseTriggerProps = {
  expense: Expense;
};

export const UpdateExpenseTrigger = ({
  expense,
}: UpdateExpenseTriggerProps) => {
  const { open, setOpen } = useModal(false);
  return (
    <>
      <Button
        type="text"
        icon={<EditOutlined />}
        onClick={() => {
          setOpen(true);
        }}
        aria-label="Редактировать"
      />
      <UpdateExpenseModal
        open={open}
        expense={expense}
        onClose={() => {
          setOpen(false);
        }}
      />
    </>
  );
};
export default UpdateExpenseTrigger;
