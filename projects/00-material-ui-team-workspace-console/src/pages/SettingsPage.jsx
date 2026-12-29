// File: SettingsPage.jsx
// Use: Edit the workspace profile and member preferences.
// Work: Validates form values, saves them to session state, and supports resetting edits.
import { useState } from "react";
import {
    Alert,
    FormControlLabel,
    Snackbar,
    Stack,
    Switch,
    TextField,
    Typography,
} from "@mui/material";
import { LuBuilding2, LuRotateCcw, LuSave, LuSettings, LuSlidersHorizontal } from "react-icons/lu";

import PageIntro from "../components/ui/PageIntro";
import ActionButton from "../components/ui/ActionButton";
import BodyText from "../components/ui/BodyText";
import ContentPanel from "../components/ui/ContentPanel";
import IconHeading from "../components/ui/IconHeading";
import PageSection from "../components/ui/PageSection";

const SettingsPage = ({ settings, saveSettings }) => {
    // The form is edited locally and copied into shared state only after Save.
    const [form, setForm] = useState(settings);
    const [notice, setNotice] = useState(false);
    const [error, setError] = useState("");

    const update = (key) => (event) => {
        // Checkboxes expose checked; text fields expose value.
        const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
        setForm((current) => ({ ...current, [key]: value }));
        setError("");
    };

    const submit = (event) => {
        event.preventDefault();
        // Keep invalid values out of shared state and show a clear correction message.
        if (!form.name.trim()) return setError("Enter a workspace name.");
        if (!/^[a-z0-9-]+\.[a-z]{2,}$/i.test(form.domain.trim())) return setError("Enter a domain such as workspace.example.com.");
        saveSettings({ ...form, name: form.name.trim(), domain: form.domain.trim().toLowerCase(), description: form.description.trim() });
        setNotice(true);
    };

    return (
        <PageSection>
            <PageIntro
                icon={LuSettings}
                eyebrow="WORKSPACE PREFERENCES"
                title="Workspace settings"
                description="Update the workspace profile and decide how people can join and receive updates."
            />
            {/* Submit validates the values before saving them to workspace state. */}
            <ContentPanel>
                <Stack component="form" spacing={2.5} onSubmit={submit} sx={{ maxWidth: 760 }}>
                        <IconHeading icon={LuBuilding2} fontWeight={700}>Workspace profile</IconHeading>
                        <TextField label="Workspace name" value={form.name} onChange={update("name")} required fullWidth />
                        <TextField label="Workspace domain" value={form.domain} onChange={update("domain")} helperText="Used as the example email domain in this local demo." required fullWidth />
                        <TextField label="Description" value={form.description} onChange={update("description")} multiline minRows={3} fullWidth />
                        <IconHeading icon={LuSlidersHorizontal} fontWeight={700} sx={{ pt: 1 }}>Member preferences</IconHeading>
                        <FormControlLabel
                            control={<Switch checked={form.allowInvites} onChange={update("allowInvites")} />}
                            label={<Stack><Typography variant="body2" fontWeight={650}>Allow member invitations</Typography><BodyText variant="caption">Let workspace admins add people from the Team page.</BodyText></Stack>}
                            sx={{ alignItems: "flex-start", mx: 0, gap: 1, "& .MuiSwitch-root": { mt: -0.5 } }}
                        />
                        <FormControlLabel
                            control={<Switch checked={form.weeklyDigest} onChange={update("weeklyDigest")} />}
                            label={<Stack><Typography variant="body2" fontWeight={650}>Weekly activity digest</Typography><BodyText variant="caption">Show the preference for a weekly summary. No email is sent by this demo.</BodyText></Stack>}
                            sx={{ alignItems: "flex-start", mx: 0, gap: 1, "& .MuiSwitch-root": { mt: -0.5 } }}
                        />
                        {error && <Alert severity="error">{error}</Alert>}
                        <Stack direction="row" spacing={1.5}>
                            <ActionButton type="submit" variant="contained" icon={LuSave}>Save workspace settings</ActionButton>
                            {/* Reset discards unsaved edits and restores the current workspace values. */}
                            <ActionButton type="button" icon={LuRotateCcw} onClick={() => { setForm(settings); setError(""); }}>
                                Reset changes
                            </ActionButton>
                        </Stack>
                </Stack>
            </ContentPanel>
            <Alert severity="info">Settings apply for this session and reset when the page reloads. No workspace server or email delivery is connected.</Alert>
            <Snackbar open={notice} autoHideDuration={3000} onClose={() => setNotice(false)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert onClose={() => setNotice(false)} severity="success" variant="filled">Workspace settings saved.</Alert>
            </Snackbar>
        </PageSection>
    );
};

export default SettingsPage;
