import { DeleteOutlined } from "@ant-design/icons";
import { Button, message, Modal } from "antd";
import { useRemoveExpenseSubmit } from "../model/useRemoveExpenseSubmit";

type RemoveExpenseButtonProps = {
  id: string;
};

export default function RemoveExpenseButton({ id }: RemoveExpenseButtonProps) {
  const { remove } = useRemoveExpenseSubmit();
  return (
    <Button
      type="text"
      danger
      icon={<DeleteOutlined />}
      onClick={() => {
        Modal.confirm({
          title: "Удалить расход?",
          onOk: () => {
            void remove(id)
              .then(() => message.success("Расход успешно удалён"))
              .catch(() => message.error("Не удалось удалить расход"));
          },
        });
      }}
      aria-label="Удалить"
    />
  );
}
