import React from 'react';
import Svg, { type SvgVariant } from '../assets';

type IconButtonProps = {
    variant: SvgVariant;
    size?: number;
    handleClick: () => void;
    style?: React.CSSProperties;
};

const IconButton = ({ variant, style, size = 24, handleClick }: IconButtonProps) => {
    return (
        <span
            className="icon-button"
            onClick={handleClick}
            style={{
                cursor: 'pointer',
                ...style,
            }}
        >
            <Svg variant={variant} size={size} className="icon-button-svg" />
        </span>
    );
};

export default IconButton;
