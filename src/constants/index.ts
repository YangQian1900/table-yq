export const DATA_TYPE_OPTIONS = [
  { label: 'BOOL', value: 'BOOL' },
  { label: 'INT', value: 'INT' },
] as const;

export const DATA_TYPE_INITIAL_VALUE: Record<string, string> = {
  BOOL: 'TRUE',
  INT: '0',
};

export const INT_MIN_VALUE = -2147483648;
export const INT_MAX_VALUE = 2147483647;

export const BOOL_VALID_VALUES = ['true', 'false', 'TRUE', 'FALSE'];
