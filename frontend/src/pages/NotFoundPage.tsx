import FullScreenContent from '../components/Layout/FullScreenContent';

export const NotFoundPage = () => {
    return (
        <FullScreenContent>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 10,
                }}
            >
                <h1>404</h1>
                <small>Page Not Found</small>
                <a href="/" style={{ color: '#007bff' }}>
                    Go to Home
                </a>
            </div>
        </FullScreenContent>
    );
};
