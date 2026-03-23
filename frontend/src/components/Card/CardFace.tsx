type CardFaceProps = {
    emoji: string | null;
};

const CardFace = ({ emoji }: CardFaceProps) => {
    return (
        <div className="card-face">
            <span style={{ fontSize: 60 }}>{emoji ?? ''}</span>
        </div>
    );
};

export default CardFace;
