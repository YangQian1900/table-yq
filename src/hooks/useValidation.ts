import type { VariableRow, DataType } from '../types';
import {
  INT_MIN_VALUE,
  INT_MAX_VALUE,
  BOOL_VALID_VALUES,
} from '../constants';

interface ValidationResult {
  valid: boolean;
  error?: string;
}

export const useValidation = () => {
  const validateName = (
    name: string,
    rows: VariableRow[],
    excludeKey?: string
  ): ValidationResult => {
    if (!name.trim()) {
      return { valid: false, error: '名称不能为空' };
    }

    const exists = rows.some(
      row => row.key !== excludeKey && row.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      return { valid: false, error: '名称已存在' };
    }

    return { valid: true };
  };

  const validateDefaultValue = (value: string, dataType: DataType): ValidationResult => {
    if (!dataType) {
      return { valid: true };
    }

    if (dataType === 'BOOL') {
      if (!BOOL_VALID_VALUES.includes(value)) {
        return { valid: false, error: 'BOOL类型默认值只能为true或false' };
      }
      return { valid: true };
    }

    if (dataType === 'INT') {
      if (!/^-?\d+$/.test(value)) {
        return { valid: false, error: 'INT类型默认值必须为整数' };
      }

      const num = parseInt(value, 10);
      if (isNaN(num)) {
        return { valid: false, error: 'INT类型默认值必须为整数' };
      }

      if (num < INT_MIN_VALUE || num > INT_MAX_VALUE) {
        return { valid: false, error: `INT类型默认值范围为${INT_MIN_VALUE}到${INT_MAX_VALUE}` };
      }

      return { valid: true };
    }

    return { valid: true };
  };

  const validateComment = (_comment: string): ValidationResult => {
    return { valid: true };
  };

  const normalizeBoolValue = (value: string): string => {
    return value.toUpperCase();
  };

  return {
    validateName,
    validateDefaultValue,
    validateComment,
    normalizeBoolValue,
  };
};
