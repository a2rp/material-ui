/* WorkOrderDialog.jsx - Creates or edits a maintenance visit with MUI form controls. */
import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from "@mui/material";
import { FiSave, FiX } from "react-icons/fi";

const toInputDate = (value) => {
    const date = value ? new Date(value) : new Date(Date.now() + 60 * 60 * 1000);
    if (Number.isNaN(date.getTime())) return "";
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

const WorkOrderDialog = ({ open, onClose, onSave, order, technicians }) => {
    const [form, setForm] = useState(() => order ?? { title: "", site: "Riverside Plant", asset: "", technician: technicians[0] ?? "", priority: "Normal", status: "Scheduled", start: toInputDate(), description: "" });

    const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    const submit = (event) => {
        event.preventDefault();
        const start = new Date(form.start);
        onSave({ ...form, id: form.id ?? `WO-${Date.now().toString().slice(-4)}`, start: start.toISOString(), end: new Date(start.getTime() + 60 * 60 * 1000).toISOString() });
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" disableScrollLock transitionDuration={0}>
            <form onSubmit={submit}>
                <DialogTitle>{order ? "Edit work order" : "Schedule a work order"}</DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={2} sx={{ pt: 1 }}>
                        <TextField required autoFocus name="title" label="Work order" value={form.title ?? ""} onChange={change} />
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <TextField required name="site" label="Site" value={form.site ?? ""} onChange={change} fullWidth />
                            <TextField required name="asset" label="Asset" value={form.asset ?? ""} onChange={change} fullWidth />
                        </Stack>
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <TextField select name="technician" label="Technician" value={form.technician ?? ""} onChange={change} fullWidth slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}>
                                {technicians.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
                            </TextField>
                            <TextField select name="priority" label="Priority" value={form.priority ?? "Normal"} onChange={change} fullWidth slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}>
                                {["Normal", "High", "Urgent"].map((value) => <MenuItem key={value} value={value}>{value}</MenuItem>)}
                            </TextField>
                        </Stack>
                        <TextField required type="datetime-local" name="start" label="Start" value={toInputDate(form.start)} onChange={change} InputLabelProps={{ shrink: true }} />
                        <TextField name="description" label="Job notes" value={form.description ?? ""} onChange={change} multiline minRows={3} />
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={onClose} startIcon={<FiX />}>Cancel</Button>
                    <Button type="submit" variant="contained" startIcon={<FiSave />}>Save work order</Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default WorkOrderDialog;
