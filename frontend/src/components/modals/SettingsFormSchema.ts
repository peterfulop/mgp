import {
    MIN_PAIRS,
    MAX_PAIRS,
    MIN_COUNTDOWN_SECONDS,
    MAX_COUNTDOWN_SECONDS,
} from '../../constants';
import * as Yup from 'yup';

const SettingsFormSchema = Yup.object().shape({
    pairCount: Yup.number()
        .integer('Pair count must be an integer!')
        .min(MIN_PAIRS, `Pair count must be at least ${MIN_PAIRS}!`)
        .max(MAX_PAIRS, `Pair count must be at most ${MAX_PAIRS}!`)
        .required('Pair count is required!'),
    countdownSeconds: Yup.number()
        .integer('Countdown seconds must be an integer!')
        .min(MIN_COUNTDOWN_SECONDS, `Countdown seconds must be at least ${MIN_COUNTDOWN_SECONDS}!`)
        .max(MAX_COUNTDOWN_SECONDS, `Countdown seconds must be at most ${MAX_COUNTDOWN_SECONDS}!`)
        .required('Countdown seconds is required!'),
});

export default SettingsFormSchema;
