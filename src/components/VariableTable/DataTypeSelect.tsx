import React from 'react';
import { Select } from 'antd';
import { DATA_TYPE_OPTIONS } from '../../constants';

interface DataTypeSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export const DataTypeSelect: React.FC<DataTypeSelectProps> = ({ value, onChange }) => {
  const handleChange = (newValue: string) => {
    onChange(newValue);
  };

  return (
    <Select
      value={value || undefined}
      onChange={handleChange}
      style={{ width: '100%' }}
      options={DATA_TYPE_OPTIONS as unknown as { label: string; value: string }[]}
      placeholder="请选择"
      autoFocus
      defaultOpen
    />
  );
};