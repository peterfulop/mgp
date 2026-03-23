import IconButton from '../../atom/IconButton';
import { customColors } from '../../constants';

export type HeaderActionsProps = {
    setIsSettingsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    restartGame: () => Promise<void>;
};

const HeaderActions = ({ setIsSettingsOpen, restartGame }: HeaderActionsProps) => {
    return (
        <div
            style={{
                display: 'flex',
                height: 37.5,
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <IconButton
                variant="cog"
                handleClick={() => setIsSettingsOpen(true)}
                style={{ marginRight: 15 }}
            />
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: '100%',
                    borderLeft: `1px solid ${customColors.grayMedium}`,
                }}
            >
                <IconButton variant="repeat" handleClick={restartGame} style={{ marginLeft: 15 }} />
            </div>
        </div>
    );
};

export default HeaderActions;
