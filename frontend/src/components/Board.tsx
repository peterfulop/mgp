import React from 'react';
import { CARD_WIDTH } from '../constants';
import useLayoutHook from '../hooks/useLayoutHook';
import { calcResponsiveLayout } from '../utils/calcResponsiveLayout';

type BoardProps = {
    children: React.ReactNode;
};

const Board = ({ children }: BoardProps) => {
    const screenSize = useLayoutHook();

    const { columns, paddingY, borderRadius, gap } = calcResponsiveLayout(screenSize);

    return (
        <div
            className="board"
            style={{
                gridTemplateColumns: `repeat(${columns}, ${CARD_WIDTH}px)`,
                gap: `${gap || 10}px`,
                padding: `${paddingY}px 25px`,
                borderRadius: borderRadius || 25,
            }}
        >
            {children}
        </div>
    );
};

export default Board;
