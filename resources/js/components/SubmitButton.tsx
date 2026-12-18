interface SubmitButtonProps {
    children: string;
    processing: boolean;
    className?: string;
}

export function SubmitButton({ children, processing, className = 'w-100' }: SubmitButtonProps) {
    return (
        <button className={`btn btn-primary ${className}`} type="submit" disabled={processing}>
            {processing ? 'Please wait…' : children}
        </button>
    );
}
