/* EventDialog.jsx - Creates or edits an event's basic details and date. */
import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    TextField,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

const EventDialog = ({ open, event, onClose, onSave }) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("sm"));
    const [form, setForm] = useState({
        title: event?.title ?? "",
        location: event?.location ?? "",
        date: event?.date ?? dayjs().add(1, "week").format("YYYY-MM-DD"),
        description: event?.description ?? "",
    });
    const isEditing = Boolean(event?.id);

    const updateField = (field) => (changeEvent) => {
        setForm((currentForm) => ({
            ...currentForm,
            [field]: changeEvent.target.value,
        }));
    };

    const handleSubmit = (submitEvent) => {
        submitEvent.preventDefault();
        onSave({ ...event, ...form });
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
            aria-labelledby="event-dialog-title"
        >
            <DialogTitle id="event-dialog-title">
                {isEditing ? "Edit event" : "Create an event"}
            </DialogTitle>
            <DialogContent>
                <Stack
                    component="form"
                    id="event-form"
                    spacing={2}
                    onSubmit={handleSubmit}
                    sx={{ pt: 1 }}
                >
                    <TextField
                        label="Event name"
                        value={form.title}
                        onChange={updateField("title")}
                        required
                        autoFocus
                        fullWidth
                    />
                    <TextField
                        label="Location"
                        value={form.location}
                        onChange={updateField("location")}
                        required
                        fullWidth
                    />
                    <DatePicker
                        label="Event date"
                        value={dayjs(form.date)}
                        onChange={(value) =>
                            setForm((currentForm) => ({
                                ...currentForm,
                                date: value?.format("YYYY-MM-DD") ?? currentForm.date,
                            }))
                        }
                        slotProps={{
                            textField: {
                                required: true,
                                fullWidth: true,
                            },
                            dialog: {
                                disableScrollLock: true,
                                transitionDuration: 0,
                            },
                        }}
                    />
                    <TextField
                        label="Short description"
                        value={form.description}
                        onChange={updateField("description")}
                        multiline
                        minRows={2}
                        fullWidth
                    />
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button type="submit" form="event-form" variant="contained">
                    {isEditing ? "Save event" : "Create event"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default EventDialog;
