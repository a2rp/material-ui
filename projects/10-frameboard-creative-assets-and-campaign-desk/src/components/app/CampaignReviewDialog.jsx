// src/components/app/CampaignReviewDialog.jsx shows the selected campaign history.
import { useState } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";
import {
    Timeline,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineItem,
    TimelineSeparator,
} from "@mui/lab";
import { FiCheck, FiClock, FiUsers } from "react-icons/fi";

import StatusChip from "../ui/StatusChip.jsx";

const CampaignReviewDialog = ({ campaign, assets, onClose, onSave }) => {
    const [status, setStatus] = useState(campaign?.status ?? "Planning");
    const [owner, setOwner] = useState(campaign?.owner ?? "");

    if (!campaign) return null;
    const campaignAssets = assets.filter((asset) => asset.campaignId === campaign.id);

    const saveChanges = () => {
        const changes = [];
        if (status !== campaign.status) changes.push(`Status changed to ${status}`);
        if (owner !== campaign.owner) changes.push(`Owner changed to ${owner}`);
        const newHistory = changes.map((title) => ({ date: "Just now", title, person: owner }));
        onSave({ ...campaign, owner, status, history: [...newHistory, ...campaign.history] });
        onClose();
    };

    return (
        <Dialog
            open={Boolean(campaign)}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            disableScrollLock
            aria-labelledby="campaign-review-title"
        >
            <DialogTitle id="campaign-review-title" className="dialog-title">
                <span>Campaign review</span>
                <StatusChip status={status} />
            </DialogTitle>
            <DialogContent dividers>
                <Typography component="h2" variant="h2" className="dialog-campaign-name">
                    {campaign.name}
                </Typography>
                <Typography color="text.secondary">
                    {campaign.client} · {campaign.type}
                </Typography>
                <Box className="dialog-fields">
                    <TextField
                        select
                        label="Campaign status"
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                        size="small"
                        fullWidth
                        slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                    >
                        {["Planning", "In progress", "In review", "Ready"].map((option) => (
                            <MenuItem key={option} value={option}>
                                {option}
                            </MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        label="Campaign owner"
                        value={owner}
                        onChange={(event) => setOwner(event.target.value)}
                        size="small"
                        fullWidth
                    />
                </Box>
                <div className="campaign-detail-stats">
                    <div>
                        <FiUsers aria-hidden="true" />
                        <span>Review team</span>
                        <strong>{campaign.owner}, Iris Bell</strong>
                    </div>
                    <div>
                        <FiClock aria-hidden="true" />
                        <span>Due date</span>
                        <strong>{campaign.due}</strong>
                    </div>
                    <div>
                        <FiCheck aria-hidden="true" />
                        <span>Approvals</span>
                        <strong>{campaign.approvals} signed off</strong>
                    </div>
                </div>
                <Divider sx={{ my: 2 }} />
                <div className="campaign-content-heading">
                    <Typography variant="h3">Campaign content</Typography>
                    <span>{campaignAssets.length} linked assets</span>
                </div>
                {campaignAssets.length ? (
                    <div className="campaign-content-list">
                        {campaignAssets.map((asset) => (
                            <div className="campaign-content-row" key={asset.id}>
                                <span className="campaign-content-type">{asset.type}</span>
                                <strong>{asset.title}</strong>
                                <StatusChip status={asset.status} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <Typography className="campaign-no-assets" color="text.secondary">
                        No creative files are linked to this campaign yet.
                    </Typography>
                )}
                <Divider sx={{ my: 2 }} />
                <Typography variant="h3">Recent activity</Typography>
                <Timeline className="campaign-timeline" position="right">
                    {campaign.history.map((entry, index) => (
                        <TimelineItem key={`${entry.date}-${entry.title}`}>
                            <TimelineSeparator>
                                <TimelineDot
                                    color={index === 0 ? "primary" : "grey"}
                                    variant={index === 0 ? "filled" : "outlined"}
                                />
                                {index < campaign.history.length - 1 && <TimelineConnector />}
                            </TimelineSeparator>
                            <TimelineContent>
                                <strong>{entry.title}</strong>
                                <span>
                                    {entry.person} · {entry.date}
                                </span>
                            </TimelineContent>
                        </TimelineItem>
                    ))}
                </Timeline>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Close</Button>
                <Button variant="contained" onClick={saveChanges}>
                    Save campaign
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CampaignReviewDialog;
