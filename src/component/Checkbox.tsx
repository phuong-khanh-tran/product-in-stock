import { FC, InputHTMLAttributes } from "react";

const Checkbox: FC<InputHTMLAttributes<HTMLInputElement>> = (props) => {
    const { children, ...rest } = props;
    return (
        <label className="flex gap-1">
            <input type="checkbox" {...rest} />
            {children}
        </label>
    );
};

export default Checkbox;
