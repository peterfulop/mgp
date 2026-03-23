import Button from '../atom/Button';
import { customColors } from '../constants';
import { clearGameId } from '../utils/gameSession';
import FullScreenContent from './Layout/FullScreenContent';

const ErrorContainer = ({ message }: { message: string }) => {
    return (
        <FullScreenContent>
            <div
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}
            >
                <h2 style={{ color: customColors.red }}>{message}</h2>
                <Button
                    onClick={() => {
                        clearGameId();
                        window.location.reload();
                    }}
                >
                    Retry
                </Button>
            </div>
        </FullScreenContent>
    );
};

export default ErrorContainer;
