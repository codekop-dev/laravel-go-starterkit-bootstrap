import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { AuthLayout } from '../../layouts/AuthLayout';
import { SubmitButton } from '../../components/SubmitButton';
import { TextField } from '../../components/TextField';

export default function Login() {
    const form = useForm({ email: '', password: '', remember: false });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/login');
    }

    return (
        <AuthLayout title="Welcome back" subtitle="Sign in to continue to your dashboard.">
            <form onSubmit={submit}>
                <TextField
                    id="email"
                    label="Email address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.data.email}
                    error={form.errors.email}
                    onChange={(event) => form.setData('email', event.target.value)}
                />
                <TextField
                    id="password"
                    label="Password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={form.data.password}
                    error={form.errors.password}
                    onChange={(event) => form.setData('password', event.target.value)}
                />
                <div className="form-check mb-4">
                    <input
                        id="remember"
                        className="form-check-input"
                        type="checkbox"
                        checked={form.data.remember}
                        onChange={(event) => form.setData('remember', event.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="remember">
                        Remember me
                    </label>
                </div>
                <SubmitButton processing={form.processing}>Sign in</SubmitButton>
            </form>
            <p className="text-center text-secondary small mt-4 mb-0">
                Don&apos;t have an account? <Link href="/register">Create one</Link>
            </p>
        </AuthLayout>
    );
}
