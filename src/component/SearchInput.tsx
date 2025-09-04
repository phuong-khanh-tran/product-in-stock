import { FC, InputHTMLAttributes } from "react";

const SearchInput: FC<InputHTMLAttributes<HTMLInputElement>> = (props) => {
    return <input className="px-2 p-1 border rounded-xs border-gray-400" placeholder="Searching..." {...props} />;
};

export default SearchInput;
