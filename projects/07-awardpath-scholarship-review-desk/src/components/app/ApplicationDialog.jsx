// File: ApplicationDialog.jsx
// Purpose: Show an application summary in a URL-controlled, scroll-safe detail dialog.

import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Typography,
} from "@mui/material";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { formatCurrency, formatDate } from "../../utils/formatters.js";
import StatusChip from "../ui/StatusChip.jsx";

const ApplicationDialog = ({ application, open, onClose }) => {
    const navigate = useNavigate();

    if (!application) {
        return null;
    }

    return (
        <Dialog
            open={open}
            onClose={onClose}
            disableScrollLock
            transitionDuration={0}
            fullWidth
            maxWidth="sm"
            aria-labelledby="application-dialog-title"
        >
            <DialogTitle id="application-dialog-title" className="dialog-heading">
                <span>Application details</span>
                <Button
                    className="dialog-close-button"
                    aria-label="Close application details"
                    onClick={onClose}
                >
                    <FiX aria-hidden="true" />
                </Button>
            </DialogTitle>
            <DialogContent dividers>
                <Box className="application-detail-heading">
                    <Box className="person-avatar" aria-hidden="true">
                        {application.name.split(" ").map((part) => part[0]).join("")}
                    </Box>
                    <Box>
                        <Typography component="h2">{application.name}</Typography>
                        <Typography className="muted-copy">{application.email}</Typography>
                    </Box>
                    <StatusChip status={application.status} />
                </Box>
                <Box className="detail-grid">
                    <Box>
                        <span>Program</span>
                        <strong>{application.program}</strong>
                    </Box>
                    <Box>
                        <span>School</span>
                        <strong>{application.school}</strong>
                    </Box>
                    <Box>
                        <span>Submitted</span>
                        <strong>{formatDate(application.submitted)}</strong>
                    </Box>
                    <Box>
                        <span>Requested amount</span>
                        <strong>{formatCurrency(application.requestedAmount)}</strong>
                    </Box>
                    <Box>
                        <span>Academic standing</span>
                        <strong>{application.gpa}</strong>
                    </Box>
                    <Box>
                        <span>Assigned reviewer</span>
                        <strong>{application.reviewer}</strong>
                    </Box>
                </Box>
                <Box className="essay-block">
                    <Typography component="h3">Applicant statement</Typography>
                    <Typography>{application.essay}</Typography>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Close</Button>
                <Button
                    variant="contained"
                    endIcon={<FiArrowUpRight aria-hidden="true" />}
                    onClick={() => navigate(`/reviews?app=${application.id}`)}
                >
                    Open review
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ApplicationDialog;
