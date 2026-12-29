// File: MemberDialog.jsx
// Use: Collect the details needed to invite or edit a workspace member.
// Work: Validates the form and returns the cleaned member values to TeamPage.
import { useState } from "react";
import { Alert, Box, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Stack, TextField } from "@mui/material";
import { LuSave, LuUserPlus, LuX } from "react-icons/lu";

import ActionButton from "../ui/ActionButton";

const emptyForm = { name: "", email: "", team: "Product", role: "Member", status: "Invited" };
const roles = ["Admin", "Manager", "Member", "Viewer"];
const teams = ["Product", "Engineering", "Design", "Customer success", "Operations"];
const statuses = ["Active", "Invited", "Suspended"];

const MemberDialog = ({ open, onClose, onSave, initialMember }) => {
    // Editing starts with the chosen member's values; inviting starts with blank defaults.
    const [form, setForm] = useState(initialMember ?? emptyForm);
    const [error, setError] = useState("");

    // Update only the field that changed in the form.
    const change = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
    const submit = (event) => {
        event.preventDefault();
        // Check required details before sending values back to the page.
        if (!form.name.trim()) return setError("Enter the member's name.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter a valid email address.");
        onSave({ ...form, name: form.name.trim(), email: form.email.trim() });
    };

    return (
        <Dialog open={open} onClose={onClose} disableScrollLock fullWidth maxWidth="sm" aria-labelledby="member-dialog-title">
            <Box component="form" onSubmit={submit}>
                <DialogTitle id="member-dialog-title">{initialMember ? "Edit member" : "Invite a team member"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ pt: 1 }}>
                        <TextField autoFocus label="Full name" value={form.name} onChange={change("name")} required fullWidth />
                        <TextField label="Email address" type="email" value={form.email} onChange={change("email")} required fullWidth />
                        <FormControl fullWidth>
                            <InputLabel id="member-team-label">Team</InputLabel>
                            <Select labelId="member-team-label" label="Team" value={form.team} onChange={change("team")} MenuProps={{ disableScrollLock: true }}>
                                {teams.map((team) => <MenuItem key={team} value={team}>{team}</MenuItem>)}
                            </Select>
                        </FormControl>
                        <FormControl fullWidth>
                            <InputLabel id="member-role-label">Access role</InputLabel>
                            <Select labelId="member-role-label" label="Access role" value={form.role} onChange={change("role")} MenuProps={{ disableScrollLock: true }}>
                                {roles.map((role) => <MenuItem key={role} value={role}>{role}</MenuItem>)}
                            </Select>
                        </FormControl>
                        {initialMember && (
                            <FormControl fullWidth>
                                <InputLabel id="member-status-label">Status</InputLabel>
                                <Select labelId="member-status-label" label="Status" value={form.status} onChange={change("status")} MenuProps={{ disableScrollLock: true }}>
                                    {statuses.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                                </Select>
                            </FormControl>
                        )}
                        {error && <Alert severity="error">{error}</Alert>}
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <ActionButton onClick={onClose} icon={LuX}>Cancel</ActionButton>
                    <ActionButton type="submit" variant="contained" icon={initialMember ? LuSave : LuUserPlus}>
                        {initialMember ? "Save changes" : "Send invite"}
                    </ActionButton>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default MemberDialog;
