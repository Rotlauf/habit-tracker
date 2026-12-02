import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Space } from "antd";

type ExpenseRowActionsProps = {
  onEdit?: () => void;
  onRemove?: () => void;
};

const ExpenseRowActions = ({ onEdit, onRemove }: ExpenseRowActionsProps) => {
  if (!onEdit && !onRemove) {
    return null;
  }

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
      {onRemove && (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={onRemove}
          aria-label="Удалить"
        />
      )}
    </Space>
  );
};

export default ExpenseRowActions;