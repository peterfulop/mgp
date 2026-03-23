/* eslint-disable react-refresh/only-export-components */
import type { FC } from 'react';
import { customColors, type CustomColorVariants } from '../constants';
import Logo from './Logo.svg?react';
import Card from './Card.svg?react';
import Questionmark from './Questionmark.svg?react';
import Repeat from './Repeat.svg?react';
import Cog from './Cog.svg?react';
import Times from './times.svg?react';

export type SvgVariant = 'logo' | 'cog' | 'questionmark' | 'card' | 'repeat' | 'times';

export const VariantToSvg: Record<SvgVariant, FC<React.SVGProps<SVGSVGElement>>> = {
    logo: Logo,
    cog: Cog,
    repeat: Repeat,
    card: Card,
    questionmark: Questionmark,
    times: Times,
};

export type SvgProps = {
    variant: SvgVariant;
    color?: CustomColorVariants;
    size?: number;
    height?: number;
    width?: number;
    className?: string;
    style?: React.CSSProperties;
    handleClick?: () => void;
};

const Svg = ({ variant, color, size, width, height, className, style, handleClick }: SvgProps) => {
    const SelectedVariant = VariantToSvg[variant];
    if (!SelectedVariant) return null;

    return (
        <SelectedVariant
            className={className}
            onClick={handleClick}
            style={{
                color: color ? customColors[color] : undefined,
                width: size || width,
                height: size || height,
                ...style,
            }}
        />
    );
};

export default Svg;
