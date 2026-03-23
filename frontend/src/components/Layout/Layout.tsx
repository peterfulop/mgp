import { GAME_MAX_WIDTH, screenSizes } from '../../constants';
import useLayoutHook from '../../hooks/useLayoutHook';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const screenSize = useLayoutHook();
    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                margin: '0 auto',
                padding: '30px 50px',
                width: screenSizes[screenSize],
                maxWidth: GAME_MAX_WIDTH + 100,
                boxSizing: 'border-box',
                gap: 20,
            }}
        >
            {children}
        </div>
    );
};

export default Layout;
