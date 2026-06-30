import { useState, useCallback } from 'react';
import type { VariableRow, ColumnKey } from '../types';
import { DATA_TYPE_INITIAL_VALUE } from '../constants';

const generateRowKey = (): string => {
  return `row-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const useVariableData = () => {
  const [rows, setRows] = useState<VariableRow[]>([]);

  const addRow = useCallback(() => {
    const newRow: VariableRow = {
      key: generateRowKey(),
      name: '',
      dataType: '',
      defaultValue: '',
      comment: '',
    };
    setRows(prev => [...prev, newRow]);
  }, []);

  const deleteRow = useCallback((keys: string[]) => {
    setRows(prev => prev.filter(row => !keys.includes(row.key)));
  }, []);

  const updateCell = useCallback((key: string, field: ColumnKey, value: string) => {
    setRows(prev =>
      prev.map(row =>
        row.key === key ? { ...row, [field]: value } : row
      )
    );
  }, []);

  const updateRow = useCallback((key: string, updates: Partial<VariableRow>) => {
    setRows(prev =>
      prev.map(row =>
        row.key === key ? { ...row, ...updates } : row
      )
    );
  }, []);

  const handleDataTypeChange = useCallback((key: string, newDataType: string) => {
    const initialValue = DATA_TYPE_INITIAL_VALUE[newDataType] || '';
    setRows(prev =>
      prev.map(row =>
        row.key === key
          ? { ...row, dataType: newDataType as VariableRow['dataType'], defaultValue: initialValue }
          : row
      )
    );
  }, []);

  return {
    rows,
    addRow,
    deleteRow,
    updateCell,
    updateRow,
    handleDataTypeChange,
  };
};
