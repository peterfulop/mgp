const Button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button
            className="primaryButton"
            {...props}
            style={{
                ...props.style,
            }}
        >
            {props.children}
        </button>
    );
};

export default Button;
