import Svg from '../../assets';

const CardBack = () => {
    return (
        <div
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                padding: 6,
            }}
        >
            <div
                className="card-face-back"
                style={{
                    zIndex: 1,
                }}
            >
                <Svg variant="card" className="icon-bg" />
            </div>
            <div
                className="card-face-back"
                style={{
                    zIndex: 2,
                }}
            >
                <Svg variant="questionmark" className="icon-fg" />
            </div>
        </div>
    );
};

export default CardBack;
