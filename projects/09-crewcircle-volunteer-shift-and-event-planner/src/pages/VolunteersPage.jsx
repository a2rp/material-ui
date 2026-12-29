/* VolunteersPage.jsx - Searches the roster and opens volunteer detail workflows. */
import { useMemo, useState } from "react";
import {
    Badge,
    Box,
    Button,
    ButtonGroup,
    Card,
    CardContent,
    IconButton,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { FiEdit2, FiMail, FiPhone, FiPlus, FiTrash2, FiUsers } from "react-icons/fi";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import VolunteerAvatar from "../components/ui/VolunteerAvatar.jsx";
import VolunteerDialog from "../components/app/VolunteerDialog.jsx";

const VolunteersPage = ({ volunteers, events, onSaveVolunteer, onDeleteVolunteer }) => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [view, setView] = useState("all");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedVolunteer, setSelectedVolunteer] = useState(null);
    const [volunteerToRemove, setVolunteerToRemove] = useState(null);

    const roster = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return volunteers
            .map((volunteer) => {
                const assignedShifts = events.flatMap((event) =>
                    event.shifts
                        .filter((shift) => shift.volunteerIds.includes(volunteer.id))
                        .map((shift) => ({ ...shift, event })),
                );
                const matchesSearch =
                    !normalizedSearch ||
                    `${volunteer.name} ${volunteer.email} ${volunteer.role}`
                        .toLowerCase()
                        .includes(normalizedSearch);
                const matchesView = view === "all" || assignedShifts.length === 0;

                return { ...volunteer, assignedShifts, matchesSearch, matchesView };
            })
            .filter((volunteer) => volunteer.matchesSearch && volunteer.matchesView)
            .sort((first, second) => first.name.localeCompare(second.name));
    }, [events, search, view, volunteers]);

    const openEditor = (volunteer = null) => {
        setSelectedVolunteer(volunteer);
        setDialogOpen(true);
    };

    return (
        <Box className="page-container">
            <PageIntro
                eyebrow="VOLUNTEER ROSTER"
                title="Volunteers"
                description="Keep contact details, preferred roles, and weekly availability together while you plan event shifts."
                icon={FiUsers}
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus aria-hidden="true" />}
                        onClick={() => openEditor()}
                    >
                        Add volunteer
                    </Button>
                }
            />

            <section className="content-surface volunteer-surface">
                <div className="list-toolbar">
                    <TextField
                        className="search-field"
                        label="Search volunteers"
                        placeholder="Search by name, email, or role"
                        type="search"
                        value={search}
                        onChange={(changeEvent) => setSearch(changeEvent.target.value)}
                        size="small"
                    />
                    <ButtonGroup size="small" aria-label="Volunteer roster view">
                        <Button
                            variant={view === "all" ? "contained" : "outlined"}
                            onClick={() => setView("all")}
                        >
                            Everyone
                        </Button>
                        <Button
                            variant={view === "unassigned" ? "contained" : "outlined"}
                            onClick={() => setView("unassigned")}
                        >
                            No shifts yet
                        </Button>
                    </ButtonGroup>
                </div>

                <div className="roster-summary">
                    <Typography color="text.secondary">
                        {roster.length} {roster.length === 1 ? "volunteer" : "volunteers"}
                        {view === "unassigned" ? " without a shift" : " in this view"}
                    </Typography>
                    <Typography color="text.secondary">
                        {volunteers.length} people in the demo roster
                    </Typography>
                </div>

                {roster.length > 0 ? (
                    <div className="volunteer-grid">
                        {roster.map((volunteer) => (
                            <Card className="volunteer-card" key={volunteer.id}>
                                <CardContent>
                                    <div className="volunteer-card-heading">
                                        <Stack
                                            direction="row"
                                            spacing={1.5}
                                            sx={{ alignItems: "center" }}
                                            className="volunteer-identity"
                                        >
                                            <VolunteerAvatar volunteer={volunteer} size={48} />
                                            <div>
                                                <Typography component="h2" fontWeight={650}>
                                                    {volunteer.name}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {volunteer.role}
                                                </Typography>
                                            </div>
                                        </Stack>
                                        <Stack direction="row" className="volunteer-actions">
                                            <IconButton
                                                size="small"
                                                aria-label={`Edit ${volunteer.name}`}
                                                data-title="Edit volunteer"
                                                onClick={() => openEditor(volunteer)}
                                            >
                                                <FiEdit2 aria-hidden="true" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                aria-label={`Remove ${volunteer.name}`}
                                                data-title="Remove volunteer"
                                                onClick={() => setVolunteerToRemove(volunteer)}
                                            >
                                                <FiTrash2 aria-hidden="true" />
                                            </IconButton>
                                        </Stack>
                                    </div>

                                    <div className="volunteer-contact-list">
                                        <Typography className="volunteer-contact">
                                            <FiMail aria-hidden="true" />
                                            <a href={`mailto:${volunteer.email}`}>{volunteer.email}</a>
                                        </Typography>
                                        {volunteer.phone && (
                                            <Typography className="volunteer-contact">
                                                <FiPhone aria-hidden="true" />
                                                <a href={`tel:${volunteer.phone.replaceAll(" ", "")}`}>
                                                    {volunteer.phone}
                                                </a>
                                            </Typography>
                                        )}
                                    </div>

                                    <div className="volunteer-facts">
                                        <span>{volunteer.availability}</span>
                                        <span>{volunteer.weeklyHours} hours / week</span>
                                        <Badge
                                            color={volunteer.assignedShifts.length ? "primary" : "default"}
                                            badgeContent={volunteer.assignedShifts.length}
                                            max={99}
                                            showZero
                                        >
                                            <span className="assignment-count-label">shifts</span>
                                        </Badge>
                                    </div>

                                    {volunteer.note && (
                                        <Typography className="volunteer-note" color="text.secondary">
                                            {volunteer.note}
                                        </Typography>
                                    )}

                                    {volunteer.assignedShifts.length > 0 && (
                                        <div className="assigned-event-list">
                                            <Typography className="assigned-event-heading">
                                                {volunteer.assignedShifts.some((shift) =>
                                                    dayjs(shift.start).isAfter(dayjs()),
                                                )
                                                    ? "Next assigned shift"
                                                    : "Most recent shift"}
                                            </Typography>
                                            {volunteer.assignedShifts
                                                .slice()
                                                .sort((first, second) => {
                                                    const firstIsUpcoming = dayjs(first.start).isAfter(dayjs());
                                                    const secondIsUpcoming = dayjs(second.start).isAfter(dayjs());

                                                    if (firstIsUpcoming !== secondIsUpcoming) {
                                                        return firstIsUpcoming ? -1 : 1;
                                                    }

                                                    return firstIsUpcoming
                                                        ? first.start.localeCompare(second.start)
                                                        : second.start.localeCompare(first.start);
                                                })
                                                .slice(0, 1)
                                                .map(({ event, role, start }) => (
                                                    <Typography key={`${event.id}-${start}`}>
                                                        {role} · {event.title}
                                                    </Typography>
                                                ))}
                                        </div>
                                    )}

                                    <Button
                                        className="volunteer-assignment-link"
                                        size="small"
                                        onClick={() =>
                                            navigate(`/assignments?volunteer=${volunteer.id}`)
                                        }
                                    >
                                        View assignment board
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <Typography>No volunteers match this view.</Typography>
                        <Button onClick={() => { setSearch(""); setView("all"); }}>
                            Show everyone
                        </Button>
                    </div>
                )}
            </section>

            <VolunteerDialog
                key={`${dialogOpen ? "open" : "closed"}-${selectedVolunteer?.id ?? "new"}`}
                open={dialogOpen}
                volunteer={selectedVolunteer}
                onClose={() => setDialogOpen(false)}
                onSave={onSaveVolunteer}
            />
            <ConfirmDialog
                open={Boolean(volunteerToRemove)}
                title={`Remove ${volunteerToRemove?.name ?? "this volunteer"}?`}
                description="This also clears the volunteer from any assigned shifts in this demo."
                onCancel={() => setVolunteerToRemove(null)}
                onConfirm={() => {
                    if (volunteerToRemove) {
                        onDeleteVolunteer(volunteerToRemove.id);
                    }
                    setVolunteerToRemove(null);
                }}
            />
        </Box>
    );
};

export default VolunteersPage;
