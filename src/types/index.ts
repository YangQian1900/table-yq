export type DataType = 'BOOL' | 'INT' | '';

export interface VariableRow {
  key: string;
  name: string;
  dataType: DataType;
  defaultValue: string;
  comment: string;
}

export type ColumnKey = 'name' | 'dataType' | 'defaultValue' | 'comment';
