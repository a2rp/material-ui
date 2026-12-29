// RegistrationDialog.jsx
// Use: Guide a visitor through event choice, attendee details, session selection, and review.
import { useState } from "react";
import {
    Box,
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Stack,
    Step,
    StepLabel,
    Stepper,
    TextField,
    Typography,
} from "@mui/material";
import { FiArrowLeft, FiArrowRight, FiCalendar, FiCheck, FiX } from "react-icons/fi";

import { events, formatEventDate, getEventById } from "../../data/eventSeed.js";

const steps = ["Choose an event", "Your details", "Review"];

const RegistrationDialog = ({ open, defaultEventId, onClose, onRegister }) => {
    const today = new Date();
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const upcomingEvents = events.filter((event) => event.date >= todayKey);

    const [activeStep, setActiveStep] = useState(0);
    const [form, setForm] = useState({ eventId: defaultEventId || upcomingEvents[0]?.id || "", name: "", email: "", organization: "", sessionIds: [] });

    const selectedEvent = getEventById(form.eventId);
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const canContinue = activeStep === 0
        ? Boolean(form.eventId)
        : activeStep === 1
            ? Boolean(form.name.trim()) && emailIsValid
            : true;

    const updateForm = (field, value) => setForm((currentForm) => ({ ...currentForm, [field]: value }));

    const chooseEvent = (eventId) => {
        setForm((currentForm) => ({ ...currentForm, eventId, sessionIds: [] }));
    };

    const toggleSession = (sessionId) => {
        setForm((currentForm) => {
            const selected = currentForm.sessionIds.includes(sessionId);
            return {
                ...currentForm,
                sessionIds: selected
                    ? currentForm.sessionIds.filter((id) => id !== sessionId)
                    : [...currentForm.sessionIds, sessionId],
            };
        });
    };

    const finishRegistration = () => {
        if (!selectedEvent) return;
        onRegister({ ...form, name: form.name.trim(), email: form.email.trim(), organization: form.organization.trim() });
    };

    return (
        // Dialog holds the full registration task and keeps long content inside its paper.
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="sm"
            fullWidth
            scroll="paper"
            disableScrollLock
            transitionDuration={0}
            aria-labelledby="registration-dialog-title"
        >
            <DialogTitle id="registration-dialog-title" className="dialog-title">
                <FiCalendar aria-hidden="true" />
                <span>Register for an event</span>
            </DialogTitle>
            <DialogContent className="registration-dialog-content">
                {/* Stepper shows progress through event choice, attendee details, and review. */}
                <Stepper activeStep={activeStep} alternativeLabel className="registration-stepper">
                    {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
                </Stepper>

                {activeStep === 0 && (
                    // Event cards choose the event and keep Continue tied to that choice.
                    <Box className="registration-step-content">
                        <Typography variant="subtitle1" fontWeight={650}>Choose an upcoming event</Typography>
                        <Stack spacing={1.25}>
                            {upcomingEvents.length ? upcomingEvents.map((event) => (
                                <Button
                                    key={event.id}
                                    className={`event-choice${form.eventId === event.id ? " is-selected" : ""}`}
                                    onClick={() => chooseEvent(event.id)}
                                    aria-pressed={form.eventId === event.id}
                                >
                                    <Box className="event-choice-copy">
                                        <Typography fontWeight={650}>{event.title}</Typography>
                                        <Typography variant="body2">{formatEventDate(event.date)} · {event.city}</Typography>
                                    </Box>
                                    {form.eventId === event.id && <FiCheck aria-hidden="true" />}
                                </Button>
                            )) : (
                                <Typography variant="body2" color="text.secondary">
                                    There are no upcoming events open for registration.
                                </Typography>
                            )}
                        </Stack>
                    </Box>
                )}

                {activeStep === 1 && selectedEvent && (
                    // Controlled fields keep the entered values in this form's React state.
                    <Box className="registration-step-content">
                        <Typography variant="subtitle1" fontWeight={650}>Your details</Typography>
                        <TextField label="Full name" value={form.name} onChange={(event) => updateForm("name", event.target.value)} autoComplete="name" fullWidth required />
                        <TextField label="Email address" type="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} autoComplete="email" fullWidth required error={Boolean(form.email) && !emailIsValid} helperText={form.email && !emailIsValid ? "Enter a valid email address." : "We will use this for your event confirmation."} />
                        <TextField label="Organization (optional)" value={form.organization} onChange={(event) => updateForm("organization", event.target.value)} autoComplete="organization" fullWidth />
                        <Box>
                            <Typography variant="subtitle2" fontWeight={650}>Choose sessions</Typography>
                            <Typography variant="body2" color="text.secondary" className="form-hint">Select the sessions you plan to attend.</Typography>
                            {/* Each labeled checkbox adds or removes one session from the registration. */}
                            <Stack className="session-choice-list">
                                {selectedEvent.sessions.map((session) => (
                                    <FormControlLabel
                                        key={session.id}
                                        control={<Checkbox checked={form.sessionIds.includes(session.id)} onChange={() => toggleSession(session.id)} />}
                                        label={<span>{session.title}<small className="session-time">{session.time}</small></span>}
                                    />
                                ))}
                            </Stack>
                        </Box>
                    </Box>
                )}

                {activeStep === 2 && selectedEvent && (
                    // Review shows the data that will be sent to the app state.
                    <Box className="registration-step-content review-summary">
                        <Typography variant="subtitle1" fontWeight={650}>Check your registration</Typography>
                        <Box className="review-line"><Typography>Event</Typography><Typography>{selectedEvent.title}</Typography></Box>
                        <Box className="review-line"><Typography>Date</Typography><Typography>{formatEventDate(selectedEvent.date)}</Typography></Box>
                        <Box className="review-line"><Typography>Name</Typography><Typography>{form.name}</Typography></Box>
                        <Box className="review-line"><Typography>Email</Typography><Typography>{form.email}</Typography></Box>
                        <Box className="review-line"><Typography>Sessions</Typography><Typography>{form.sessionIds.length || "No sessions selected"}</Typography></Box>
                        <Typography variant="body2" color="text.secondary">This demo keeps the registration in memory until the page is refreshed.</Typography>
                    </Box>
                )}
            </DialogContent>
            {/* Keep cancel, back, and continue actions together at the end of the dialog. */}
            <DialogActions className="registration-dialog-actions">
                <Button onClick={onClose} startIcon={<FiX aria-hidden="true" />}>Cancel</Button>
                {activeStep > 0 && (
                    <Button onClick={() => setActiveStep((step) => step - 1)} startIcon={<FiArrowLeft aria-hidden="true" />}>Back</Button>
                )}
                {activeStep < steps.length - 1 ? (
                    <Button variant="contained" onClick={() => setActiveStep((step) => step + 1)} disabled={!canContinue} endIcon={<FiArrowRight aria-hidden="true" />}>Continue</Button>
                ) : (
                    <Button variant="contained" onClick={finishRegistration} startIcon={<FiCheck aria-hidden="true" />}>Complete registration</Button>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default RegistrationDialog;
