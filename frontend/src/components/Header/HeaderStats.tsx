import { customColors } from '../../constants';

export type HeaderStatsProps = {
    matches: number;
    mistakes: number;
    maxBadGuesses: number;
    countdownSeconds: number;
};

const HeaderStats = ({ matches, mistakes, maxBadGuesses, countdownSeconds }: HeaderStatsProps) => {
    return (
        <div
            style={{
                display: 'flex',
            }}
        >
            <div
                style={{
                    borderRight: `1px solid ${customColors.grayMedium}`,
                }}
            >
                <h1 style={{ color: customColors.red, marginRight: 10 }}>{countdownSeconds}</h1>
            </div>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                }}
            >
                <h3
                    style={{
                        margin: '0px 10px 10px 10px',
                    }}
                >
                    {matches} matches
                </h3>
                <div style={{ borderTop: `1px solid ${customColors.grayMedium}` }}>
                    <h3
                        style={{
                            margin: '10px 10px 0 10px',
                        }}
                    >
                        {mistakes} / {maxBadGuesses} mistakes
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default HeaderStats;
