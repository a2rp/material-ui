// File: ReviewDialog.jsx
// Purpose: Assign a reviewer, score the shared rubric, and save a recommendation in demo state.

import { useState } from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from "@mui/material";
import { FiCheck, FiX } from "react-icons/fi";

import { reviewerOptions, reviewCriteria } from "../../data/applications.js";
import { formatCurrency } from "../../utils/formatters.js";

const emptyScores = { impact: 3, readiness: 3, clarity: 3, alignment: 3 };

const getInitialReviewValues = (application) => ({
    reviewer:
        !application || application.reviewer === "Unassigned"
            ? reviewerOptions[0]
            : application.reviewer,
    scores:
        application && Object.values(application.scores || {}).some((score) => score > 0)
            ? application.scores
            : emptyScores,
    recommendation: application?.status === "Awarded" ? "Award" : "Shortlist",
    awardAmount: String(application?.awardAmount || application?.requestedAmount || 60000),
    notes: application?.reviewNotes || "",
});

const ReviewDialog = ({ application, open, onClose, onSave }) => {
    const [reviewValues, setReviewValues] = useState(() => getInitialReviewValues(application));
    const { reviewer, scores, recommendation, awardAmount, notes } = reviewValues;

    if (!application) {
        return null;
    }

    const handleScoreChange = (criterion, value) => {
        setReviewValues((currentValues) => ({
            ...currentValues,
            scores: {
                ...currentValues.scores,
                [criterion]: Math.min(5, Math.max(1, Number(value) || 1)),
            },
        }));
    };

    const handleSave = () => {
        const nextStatus =
            recommendation === "Decline"
                ? "Declined"
                : recommendation === "Award"
                  ? "Awarded"
                  : "Shortlisted";

        onSave(application.id, {
            status: nextStatus,
            reviewer,
            scores,
            reviewNotes: notes,
            ...(nextStatus === "Awarded"
                ? { awardAmount: Math.max(0, Number(awardAmount) || 0) }
                : {}),
        });
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            disableScrollLock
            transitionDuration={0}
            fullWidth
            maxWidth="sm"
            aria-labelledby="review-dialog-title"
        >
            <DialogTitle id="review-dialog-title" className="dialog-heading">
                <span>Review {application.name}</span>
                <Button
                    className="dialog-close-button"
                    aria-label="Close review"
                    onClick={onClose}
                >
                    <FiX aria-hidden="true" />
                </Button>
            </DialogTitle>
            <DialogContent dividers>
                <Typography className="review-context">
                    {application.program} <span aria-hidden="true">·</span> Requested{" "}
                    {formatCurrency(application.requestedAmount)}
                </Typography>

                <FormControl fullWidth className="dialog-field">
                    <InputLabel id="reviewer-label">Reviewer</InputLabel>
                    <Select
                        labelId="reviewer-label"
                        label="Reviewer"
                        value={reviewer}
                        onChange={(event) =>
                            setReviewValues((current) => ({
                                ...current,
                                reviewer: event.target.value,
                            }))
                        }
                        MenuProps={{ disableScrollLock: true }}
                    >
                        {reviewerOptions.map((option) => (
                            <MenuItem key={option} value={option}>{option}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <Box className="rubric-list">
                    <Typography component="h3">Score the application</Typography>
                    {reviewCriteria.map(({ key, label }) => (
                        <Box className="rubric-row" key={key}>
                            <Typography>{label}</Typography>
                            <TextField
                                type="number"
                                value={scores[key]}
                                onChange={(event) => handleScoreChange(key, event.target.value)}
                                slotProps={{
                                    htmlInput: {
                                        min: 1,
                                        max: 5,
                                        step: 1,
                                        "aria-label": `${label} score from 1 to 5`,
                                    },
                                }}
                                size="small"
                            />
                        </Box>
                    ))}
                    <Typography className="rubric-help">Use 1 for developing and 5 for excellent.</Typography>
                </Box>

                <FormControl fullWidth className="dialog-field">
                    <InputLabel id="recommendation-label">Recommendation</InputLabel>
                    <Select
                        labelId="recommendation-label"
                        label="Recommendation"
                        value={recommendation}
                        onChange={(event) =>
                            setReviewValues((current) => ({
                                ...current,
                                recommendation: event.target.value,
                            }))
                        }
                        MenuProps={{ disableScrollLock: true }}
                    >
                        <MenuItem value="Shortlist">Shortlist</MenuItem>
                        <MenuItem value="Award">Award</MenuItem>
                        <MenuItem value="Decline">Decline</MenuItem>
                    </Select>
                </FormControl>

                {recommendation === "Award" && (
                    <TextField
                        className="dialog-field"
                        label="Recommended award amount"
                        type="number"
                        value={awardAmount}
                        onChange={(event) =>
                            setReviewValues((current) => ({
                                ...current,
                                awardAmount: event.target.value,
                            }))
                        }
                        slotProps={{ htmlInput: { min: 0, step: 5000 } }}
                        fullWidth
                    />
                )}

                <TextField
                    className="dialog-field"
                    label="Review notes"
                    value={notes}
                    onChange={(event) =>
                        setReviewValues((current) => ({
                            ...current,
                            notes: event.target.value,
                        }))
                    }
                    multiline
                    minRows={3}
                    fullWidth
                    placeholder="Add a short reason for the recommendation"
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained" startIcon={<FiCheck aria-hidden="true" />} onClick={handleSave}>
                    Save review
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ReviewDialog;
