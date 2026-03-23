import React from 'react';
import ModalHeader, { type ModalHeaderProps } from './ModalHeader';

type ModalProps = Partial<ModalHeaderProps> & {
    children: React.ReactNode;
};

const Modal = ({ title, isClosable = true, onClose, children }: ModalProps) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <ModalHeader title={title} isClosable={isClosable} onClose={onClose} />
                {children}
            </div>
        </div>
    );
};

export default Modal;
