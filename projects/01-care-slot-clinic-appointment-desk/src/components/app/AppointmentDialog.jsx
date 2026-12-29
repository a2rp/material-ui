// AppointmentDialog.jsx - Creates or edits a booking with patient, provider, service, date, and time.
import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    Stack,
    TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";
import { TbCalendarPlus, TbX } from "react-icons/tb";

// Use the first available choices to make a new booking form quick to fill in.
const createBlankAppointment = (patients, providers, services) => ({
    patientId: patients[0]?.id ?? "",
    providerId: providers[0]?.id ?? "",
    service: services[0]?.name ?? "",
    date: dayjs().format("YYYY-MM-DD"),
    time: "09:00",
    status: "Confirmed",
    reason: "",
});

function AppointmentDialog({ open, appointment, patients, providers, services, onClose, onSave }) {
    // The parent gives this dialog a fresh key each time a new booking is opened.
    const [form, setForm] = useState(() => (
        appointment ? { ...appointment } : createBlankAppointment(patients, providers, services)
    ));
    const [error, setError] = useState("");

    // Keep each form control change inside the appointment draft until Save is pressed.
    const updateField = (field) => (event) => {
        setForm((current) => ({ ...current, [field]: event.target.value }));
    };

    const submitForm = (event) => {
        event.preventDefault();

        if (!form.patientId || !form.providerId || !form.service || !form.date || !form.time) {
            setError("Choose a patient, provider, service, date, and time.");
            return;
        }

        const saveError = onSave({ ...form, id: appointment?.id });
        if (saveError) setError(saveError);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            transitionDuration={0}
            aria-labelledby="appointment-dialog-title"
        >
            <form onSubmit={submitForm}>
                <DialogTitle id="appointment-dialog-title">
                    {appointment ? "Edit appointment" : "Book an appointment"}
                </DialogTitle>
                <DialogContent>
                    {/* These fields collect the information needed for an appointment slot. */}
                    <Stack spacing={2} className="dialog-fields">
                        <TextField select label="Patient" value={form.patientId} onChange={updateField("patientId")} required fullWidth MenuProps={{ disableScrollLock: true }}>
                            {patients.map((patient) => <MenuItem key={patient.id} value={patient.id}>{patient.name}</MenuItem>)}
                        </TextField>
                        <TextField select label="Care provider" value={form.providerId} onChange={updateField("providerId")} required fullWidth MenuProps={{ disableScrollLock: true }}>
                            {providers.map((provider) => <MenuItem key={provider.id} value={provider.id}>{provider.name} | {provider.specialty}</MenuItem>)}
                        </TextField>
                        <TextField select label="Visit type" value={form.service} onChange={updateField("service")} required fullWidth MenuProps={{ disableScrollLock: true }}>
                            {services.map((service) => <MenuItem key={service.name} value={service.name}>{service.name} | {service.duration} min</MenuItem>)}
                        </TextField>
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <DatePicker
                                label="Appointment date"
                                value={dayjs(form.date)}
                                onChange={(value) => value?.isValid() && setForm((current) => ({ ...current, date: value.format("YYYY-MM-DD") }))}
                                slotProps={{
                                    textField: { fullWidth: true, required: true },
                                    dialog: { disableScrollLock: true, transitionDuration: 0 },
                                }}
                            />
                            <TimePicker
                                label="Start time"
                                value={dayjs(`${form.date}T${form.time}`)}
                                onChange={(value) => value?.isValid() && setForm((current) => ({ ...current, time: value.format("HH:mm") }))}
                                slotProps={{
                                    textField: { fullWidth: true, required: true },
                                    dialog: { disableScrollLock: true, transitionDuration: 0 },
                                }}
                            />
                        </Stack>
                        <TextField
                            label="Visit note"
                            value={form.reason}
                            onChange={updateField("reason")}
                            placeholder="Optional note for the care team"
                            multiline
                            minRows={2}
                            fullWidth
                        />
                        {error && <p className="form-error" role="alert">{error}</p>}
                    </Stack>
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={onClose} startIcon={<TbX />}>Cancel</Button>
                    <Button type="submit" variant="contained" startIcon={<TbCalendarPlus />}>
                        {appointment ? "Save changes" : "Book appointment"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

export default AppointmentDialog;
