# FormItemDisabled 

用于包裹提交按钮， 表单验证不通过禁用提交按钮

## 使用
```tsx
import { Button, Form, Input, InputNumber } from 'antd';
import { FormItemDisabled } from './components/FormItemDisabled';

const App = () => (
  <Form>
    <Form.Item
      label="Username"
      name="username"
      rules={[{ required: true, message: '用户名是必填项.' }]}
    >
      <Input />
    </Form.Item>

    <Form.Item
      label="age"
      name="age"
      rules={[{ required: true, message: '年龄是必填项.' }]}
    >
      <InputNumber />
    </Form.Item>

    {/* 第一种使用方式, 会自动给按钮添加 disabled 属性 */}
    {/* <FormItemDisabled>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </FormItemDisabled> */}

    {/* 第二种使用方式, 需要手动传入 disabled 属性 */}
    <FormItemDisabled>
      {({ disabled }) => {
        return (
          <Button type="primary" htmlType="submit" disabled={disabled}>
            Submit
          </Button>
        );
      }}
    </FormItemDisabled>
  </Form>
);

export default App;
```
