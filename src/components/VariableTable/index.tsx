import React, { useState, useCallback } from 'react';
import { Table, Button, Space, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { VariableRow, ColumnKey } from '../../types';
import { useVariableData } from '../../hooks/useVariableData';
import { useValidation } from '../../hooks/useValidation';
import { EditableCell } from './EditableCell';

export const VariableTable: React.FC = () => {
  const { rows, addRow, deleteRow, updateCell, handleDataTypeChange } = useVariableData();
  const { validateName, validateDefaultValue, validateComment, normalizeBoolValue } = useValidation();

  const [editingKey, setEditingKey] = useState<string>('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);

  const handleCellClick = useCallback((record: VariableRow, dataIndex: ColumnKey) => {
    if (dataIndex === 'dataType') {
      return;
    }
    setEditingKey(`${record.key}-${dataIndex}`);
  }, []);

  const handleCellDoubleClick = useCallback((record: VariableRow, dataIndex: ColumnKey) => {
    if (dataIndex === 'dataType') {
      setEditingKey(`${record.key}-${dataIndex}`);
    }
  }, []);

  const handleCellSave = useCallback((key: string, field: ColumnKey, value: string) => {
    const row = rows.find(r => r.key === key);
    if (!row) return;

    let finalValue = value;

    if (field === 'name') {
      const result = validateName(value, rows, key);
      if (!result.valid) {
        message.error(result.error);
        return;
      }
    }

    if (field === 'defaultValue') {
      const result = validateDefaultValue(value, row.dataType);
      if (!result.valid) {
        message.error(result.error);
        return;
      }
      if (row.dataType === 'BOOL') {
        finalValue = normalizeBoolValue(value);
      }
    }

    if (field === 'comment') {
      const result = validateComment(value);
      if (!result.valid) {
        message.error(result.error);
        return;
      }
    }

    updateCell(key, field, finalValue);
  }, [rows, validateName, validateDefaultValue, validateComment, normalizeBoolValue, updateCell]);

  const handleAddRow = useCallback(() => {
    addRow();
  }, [addRow]);

  const handleDeleteRow = useCallback(() => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要删除的行');
      return;
    }
    deleteRow(selectedRowKeys);
    setSelectedRowKeys([]);
    message.success(`已删除${selectedRowKeys.length}行`);
  }, [selectedRowKeys, deleteRow]);

  const handleBlur = useCallback(() => {
    setEditingKey('');
  }, []);

  const handleRowSelectionChange = useCallback((newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys as string[]);
  }, []);

  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 80,
      render: (_: unknown, __: VariableRow, index: number) => index + 1,
    },
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      width: 150,
      render: (_: unknown, record: VariableRow) => (
        <div
          onClick={() => handleCellClick(record, 'name')}
          style={{ cursor: 'pointer' }}
        >
          <EditableCell
            record={record}
            dataIndex="name"
            editingKey={editingKey}
            onSave={handleCellSave}
            onDataTypeChange={handleDataTypeChange}
            onBlur={handleBlur}
          />
        </div>
      ),
    },
    {
      title: '数据类型',
      dataIndex: 'dataType',
      key: 'dataType',
      width: 120,
      render: (_: unknown, record: VariableRow) => (
        <div
          onDoubleClick={() => handleCellDoubleClick(record, 'dataType')}
          style={{ cursor: 'pointer' }}
        >
          <EditableCell
            record={record}
            dataIndex="dataType"
            editingKey={editingKey}
            onSave={handleCellSave}
            onDataTypeChange={handleDataTypeChange}
            onBlur={handleBlur}
          />
        </div>
      ),
    },
    {
      title: '默认值',
      dataIndex: 'defaultValue',
      key: 'defaultValue',
      width: 150,
      render: (_: unknown, record: VariableRow) => {
        const isEditable = !!record.dataType;
        return (
          <div
            onClick={() => isEditable && handleCellClick(record, 'defaultValue')}
            style={{ cursor: isEditable ? 'pointer' : 'default' }}
          >
            <EditableCell
              record={record}
              dataIndex="defaultValue"
              editingKey={isEditable ? editingKey : ''}
              onSave={handleCellSave}
              onDataTypeChange={handleDataTypeChange}
              onBlur={handleBlur}
            />
          </div>
        );
      },
    },
    {
      title: '注释',
      dataIndex: 'comment',
      key: 'comment',
      render: (_: unknown, record: VariableRow) => (
        <div
          onClick={() => handleCellClick(record, 'comment')}
          style={{ cursor: 'pointer' }}
        >
          <EditableCell
            record={record}
            dataIndex="comment"
            editingKey={editingKey}
            onSave={handleCellSave}
            onDataTypeChange={handleDataTypeChange}
            onBlur={handleBlur}
          />
        </div>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: handleRowSelectionChange,
  };

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddRow}>
          新增行
        </Button>
        <Button danger icon={<DeleteOutlined />} onClick={handleDeleteRow}>
          删除行
        </Button>
      </Space>
      <Table
        rowKey="key"
        rowSelection={rowSelection}
        columns={columns}
        dataSource={rows}
        pagination={false}
        bordered
      />
    </div>
  );
};
