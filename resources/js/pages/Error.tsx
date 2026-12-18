interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <main className="container min-vh-100 d-flex align-items-center justify-content-center">
            <div className="d-flex align-items-center gap-3 text-secondary">
                <span className="border-end pe-3 fs-5 fw-semibold text-dark">{error.status}</span>
                <p className="mb-0">{error.message}</p>
            </div>
        </main>
    );
}
