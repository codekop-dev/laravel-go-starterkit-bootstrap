import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { AuthLayout } from '../../layouts/AuthLayout';
import { SubmitButton } from '../../components/SubmitButton';
import { TextField } from '../../components/TextField';

export default function Register() {
    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/register');
    }

    return (
        <AuthLayout title="Create your account" subtitle="Enter your details to get started.">
            <form onSubmit={submit}>
                <TextField
                    id="name"
                    label="Full name"
                    name="name"
                    autoComplete="name"
                    value={form.data.name}
                    error={form.errors.name}
                    onChange={(event) => form.setData('name', event.target.value)}
                />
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
                    autoComplete="new-password"
                    value={form.data.password}
                    error={form.errors.password}
                    onChange={(event) => form.setData('password', event.target.value)}
                />
                <TextField
                    id="password_confirmation"
                    label="Confirm password"
                    name="password_confirmation"
                    type="password"
                    autoComplete="new-password"
                    value={form.data.password_confirmation}
                    error={form.errors.password_confirmation}
                    onChange={(event) => form.setData('password_confirmation', event.target.value)}
                />
                <SubmitButton processing={form.processing}>Create account</SubmitButton>
            </form>
            <p className="text-center text-secondary small mt-4 mb-0">
                Already registered? <Link href="/login">Sign in</Link>
            </p>
        </AuthLayout>
    );
}
