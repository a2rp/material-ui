/* AssignmentsPage.jsx - Moves volunteers onto shifts with a capacity guard. */
import { useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    FormControl,
    IconButton,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Popover,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { FiArrowLeft, FiArrowRight, FiInfo, FiUsers } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import VolunteerAvatar from "../components/ui/VolunteerAvatar.jsx";
import { formatDate, formatShiftRange, getAllShifts, getCoverage } from "../utils/crewUtils.js";

const AssignmentsPage = ({ events, volunteers, onUpdateShiftAssignments }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [infoAnchor, setInfoAnchor] = useState(null);
    const shifts = useMemo(() => getAllShifts(events), [events]);
    const requestedShiftId = searchParams.get("shift");
    const selectedShift =
        shifts.find((shift) => shift.id === requestedShiftId) ?? shifts[0] ?? null;
    const focusVolunteerId = searchParams.get("volunteer");
    const focusVolunteer = volunteers.find(
        (volunteer) => volunteer.id === focusVolunteerId,
    );
    const coverage = selectedShift ? getCoverage(selectedShift) : null;
    const assignedVolunteers = selectedShift
        ? volunteers.filter((volunteer) =>
              selectedShift.volunteerIds.includes(volunteer.id),
          )
        : [];
    const availableVolunteers = selectedShift
        ? volunteers.filter(
              (volunteer) => !selectedShift.volunteerIds.includes(volunteer.id),
          )
        : [];
    const normalizedSearch = search.trim().toLowerCase();
    const visibleAssigned = assignedVolunteers.filter((volunteer) =>
        `${volunteer.name} ${volunteer.role}`.toLowerCase().includes(normalizedSearch),
    );
    const visibleAvailable = availableVolunteers.filter((volunteer) =>
        `${volunteer.name} ${volunteer.role}`.toLowerCase().includes(normalizedSearch),
    );
    const selectedAvailableIds = selectedIds.filter((id) =>
        availableVolunteers.some((volunteer) => volunteer.id === id),
    );
    const selectedAssignedIds = selectedIds.filter((id) =>
        assignedVolunteers.some((volunteer) => volunteer.id === id),
    );

    const selectShift = (shiftId) => {
        setSelectedIds([]);
        setSearchParams({ shift: shiftId });
    };

    const toggleVolunteer = (volunteerId) => {
        setSelectedIds((currentIds) =>
            currentIds.includes(volunteerId)
                ? currentIds.filter((id) => id !== volunteerId)
                : [...currentIds, volunteerId],
        );
    };

    const moveVolunteers = (direction) => {
        if (!selectedShift || selectedIds.length === 0) {
            return;
        }

        const nextVolunteerIds =
            direction === "assign"
                ? [...selectedShift.volunteerIds, ...selectedAvailableIds]
                : selectedShift.volunteerIds.filter(
                      (volunteerId) => !selectedAssignedIds.includes(volunteerId),
                  );

        if (onUpdateShiftAssignments(selectedShift.eventId, selectedShift.id, nextVolunteerIds)) {
            setSelectedIds([]);
        }
    };

    const renderVolunteerList = (listVolunteers, listLabel) => (
        <List className="transfer-list" aria-label={listLabel} disablePadding>
            {listVolunteers.length > 0 ? (
                listVolunteers.map((volunteer) => (
                    <ListItemButton
                        key={volunteer.id}
                        selected={selectedIds.includes(volunteer.id)}
                        onClick={() => toggleVolunteer(volunteer.id)}
                        className="transfer-list-item"
                    >
                        <ListItemIcon className="transfer-checkbox">
                            <Checkbox
                                edge="start"
                                checked={selectedIds.includes(volunteer.id)}
                                tabIndex={-1}
                                disableRipple
                                slotProps={{
                                    input: {
                                        "aria-label": `Select ${volunteer.name}`,
                                    },
                                }}
                            />
                        </ListItemIcon>
                        <ListItemIcon className="transfer-avatar">
                            <VolunteerAvatar volunteer={volunteer} size={36} />
                        </ListItemIcon>
                        <ListItemText
                            primary={volunteer.name}
                            secondary={volunteer.role}
                            slotProps={{
                                primary: { fontWeight: 600, noWrap: true },
                                secondary: { noWrap: true },
                            }}
                        />
                        {focusVolunteerId === volunteer.id && (
                            <span className="focus-volunteer-label">Selected person</span>
                        )}
                    </ListItemButton>
                ))
            ) : (
                <Typography className="transfer-empty">
                    {normalizedSearch ? "No people match this search." : "No volunteers here yet."}
                </Typography>
            )}
        </List>
    );

    return (
        <Box className="page-container">
            <PageIntro
                eyebrow="SHIFT COVERAGE"
                title="Assignments"
                description="Choose a shift, select volunteers, and move them between the available and assigned lists."
                icon={FiUsers}
                action={
                    <IconButton
                        aria-label="About the assignment board"
                        data-title="How assignments work"
                        onClick={(clickEvent) => setInfoAnchor(clickEvent.currentTarget)}
                    >
                        <FiInfo aria-hidden="true" />
                    </IconButton>
                }
            />

            <Popover
                open={Boolean(infoAnchor)}
                anchorEl={infoAnchor}
                onClose={() => setInfoAnchor(null)}
                disableScrollLock
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <div className="assignment-help-popover">
                    <Typography fontWeight={650}>Move people between lists</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Select one or more volunteers, then use an arrow button. The shift
                        capacity is checked before any assignment is saved.
                    </Typography>
                </div>
            </Popover>

            <section className="content-surface assignment-surface">
                {shifts.length > 0 ? (
                    <>
                        <div className="assignment-toolbar">
                            <FormControl className="assignment-shift-select" size="small">
                                <TextField
                                    select
                                    label="Choose a shift"
                                    value={selectedShift.id}
                                    onChange={(changeEvent) => selectShift(changeEvent.target.value)}
                                    fullWidth
                                    slotProps={{
                                        select: {
                                            MenuProps: { disableScrollLock: true },
                                        },
                                    }}
                                >
                                    {shifts.map((shift) => (
                                        <MenuItem key={shift.id} value={shift.id}>
                                            {shift.eventTitle} · {shift.role} · {formatDate(shift.eventDate, "MMM D")}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            </FormControl>
                            <TextField
                                className="search-field"
                                label="Search volunteers"
                                placeholder="Search by name or role"
                                type="search"
                                size="small"
                                value={search}
                                onChange={(changeEvent) => setSearch(changeEvent.target.value)}
                            />
                        </div>

                        <div className="selected-shift-summary">
                            <div>
                                <Typography component="h2" fontWeight={650}>
                                    {selectedShift.eventTitle}
                                </Typography>
                                <Typography color="text.secondary">
                                    {selectedShift.role} · {formatDate(selectedShift.eventDate)} ·{" "}
                                    {formatShiftRange(
                                        selectedShift.start,
                                        selectedShift.durationHours,
                                    )}
                                </Typography>
                            </div>
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ alignItems: "center" }}
                            >
                                <Typography className="coverage-total">
                                    {coverage.assigned} / {coverage.capacity} assigned
                                </Typography>
                                <StatusChip assigned={coverage.assigned} capacity={coverage.capacity} />
                            </Stack>
                        </div>

                        {focusVolunteer && (
                            <Alert severity="info" className="focus-volunteer-alert">
                                The assignment board was opened from {focusVolunteer.name}'s roster card.
                                Select that person here to add or remove them from this shift.
                            </Alert>
                        )}

                        <div className="transfer-workspace">
                            <section className="transfer-panel">
                                <div className="transfer-panel-heading">
                                    <div>
                                        <Typography component="h3" fontWeight={650}>
                                            Available volunteers
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {availableVolunteers.length} not assigned to this shift
                                        </Typography>
                                    </div>
                                </div>
                                {renderVolunteerList(visibleAvailable, "Available volunteers")}
                            </section>

                            <div className="transfer-controls" aria-label="Move selected volunteers">
                                <Button
                                    variant="contained"
                                    aria-label="Assign selected volunteers"
                                    data-title="Assign selected volunteers"
                                    disabled={
                                        selectedAvailableIds.length === 0 ||
                                        coverage.assigned + selectedAvailableIds.length > coverage.capacity
                                    }
                                    onClick={() => moveVolunteers("assign")}
                                >
                                    <FiArrowRight aria-hidden="true" />
                                </Button>
                                <Button
                                    variant="outlined"
                                    aria-label="Remove selected assignments"
                                    data-title="Remove selected assignments"
                                    disabled={selectedAssignedIds.length === 0}
                                    onClick={() => moveVolunteers("remove")}
                                >
                                    <FiArrowLeft aria-hidden="true" />
                                </Button>
                            </div>

                            <section className="transfer-panel">
                                <div className="transfer-panel-heading">
                                    <div>
                                        <Typography component="h3" fontWeight={650}>
                                            Assigned volunteers
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {assignedVolunteers.length} of {selectedShift.capacity} places filled
                                        </Typography>
                                    </div>
                                    <Typography variant="caption" color="text.secondary">
                                        {coverage.remaining} open
                                    </Typography>
                                </div>
                                {renderVolunteerList(visibleAssigned, "Assigned volunteers")}
                            </section>
                        </div>

                        {coverage.remaining === 0 && (
                            <Alert severity="success" className="capacity-alert">
                                This shift is fully covered. Remove an assignment or increase capacity in Events and shifts to add someone.
                            </Alert>
                        )}
                    </>
                ) : (
                    <div className="empty-state">
                        <Typography variant="h2">No shifts to assign yet</Typography>
                        <Typography color="text.secondary">
                            Add an event and a shift before choosing volunteers.
                        </Typography>
                    </div>
                )}
            </section>
        </Box>
    );
};

export default AssignmentsPage;
