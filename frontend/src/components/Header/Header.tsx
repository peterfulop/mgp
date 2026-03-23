import Svg from '../../assets';
import useLayoutHook from '../../hooks/useLayoutHook';
import HeaderActions, { type HeaderActionsProps } from './HeaderActions';
import HeaderStats, { type HeaderStatsProps } from './HeaderStats';

type HeaderProps = HeaderActionsProps & HeaderStatsProps;

const Header = ({
    matches = 0,
    mistakes = 0,
    countdownSeconds = 0,
    maxBadGuesses = 0,
    setIsSettingsOpen,
    restartGame,
}: HeaderProps) => {
    const screenSize = useLayoutHook();

    const isXL = screenSize === 'xl';
    const isL = screenSize === 'l';
    const isDesktop = isXL || isL;
    const isSmall = screenSize === 's';

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: isDesktop ? 'row' : 'column',
                alignItems: 'center',
                width: '100%',
                gap: isDesktop ? 20 : 30,
            }}
        >
            {isDesktop ? (
                <>
                    <Svg variant="logo" height={119} />
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: isXL ? 'center' : 'space-between',
                            flex: 1,
                            gap: 20,
                        }}
                    >
                        <HeaderStats
                            matches={matches}
                            mistakes={mistakes}
                            countdownSeconds={countdownSeconds}
                            maxBadGuesses={maxBadGuesses}
                        />
                        {!isXL && (
                            <HeaderActions
                                setIsSettingsOpen={setIsSettingsOpen}
                                restartGame={restartGame}
                            />
                        )}
                    </div>
                    {isXL && (
                        <HeaderActions
                            setIsSettingsOpen={setIsSettingsOpen}
                            restartGame={restartGame}
                        />
                    )}
                </>
            ) : (
                <>
                    <div
                        style={{
                            position: 'relative',
                            width: '100%',
                            display: 'flex',
                            justifyContent: isSmall ? 'flex-start' : 'center',
                        }}
                    >
                        <Svg variant="logo" height={119} />
                        <div
                            style={{
                                position: 'absolute',
                                right: 0,
                                top: 0,
                            }}
                        >
                            <HeaderActions
                                setIsSettingsOpen={setIsSettingsOpen}
                                restartGame={restartGame}
                            />
                        </div>
                    </div>
                    <HeaderStats
                        matches={matches}
                        mistakes={mistakes}
                        countdownSeconds={countdownSeconds}
                        maxBadGuesses={maxBadGuesses}
                    />
                </>
            )}
        </div>
    );
};

export default Header;
