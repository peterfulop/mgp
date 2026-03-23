import React from 'react';
import type { FlipCard200BoardItem as PublicCard } from '../../api/model';
import CardBack from './CardBack';
import CardFace from './CardFace';

type CardProps = {
    card: PublicCard;
    props?: React.HTMLAttributes<HTMLSpanElement>;
    disabled?: boolean;
    onClick?: (cardId: string) => void;
};

const Card = ({ card, disabled, onClick }: CardProps) => {
    const { isFaceUp, isMatched, emoji } = card;

    const isOpen = isFaceUp || isMatched;

    return (
        <span
            className={`card ${isOpen ? 'face-up' : ''} ${disabled ? 'disabled' : ''}`}
            onClick={() => !disabled && !isOpen && onClick?.(card.id)}
        >
            <div className="card-inner">
                <div className="card-front">
                    <CardFace emoji={emoji} />
                </div>

                <div className="card-back">
                    <CardBack />
                </div>
            </div>
        </span>
    );
};

export default Card;
