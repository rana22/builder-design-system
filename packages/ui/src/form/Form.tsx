import * as React from 'react';

export interface BuilderFormProps extends React.PropsWithChildren {
  actionUrl?: string;
  method?: 'GET' | 'POST';
  preventDefault?: boolean;
  successMessage?: string;
  className?: string;
  style?: React.CSSProperties;
  gap?: number;
  columns?: number;
  showSubmitButton?: boolean;
  submitLabel?: string;
};

// Helper: turn FormData into plain object, supporting multi-value fields
function formDataToObject(fd: FormData) {
  const out: Record<string, string | string[]> = {};
  fd.forEach((value, key) => {
    const v = String(value);
    if (key in out) {
      const curr = out[key];
      out[key] = Array.isArray(curr) ? [...curr, v] : [curr, v];
    } else {
      out[key] = v;
    }
  });
  return out;
};

export type FormState = Record<string, any>;
export type FormCtx = { form: FormState; setField: (k: string, v: any) => void };
export const FormContext = React.createContext<FormCtx | null>(null);

export const useFormCtx = () => {
  const ctx = React.useContext(FormContext);
  if (!ctx) throw new Error('Must be used within <BuilderForm>');
  return ctx;
};

const BuilderForm: React.FC<BuilderFormProps> = ({
  actionUrl,
  method = 'POST',
  preventDefault = false,
  successMessage,
  className,
  style,
  gap = 12,
  columns = 1,
  showSubmitButton = true,
  submitLabel = 'Submit',
  children,
}) => {
  const [form, setForm] = React.useState<FormState>({});

  const handleSubmit = React.useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      const fd = new FormData(e.currentTarget);
      const values = formDataToObject(fd);
      // setForm(values);
      // // Always print values
      console.log('[BuilderForm] submitted values: ', values);
      // if (preventDefault) {
      //   e.preventDefault();
      //   if (successMessage) {
      //     alert(`${successMessage}\n\n${JSON.stringify(values, null, 2)}`);
      //   }
      // }
      // If preventDefault is false, the browser will proceed with normal form submit.
    },
    [preventDefault, actionUrl, method, successMessage]
  );

  const setField = React.useCallback((k: string, v: any) => setForm(f => ({ ...f, [k]: v })), []);
  const handleChange = React.useCallback((e: React.FormEvent<HTMLFormElement>) => {
    setForm(formDataToObject(new FormData(e.currentTarget)));
  }, []);

  return (
    <>
      <FormContext.Provider value={{ form, setField }}>
        <form
          action={preventDefault ? undefined : actionUrl}
          method={preventDefault ? undefined : method}
          onSubmit={handleSubmit}
          onChange={handleChange}
          className={className}
          style={{
            display: 'grid',
            gap,
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            ...style
          }}
        >
          {children}
          {showSubmitButton && (
            <div style={{ gridColumn: '1 / -1' }}>
              <button type="submit">{submitLabel}</button>
            </div>
          )}
        </form>
      </FormContext.Provider>
      <hr />
      {JSON.stringify(form)}
    </>
  );
};

export default BuilderForm;
