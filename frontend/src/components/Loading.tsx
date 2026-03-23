import { customColors } from '../constants';
import Card from './Card/Card';
import FullScreenContent from './Layout/FullScreenContent';

const Loading = () => {
    return (
        <FullScreenContent>
            <div className="animate-pulse">
                <Card
                    card={{ id: 'loading', isFaceUp: false, isMatched: false, emoji: '' }}
                    disabled
                />
                <small
                    style={{
                        color: customColors.grayMedium,
                    }}
                >
                    Loading...
                </small>
            </div>
        </FullScreenContent>
    );
};

export default Loading;
