import { Card, Typography } from 'antd';
import { VariableTable } from './components/VariableTable';

const { Title } = Typography;

function App() {
  return (
    <div style={{ padding: '24px' }}>
      <Card>
        <Title level={2} style={{ marginBottom: 24 }}>变量表格编辑器</Title>
        <VariableTable />
      </Card>
    </div>
  );
}

export default App;
