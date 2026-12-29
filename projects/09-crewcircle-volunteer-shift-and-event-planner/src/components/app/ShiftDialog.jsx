/* ShiftDialog.jsx - Adds or updates a shift with a time, role, capacity, and note. */
import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    MenuItem,
    Slider,
    Stack,
    TextField,
    Tooltip,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { FiInfo } from "react-icons/fi";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import TextareaAutosize from "@mui/material/TextareaAutosize";
import dayjs from "dayjs";
import CapacityField from "../ui/CapacityField.jsx";
import { volunteerRoles } from "../../data/crewData.js";

const ShiftDialog = ({ open, event, shift, onClose, onSave }) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const [role, setRole] = useState(shift?.role ?? volunteerRoles[0]);
    const [start, setStart] = useState(
        shift?.start ? dayjs(shift.start) : dayjs(`${event.date}T09:00:00`),
    );
    const [durationHours, setDurationHours] = useState(shift?.durationHours ?? 2);
    const [capacity, setCapacity] = useState(shift?.capacity ?? 3);
    const [notes, setNotes] = useState(shift?.notes ?? "");
    const isEditing = Boolean(shift?.id);

    const handleSubmit = (submitEvent) => {
        submitEvent.preventDefault();
        const saved = onSave(event.id, {
            ...shift,
            role,
            start: start.format("YYYY-MM-DDTHH:mm:ss"),
            durationHours,
            capacity,
            notes,
            volunteerIds: shift?.volunteerIds ?? [],
        });
        if (saved !== false) {
            onClose();
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            disableScrollLock
            transitionDuration={0}
            fullScreen={fullScreen}
            fullWidth
            maxWidth="sm"
            aria-labelledby="shift-dialog-title"
        >
            <DialogTitle id="shift-dialog-title">
                {isEditing ? "Edit shift" : `Add a shift to ${event.title}`}
            </DialogTitle>
            <DialogContent>
                <Stack
                    component="form"
                    id="shift-form"
                    spacing={2.5}
                    onSubmit={handleSubmit}
                    sx={{ pt: 1 }}
                >
                    <TextField
                        select
                        label="Volunteer role"
                        value={role}
                        onChange={(changeEvent) => setRole(changeEvent.target.value)}
                        fullWidth
                        slotProps={{
                            select: {
                                MenuProps: { disableScrollLock: true },
                            },
                        }}
                    >
                        {volunteerRoles.map((volunteerRole) => (
                            <MenuItem key={volunteerRole} value={volunteerRole}>
                                {volunteerRole}
                            </MenuItem>
                        ))}
                    </TextField>

                    <DateTimePicker
                        label="Shift starts"
                        value={start}
                        onChange={(value) => value && setStart(value)}
                        slotProps={{
                            textField: {
                                fullWidth: true,
                                required: true,
                            },
                            popper: {
                                sx: { zIndex: (currentTheme) => currentTheme.zIndex.modal + 1 },
                            },
                            dialog: {
                                disableScrollLock: true,
                                transitionDuration: 0,
                            },
                        }}
                    />

                    <CapacityField value={capacity} onChange={setCapacity} />

                    <FormControl>
                        <Typography component="label" id="shift-duration-label">
                            Shift length: {durationHours} {durationHours === 1 ? "hour" : "hours"}
                        </Typography>
                        <Slider
                            aria-labelledby="shift-duration-label"
                            value={durationHours}
                            onChange={(_, value) => setDurationHours(value)}
                            min={1}
                            max={6}
                            step={1}
                            marks
                            valueLabelDisplay="auto"
                        />
                    </FormControl>

                    <div className="notes-field">
                        <label htmlFor="shift-notes">Shift notes (optional)</label>
                        <TextareaAutosize
                            id="shift-notes"
                            minRows={3}
                            value={notes}
                            onChange={(changeEvent) => setNotes(changeEvent.target.value)}
                            placeholder="Share a short instruction for this shift"
                        />
                    </div>

                    <Typography className="field-help">
                        <Tooltip title="The number of available volunteer places for this shift.">
                            <FiInfo aria-label="Capacity help" />
                        </Tooltip>
                        Capacity is checked again when assignments are saved.
                    </Typography>
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button type="submit" form="shift-form" variant="contained">
                    {isEditing ? "Save shift" : "Add shift"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ShiftDialog;
