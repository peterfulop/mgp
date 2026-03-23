import { DEF_PAIRS, DEF_COUNTDOWN, customColors } from '../../constants';
import Button from '../../atom/Button';
import Modal from '../../atom/Modal';
import type { GetGame200Settings as GameSettings } from '../../api/model';
import { Field, Form, Formik } from 'formik';
import SettingsFormSchema from './SettingsFormSchema';
import { memo } from 'react';

type SettingsModalProps = {
    isOpen: boolean;
    gameSettings?: Omit<GameSettings, 'flipBackDelayMs' | 'maxBadGuesses'>;
    isNewGame?: boolean;
    onSave: ({
        newPairCount,
        newCountdownSeconds,
    }: {
        newPairCount: number;
        newCountdownSeconds: number;
    }) => void;
    onClose?: () => void;
};

const SettingsModal = ({
    isOpen,
    gameSettings,
    isNewGame = false,
    onSave,
    onClose,
}: SettingsModalProps) => {
    if (!isOpen) {
        return null;
    }

    return (
        <Modal title="Game Settings" isClosable={!isNewGame} onClose={onClose}>
            <Formik
                initialValues={{
                    pairCount: gameSettings?.pairCount || DEF_PAIRS,
                    countdownSeconds: gameSettings?.countdownSeconds || DEF_COUNTDOWN,
                }}
                validationSchema={SettingsFormSchema}
                onSubmit={(values) => {
                    onSave({
                        newPairCount: values.pairCount,
                        newCountdownSeconds: values.countdownSeconds,
                    });
                }}
            >
                {({ errors, touched, isValid }) => (
                    <Form>
                        <div
                            style={{
                                padding: 20,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 15,
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    <h3>Number of pair of cards</h3>
                                    <Field
                                        type="number"
                                        className="number-input"
                                        name="pairCount"
                                    />
                                </div>
                                {errors.pairCount && touched.pairCount && (
                                    <span style={{ fontSize: 12, color: customColors.red }}>
                                        {errors.pairCount}
                                    </span>
                                )}
                            </div>
                            <div>
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}
                                >
                                    <h3>Countdown time (sec.)</h3>
                                    <Field
                                        type="number"
                                        className="number-input"
                                        name="countdownSeconds"
                                    />
                                </div>
                                {errors.countdownSeconds && touched.countdownSeconds && (
                                    <span style={{ fontSize: 12, color: customColors.red }}>
                                        {errors.countdownSeconds}
                                    </span>
                                )}
                            </div>
                            <Button type="submit" disabled={!isValid}>
                                {isNewGame ? 'Start New Game' : 'Save & Start New Game'}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </Modal>
    );
};

export default memo(SettingsModal);
