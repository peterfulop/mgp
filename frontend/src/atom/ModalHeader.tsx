import IconButton from './IconButton';

export type ModalHeaderProps = {
    title?: string;
    isClosable?: boolean;
    onClose?: () => void;
};

const ModalHeader = ({ title, isClosable = true, onClose }: ModalHeaderProps) => {
    return (
        <div className="modal-header">
            {title && <h2>{title}</h2>}
            {isClosable && <IconButton variant="times" handleClick={() => onClose?.()} size={20} />}
        </div>
    );
};

export default ModalHeader;
