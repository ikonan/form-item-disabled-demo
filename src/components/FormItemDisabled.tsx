/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from 'react';
import { Form } from 'antd';
import type { FormInstance, FormItemProps } from 'antd';

type RenderChildren<Values = any> = (
  form: FormInstance<Values> & { disabled: boolean }
) => React.ReactNode;

type FormItemDisabledProps<Values = any> = Omit<FormItemProps, 'children'> & {
  children: React.ReactNode | RenderChildren<Values>;
};

export const FormItemDisabled = ({
  children,
  ...formItemProps
}: FormItemDisabledProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Form.Item {...formItemProps} shouldUpdate>
      {({ getFieldsError, isFieldsTouched, ...rest }) => {
        const disabled =
          !mounted ||
          !isFieldsTouched(true) ||
          !!getFieldsError().filter(({ errors }) => errors.length).length;

        if (typeof children === 'function') {
          return children({
            disabled,
            getFieldsError,
            isFieldsTouched,
            ...rest,
          });
        }

        return React.cloneElement(
          children as React.ReactElement<{ disabled: boolean }>,
          { disabled }
        );
      }}
    </Form.Item>
  );
};
