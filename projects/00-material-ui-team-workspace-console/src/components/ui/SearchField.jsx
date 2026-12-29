// SearchField.jsx: Adds a search icon to an MUI TextField and keeps its normal props.
import { InputAdornment, TextField } from "@mui/material";
import { LuSearch } from "react-icons/lu";

const SearchField = ({ size = "small", ...props }) => (
    <TextField
        {...props}
        size={size}
        type="search"
        slotProps={{
            ...props.slotProps,
            input: {
                ...props.slotProps?.input,
                startAdornment: (
                    <InputAdornment position="start">
                        <LuSearch size={18} aria-hidden="true" />
                    </InputAdornment>
                ),
            },
        }}
    />
);

export default SearchField;
