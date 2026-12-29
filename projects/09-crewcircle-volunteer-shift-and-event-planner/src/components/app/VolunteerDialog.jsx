/* VolunteerDialog.jsx - Adds or updates one volunteer and their availability. */
import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    FormLabel,
    MenuItem,
    Radio,
    RadioGroup,
    Slider,
    Stack,
    TextField,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { volunteerRoles } from "../../data/crewData.js";

const VolunteerDialog = ({ open, volunteer, onClose, onSave }) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const [form, setForm] = useState({
        name: volunteer?.name ?? "",
        email: volunteer?.email ?? "",
        phone: volunteer?.phone ?? "",
        role: volunteer?.role ?? volunteerRoles[0],
        availability: volunteer?.availability ?? "Flexible",
        weeklyHours: volunteer?.weeklyHours ?? 8,
        note: volunteer?.note ?? "",
    });
    const isEditing = Boolean(volunteer?.id);

    const updateField = (field) => (changeEvent) => {
        setForm((currentForm) => ({
            ...currentForm,
            [field]: changeEvent.target.value,
        }));
    };

    const handleSubmit = (submitEvent) => {
        submitEvent.preventDefault();
        onSave({ ...volunteer, ...form, weeklyHours: Number(form.weeklyHours) });
        onClose();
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
            aria-labelledby="volunteer-dialog-title"
        >
            <DialogTitle id="volunteer-dialog-title">
                {isEditing ? "Edit volunteer" : "Add a volunteer"}
            </DialogTitle>
            <DialogContent>
                <Stack
                    component="form"
                    id="volunteer-form"
                    spacing={2}
                    onSubmit={handleSubmit}
                    sx={{ pt: 1 }}
                >
                    <TextField
                        label="Full name"
                        value={form.name}
                        onChange={updateField("name")}
                        autoFocus
                        required
                        fullWidth
                    />
                    <TextField
                        label="Email address"
                        type="email"
                        value={form.email}
                        onChange={updateField("email")}
                        required
                        fullWidth
                    />
                    <TextField
                        label="Phone number"
                        type="tel"
                        value={form.phone}
                        onChange={updateField("phone")}
                        fullWidth
                    />
                    <TextField
                        select
                        label="Preferred role"
                        value={form.role}
                        onChange={updateField("role")}
                        fullWidth
                        slotProps={{
                            select: {
                                MenuProps: { disableScrollLock: true },
                            },
                        }}
                    >
                        {volunteerRoles.map((role) => (
                            <MenuItem key={role} value={role}>
                                {role}
                            </MenuItem>
                        ))}
                    </TextField>
                    <FormControl>
                        <FormLabel id="availability-label">Availability</FormLabel>
                        <RadioGroup
                            row
                            aria-labelledby="availability-label"
                            value={form.availability}
                            onChange={updateField("availability")}
                        >
                            {["Weekdays", "Weekends", "Flexible"].map((availability) => (
                                <FormControlLabel
                                    key={availability}
                                    value={availability}
                                    control={<Radio size="small" />}
                                    label={availability}
                                />
                            ))}
                        </RadioGroup>
                    </FormControl>
                    <FormControl>
                        <Typography component="label" id="weekly-hours-label">
                            Weekly hours offered: {form.weeklyHours}
                        </Typography>
                        <Slider
                            aria-labelledby="weekly-hours-label"
                            value={form.weeklyHours}
                            onChange={(_, value) =>
                                setForm((currentForm) => ({
                                    ...currentForm,
                                    weeklyHours: value,
                                }))
                            }
                            min={1}
                            max={24}
                            step={1}
                            valueLabelDisplay="auto"
                        />
                    </FormControl>
                    <TextField
                        label="Organizer note"
                        value={form.note}
                        onChange={updateField("note")}
                        multiline
                        minRows={2}
                        fullWidth
                    />
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button type="submit" form="volunteer-form" variant="contained">
                    {isEditing ? "Save volunteer" : "Add volunteer"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default VolunteerDialog;
