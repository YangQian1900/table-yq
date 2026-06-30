import React, { useState, useEffect } from 'react';
import { Input } from 'antd';
import type { VariableRow, ColumnKey } from '../../types';
import { DataTypeSelect } from './DataTypeSelect';

interface EditableCellProps {
  record: VariableRow;
  dataIndex: ColumnKey;
  editingKey: string;
  onSave: (key: string, field: ColumnKey, value: string) => void;
  onDataTypeChange: (key: string, value: string) => void;
  onBlur: () => void;
}

export const EditableCell: React.FC<EditableCellProps> = ({
  record,
  dataIndex,
  editingKey,
  onSave,
  onDataTypeChange,
  onBlur,
}) => {
  const [value, setValue] = useState(record[dataIndex]);
  const isEditing = editingKey === `${record.key}-${dataIndex}`;

  useEffect(() => {
    if (!isEditing) {
      setValue(record[dataIndex]);
    }
  }, [record[dataIndex], isEditing]);

  const handleSave = () => {
    onSave(record.key, dataIndex, value);
    onBlur();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setValue(record[dataIndex]);
      onBlur();
    }
  };

  const handleDataTypeChange = (newValue: string) => {
    setValue(newValue);
    onDataTypeChange(record.key, newValue);
    onBlur();
  };

  if (isEditing) {
    if (dataIndex === 'dataType') {
      return (
        <DataTypeSelect
          value={value}
          onChange={handleDataTypeChange}
        />
      );
    }

    return (
      <Input
        value={value}
        onChange={e => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        style={{ margin: -6 }}
        autoFocus
      />
    );
  }

  return <span>{value || '-'}</span>;
};