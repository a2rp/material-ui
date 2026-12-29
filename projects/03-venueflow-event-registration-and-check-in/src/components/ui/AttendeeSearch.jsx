// AttendeeSearch.jsx
// Use: Reuse the same accessible attendee autocomplete on search and check-in pages.
import { Autocomplete, TextField } from "@mui/material";

const AttendeeSearch = ({ options, value, inputValue, onSelect, onInputChange, label, placeholder, className = "" }) => (
    <Autocomplete
        className={className}
        options={options}
        value={value}
        inputValue={inputValue}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, selectedOption) => option.id === selectedOption.id}
        onChange={(_, selectedOption) => onSelect(selectedOption)}
        onInputChange={(_, nextValue, reason) => onInputChange(nextValue, reason)}
        renderInput={(params) => <TextField {...params} label={label} placeholder={placeholder} />}
    />
);

export default AttendeeSearch;
