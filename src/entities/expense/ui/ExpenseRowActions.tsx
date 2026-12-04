import { RemoveExpenseButton } from "@/features/remove-expense";
import { EditOutlined } from "@ant-design/icons";
import { Button, Space } from "antd";

type ExpenseRowActionsProps = {
  onEdit?: () => void;
  id: string;
};

const ExpenseRowActions = ({ onEdit, id }: ExpenseRowActionsProps) => {
  return (
    <Space size="middle">
      {onEdit && (
        <Button
          type="text"
          icon={<EditOutlined />}
          onClick={onEdit}
          aria-label="Редактировать"
        />
      )}
      <RemoveExpenseButton id={id} />
    </Space>
  );
};

export default ExpenseRowActions;
