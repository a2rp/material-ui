// src/components/app/NewCampaignDialog.jsx creates one in-memory campaign.
import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
} from "@mui/material";

const emptyForm = {
    name: "",
    client: "",
    owner: "Maya Chen",
    due: "Jan 31, 2027",
    type: "Brand campaign",
};

const NewCampaignDialog = ({ open, onClose, onCreate }) => {
    const [form, setForm] = useState(emptyForm);
    const changeField = (field) => (event) =>
        setForm((current) => ({ ...current, [field]: event.target.value }));

    const createCampaign = () => {
        if (!form.name.trim() || !form.client.trim()) return;
        onCreate({
            id: `campaign-${Date.now()}`,
            ...form,
            status: "Planning",
            budget: 10000,
            spend: 0,
            reach: 0,
            approvals: "0 of 3",
            color: "#8880c8",
            history: [
                { date: "Just now", title: "Campaign workspace created", person: form.owner },
            ],
        });
        setForm(emptyForm);
        onClose();
    };

    const closeDialog = () => {
        setForm(emptyForm);
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={closeDialog}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            aria-labelledby="new-campaign-title"
        >
            <DialogTitle id="new-campaign-title">Plan a campaign</DialogTitle>
            <DialogContent className="new-campaign-fields">
                <TextField
                    autoFocus
                    label="Campaign name"
                    value={form.name}
                    onChange={changeField("name")}
                    required
                    fullWidth
                />
                <TextField
                    label="Client or brand"
                    value={form.client}
                    onChange={changeField("client")}
                    required
                    fullWidth
                />
                <TextField
                    label="Campaign type"
                    value={form.type}
                    onChange={changeField("type")}
                    fullWidth
                />
                <TextField
                    select
                    label="Owner"
                    value={form.owner}
                    onChange={changeField("owner")}
                    fullWidth
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    {["Maya Chen", "Noah Kim", "Ari Patel", "Iris Bell"].map((owner) => (
                        <MenuItem key={owner} value={owner}>
                            {owner}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    label="Due date"
                    value={form.due}
                    onChange={changeField("due")}
                    fullWidth
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={closeDialog}>Cancel</Button>
                <Button
                    variant="contained"
                    onClick={createCampaign}
                    disabled={!form.name.trim() || !form.client.trim()}
                >
                    Create campaign
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default NewCampaignDialog;
