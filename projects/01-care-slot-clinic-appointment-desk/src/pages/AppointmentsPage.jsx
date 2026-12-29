// AppointmentsPage.jsx - Searches, filters, books, edits, and updates clinic appointment status.
import { useMemo, useState } from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    MenuItem,
    Paper,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import {
    TbCalendarPlus,
    TbCircleCheck,
    TbEdit,
    TbSearch,
    TbUserCheck,
    TbX,
} from "react-icons/tb";
import dayjs from "dayjs";
import { useSearchParams } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro";
import AppointmentDialog from "../components/app/AppointmentDialog";
import StatusChip from "../components/ui/StatusChip";

function AppointmentsPage({ clinicState }) {
    const {
        appointmentRows,
        patients,
        providers,
        services,
        saveAppointment,
        updateAppointmentStatus,
    } = clinicState;
    // The provider query parameter keeps care-team links and the visible filter in sync.
    const [searchParams, setSearchParams] = useSearchParams();
    const providerFilter = searchParams.get("providerId") ?? "";
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [date, setDate] = useState(dayjs());
    // A care-team link opens the selected provider's full schedule across dates.
    const [allDates, setAllDates] = useState(() => Boolean(providerFilter));
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [canceling, setCanceling] = useState(null);
    const [notice, setNotice] = useState("");

    // Apply the search, status, and date filters as the user changes them.
    const rows = useMemo(() => appointmentRows.filter((row) => {
        const searchText = `${row.patientName} ${row.providerName} ${row.service}`;
        const matchesSearch = searchText.toLowerCase().includes(query.trim().toLowerCase());
        const matchesStatus = status === "All statuses" || row.status === status;
        const matchesDate = allDates || row.date === date.format("YYYY-MM-DD");
        const matchesProvider = !providerFilter || row.providerId === providerFilter;
        return matchesSearch && matchesStatus && matchesDate && matchesProvider;
    }), [appointmentRows, allDates, date, providerFilter, query, status]);

    const selectedProvider = providers.find((provider) => provider.id === providerFilter);

    // Reject a booking when its clinician already has an active visit at that time.
    const handleSave = (appointment) => {
        const providerHasBooking = appointmentRows.some((row) => (
            row.id !== appointment.id
            && row.providerId === appointment.providerId
            && row.date === appointment.date
            && row.time === appointment.time
            && row.status !== "Cancelled"
        ));

        if (providerHasBooking) {
            return "This provider already has a booking at that date and time.";
        }

        saveAppointment(appointment);
        setNotice(appointment.id ? "Appointment details saved." : "Appointment booked successfully.");
        setDialogOpen(false);
        setEditing(null);
        return "";
    };

    // These actions move a visit through the ordinary arrival and completion steps.
    const advanceAppointment = (row) => {
        const nextStatus = row.status === "Confirmed" ? "Checked in" : "Completed";
        updateAppointmentStatus(row.id, nextStatus);
        setNotice(`${row.patientName}'s visit is now ${nextStatus.toLowerCase()}.`);
    };

    const confirmCancelAppointment = () => {
        if (!canceling) return;

        updateAppointmentStatus(canceling.id, "Cancelled");
        setNotice(`${canceling.patientName}'s appointment was cancelled.`);
        setCanceling(null);
    };

    const columns = [
        {
            field: "patientAvatarUrl",
            headerName: "",
            width: 54,
            sortable: false,
            filterable: false,
            align: "center",
            cellClassName: "patient-avatar-cell",
            renderCell: ({ row }) => (
                <Avatar className="patient-avatar" src={row.patientAvatarUrl} alt={row.patientName}>
                    {row.patientName.split(" ").map((part) => part[0]).slice(0, 2).join("")}
                </Avatar>
            ),
        },
        {
            field: "patientName",
            headerName: "Patient",
            minWidth: 165,
            flex: 1,
            renderCell: ({ row }) => <Box className="grid-person"><strong>{row.patientName}</strong><small>{row.patientEmail}</small></Box>,
        },
        { field: "service", headerName: "Visit", minWidth: 170, flex: 0.9 },
        { field: "providerName", headerName: "Provider", minWidth: 175, flex: 0.9 },
        {
            field: "date",
            headerName: "Date and time",
            minWidth: 165,
            flex: 0.85,
            valueGetter: (value, row) => dayjs(`${row.date}T${row.time}`).format("MMM D, YYYY | h:mm A"),
        },
        {
            field: "status",
            headerName: "Status",
            minWidth: 130,
            renderCell: ({ value }) => <StatusChip status={value} />,
        },
        {
            field: "actions",
            headerName: "Actions",
            sortable: false,
            filterable: false,
            width: 142,
            cellClassName: "appointment-actions-cell",
            renderCell: ({ row }) => (
                <Box className="row-actions">
                    <IconButton
                        aria-label={`Edit appointment for ${row.patientName}`}
                        data-title="Edit appointment"
                        onClick={() => { setEditing(row); setDialogOpen(true); }}
                    ><TbEdit /></IconButton>
                    {["Confirmed", "Checked in"].includes(row.status) && (
                        <IconButton
                            aria-label={`${row.status === "Confirmed" ? "Check in" : "Complete visit"} for ${row.patientName}`}
                            data-title={row.status === "Confirmed" ? "Check in" : "Complete visit"}
                            onClick={() => advanceAppointment(row)}
                        >{row.status === "Confirmed" ? <TbUserCheck /> : <TbCircleCheck />}</IconButton>
                    )}
                    {!["Cancelled", "Completed"].includes(row.status) && (
                        <IconButton
                            aria-label={`Cancel appointment for ${row.patientName}`}
                            data-title="Cancel appointment"
                            onClick={() => setCanceling(row)}
                        ><TbX /></IconButton>
                    )}
                </Box>
            ),
        },
    ];

    return (
        <Box className="page-stack">
            <PageIntro
                eyebrow="SCHEDULE"
                icon={TbCalendarPlus}
                title="Appointments"
                description="Keep bookings, arrival status, and provider availability in one clear daily schedule."
                action={<Button variant="contained" startIcon={<TbCalendarPlus />} onClick={() => { setEditing(null); setDialogOpen(true); }}>Book appointment</Button>}
            />
            <Paper className="content-card appointments-card" elevation={0}>
                {/* Search and filters stay together above the appointment table. */}
                <Box className="filter-bar">
                    <TextField
                        className="search-input"
                        type="search"
                        placeholder="Search patients, providers, visits"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        InputProps={{ startAdornment: <TbSearch aria-hidden="true" /> }}
                        inputProps={{ "aria-label": "Search appointments" }}
                    />
                    <DatePicker label="Schedule date" value={date} onChange={(value) => value?.isValid() && setDate(value)} slotProps={{ textField: { size: "small" } }} />
                    <TextField select label="Status" size="small" value={status} onChange={(event) => setStatus(event.target.value)} className="status-select" MenuProps={{ disableScrollLock: true }}>
                        {["All statuses", "Confirmed", "Checked in", "Completed", "Cancelled"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
                    </TextField>
                    <TextField
                        select
                        label="Provider"
                        size="small"
                        value={providerFilter}
                        className="provider-select"
                        onChange={(event) => {
                            const nextProviderId = event.target.value;
                            setSearchParams((current) => {
                                const next = new URLSearchParams(current);
                                if (nextProviderId) next.set("providerId", nextProviderId);
                                else next.delete("providerId");
                                return next;
                            }, { replace: true });
                        }}
                        MenuProps={{ disableScrollLock: true }}
                    >
                        <MenuItem value="">All providers</MenuItem>
                        {providers.map((provider) => <MenuItem key={provider.id} value={provider.id}>{provider.name}</MenuItem>)}
                    </TextField>
                    <Button className="date-filter-button" variant={allDates ? "contained" : "outlined"} onClick={() => setAllDates((current) => !current)}>
                        {allDates ? "Showing all dates" : "Show all dates"}
                    </Button>
                </Box>
                <Box className="grid-summary">
                    <Typography>{rows.length} {rows.length === 1 ? "appointment" : "appointments"} {allDates ? "across all dates" : `on ${date.format("MMMM D")}`}{selectedProvider ? ` for ${selectedProvider.name}` : ""}</Typography>
                    <Button size="small" onClick={() => { setQuery(""); setStatus("All statuses"); setDate(dayjs()); setAllDates(false); setSearchParams({}, { replace: true }); }}>Reset filters</Button>
                </Box>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    autoHeight
                    disableRowSelectionOnClick
                    pageSizeOptions={[5, 10, 25]}
                    initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
                    getRowHeight={() => 68}
                    localeText={{ noRowsLabel: "No appointments match these filters." }}
                />
            </Paper>
            {/* A fresh dialog instance starts with the selected booking or a clean new form. */}
            <AppointmentDialog
                key={`${dialogOpen ? "open" : "closed"}-${editing?.id ?? "new"}`}
                open={dialogOpen}
                appointment={editing}
                patients={patients}
                providers={providers}
                services={services}
                onClose={() => { setDialogOpen(false); setEditing(null); }}
                onSave={handleSave}
            />
            {/* Confirm the cancellation so an accidental click does not change a booking. */}
            <Dialog
                open={Boolean(canceling)}
                onClose={() => setCanceling(null)}
                disableScrollLock
                transitionDuration={0}
                aria-labelledby="cancel-appointment-title"
                aria-describedby="cancel-appointment-description"
            >
                <DialogTitle id="cancel-appointment-title">Cancel appointment?</DialogTitle>
                <DialogContent id="cancel-appointment-description">
                    {canceling && `${canceling.patientName}'s appointment will be marked as cancelled.`}
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={() => setCanceling(null)} startIcon={<TbX />}>Keep appointment</Button>
                    <Button color="error" variant="contained" onClick={confirmCancelAppointment} startIcon={<TbX />}>
                        Cancel appointment
                    </Button>
                </DialogActions>
            </Dialog>
            <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice("")} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert severity="success" onClose={() => setNotice("")}>{notice}</Alert>
            </Snackbar>
        </Box>
    );
}

export default AppointmentsPage;
