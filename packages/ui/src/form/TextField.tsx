import * as React from 'react';
import { useFormCtx } from './Form';

const TextField: React.FC<{
  name: string;
  label?: string;
  rows?: number;
  placeholder?: string;
}> = ({
    name,
    label,
    rows = 4,
    placeholder,
  }) => {
  const { form, setField } = useFormCtx();
  const value = (form[name] as string) ?? '';
    
  return (
    <label
      style={{
        display: 'grid',
        gap: 6,
      }}
    >
      {label && <span>{label}</span>}
      <input
        name={name}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setField(name, e.target.value)}
      />
    </label>
  );
}

export default TextField;
