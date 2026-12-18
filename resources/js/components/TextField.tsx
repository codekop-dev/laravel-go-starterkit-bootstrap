import type { ChangeEvent } from 'react';

interface TextFieldProps {
    id: string;
    label: string;
    name: string;
    value: string;
    type?: 'text' | 'email' | 'password';
    autoComplete?: string;
    error?: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function TextField({ id, label, name, value, type = 'text', autoComplete, error, onChange }: TextFieldProps) {
    return (
        <div className="mb-3">
            <label className="form-label" htmlFor={id}>
                {label}
            </label>
            <input
                id={id}
                name={name}
                type={type}
                className={`form-control${error ? ' is-invalid' : ''}`}
                value={value}
                autoComplete={autoComplete}
                onChange={onChange}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && (
                <div id={`${id}-error`} className="invalid-feedback">
                    {error}
                </div>
            )}
        </div>
    );
}
