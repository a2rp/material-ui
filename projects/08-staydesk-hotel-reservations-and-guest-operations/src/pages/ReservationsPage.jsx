// Lets front desk staff search, book, inspect, check in, check out, or cancel stays.
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Alert,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    IconButton,
    InputLabel,
    InputAdornment,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import {
    LuArrowDownToLine,
    LuArrowUpFromLine,
    LuCalendarDays,
    LuEye,
    LuPlus,
    LuSearch,
    LuTrash2,
    LuUsers,
} from "react-icons/lu";
import { formatCurrency, formatDate, getNights } from "../data.js";

const today = "2026-12-28";
const statusOptions = ["All statuses", "Confirmed", "Checked in", "Checked out", "Cancelled"];

const getStatusClass = (status) => `status-chip status-${status.toLowerCase().replaceAll(" ", "-")}`;

const ReservationsPage = ({ reservations, rooms, onAddReservation, onUpdateReservation }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [bookingOpen, setBookingOpen] = useState(false);
    const [cancelTarget, setCancelTarget] = useState(null);
    const [detailTarget, setDetailTarget] = useState(null);
    const [formError, setFormError] = useState("");
    const [form, setForm] = useState({
        guest: "",
        email: "",
        room: "101",
        checkIn: "2027-01-03",
        checkOut: "2027-01-05",
        guests: 1,
    });
    const statusFilter = searchParams.get("status") || "All statuses";

    const filteredReservations = useMemo(
        () =>
            reservations.filter((reservation) => {
                const term = search.trim().toLowerCase();
                const matchesText =
                    !term ||
                    [reservation.guest, reservation.email, reservation.id, reservation.room, reservation.roomType].some(
                        (value) => value.toLowerCase().includes(term),
                    );
                const matchesStatus = statusFilter === "All statuses" || reservation.status === statusFilter;
                return matchesText && matchesStatus;
            }),
        [reservations, search, statusFilter],
    );

    const handleStatusChange = (event) => {
        const next = event.target.value;
        const params = new URLSearchParams(searchParams);
        if (next === "All statuses") params.delete("status");
        else params.set("status", next);
        setSearchParams(params, { replace: true });
    };

    const handleFormChange = (event) => {
        const { name, value } = event.target;
        if (name === "room") {
            const selectedRoom = rooms.find((room) => room.number === value);
            setForm((current) => ({
                ...current,
                room: value,
                guests: Math.min(current.guests, selectedRoom?.capacity ?? current.guests),
            }));
            return;
        }
        setForm((current) => ({ ...current, [name]: value }));
    };

    const submitBooking = (event) => {
        event.preventDefault();
        const assignedRoom = rooms.find((room) => room.number === form.room);
        if (form.checkOut <= form.checkIn) {
            setFormError("Check-out must be after the check-in date.");
            return;
        }
        const hasRoomConflict = reservations.some(
            (reservation) =>
                reservation.room === assignedRoom.number &&
                !["Cancelled", "Checked out"].includes(reservation.status) &&
                form.checkIn < reservation.checkOut &&
                form.checkOut > reservation.checkIn,
        );
        if (hasRoomConflict) {
            setFormError(
                `Room ${assignedRoom.number} already has a stay that overlaps those dates. Choose another room or dates.`,
            );
            return;
        }
        if (Number(form.guests) > assignedRoom.capacity) {
            setFormError(`Room ${assignedRoom.number} allows up to ${assignedRoom.capacity} guests.`);
            return;
        }
        onAddReservation({
            guest: form.guest.trim(),
            email: form.email.trim(),
            room: assignedRoom.number,
            roomType: assignedRoom.type,
            checkIn: form.checkIn,
            checkOut: form.checkOut,
            guests: Number(form.guests),
            rate: assignedRoom.rate,
            status: "Confirmed",
        });
        setBookingOpen(false);
        setFormError("");
        setForm({ guest: "", email: "", room: "101", checkIn: "2027-01-03", checkOut: "2027-01-05", guests: 1 });
    };

    const openBooking = () => {
        setFormError("");
        setBookingOpen(true);
    };

    return (
        <div className="page-stack">
            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">GUEST STAYS</span>
                    <Typography variant="h1" className="page-title">
                        Reservations
                    </Typography>
                    <Typography className="page-description">
                        Keep guest details, room assignments, and stay status in one place.
                    </Typography>
                </div>
                <Button variant="contained" startIcon={<LuPlus />} className="primary-button" onClick={openBooking}>
                    New reservation
                </Button>
            </div>

            <Paper className="table-panel" variant="outlined">
                <div className="table-tools">
                    <TextField
                        type="search"
                        size="small"
                        placeholder="Search guests, room, or booking ID"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="search-field"
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LuSearch size={17} className="input-icon" />
                                    </InputAdornment>
                                ),
                            },
                            htmlInput: { "aria-label": "Search reservations" },
                        }}
                    />
                    <FormControl size="small" className="filter-control">
                        <InputLabel id="reservation-status-label">Status</InputLabel>
                        <Select
                            labelId="reservation-status-label"
                            label="Status"
                            value={statusFilter}
                            onChange={handleStatusChange}
                            MenuProps={{ disableScrollLock: true }}
                        >
                            {statusOptions.map((status) => (
                                <MenuItem key={status} value={status}>
                                    {status}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <Button onClick={openBooking} className="secondary-action" startIcon={<LuPlus size={17} />}>
                        Add booking
                    </Button>
                </div>
                <div className="table-summary">
                    <span>
                        {filteredReservations.length}{" "}
                        {filteredReservations.length === 1 ? "reservation" : "reservations"}
                        {statusFilter !== "All statuses" ? ` · ${statusFilter.toLowerCase()}` : " across all statuses"}
                    </span>
                    <span>Today · {formatDate(today, { month: "long", day: "numeric" })}</span>
                </div>
                <TableContainer className="reservation-table-wrap">
                    <Table aria-label="Hotel reservations" size="medium" className="reservation-table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Guest</TableCell>
                                <TableCell>Stay</TableCell>
                                <TableCell>Room</TableCell>
                                <TableCell>Guests</TableCell>
                                <TableCell>Amount</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredReservations.map((reservation) => {
                                const nights = getNights(reservation.checkIn, reservation.checkOut);
                                return (
                                    <TableRow key={reservation.id} hover>
                                        <TableCell>
                                            <div className="guest-cell">
                                                <span className="guest-avatar">
                                                    {reservation.guest
                                                        .split(" ")
                                                        .map((part) => part[0])
                                                        .join("")}
                                                </span>
                                                <span>
                                                    <strong>{reservation.guest}</strong>
                                                    <small>
                                                        {reservation.id} · {reservation.email}
                                                    </small>
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="stay-dates">
                                                {formatDate(reservation.checkIn, { month: "short", day: "numeric" })} –{" "}
                                                {formatDate(reservation.checkOut, { month: "short", day: "numeric" })}
                                            </span>
                                            <small>
                                                {nights} {nights === 1 ? "night" : "nights"}
                                            </small>
                                        </TableCell>
                                        <TableCell>
                                            <strong>Room {reservation.room}</strong>
                                            <small>{reservation.roomType}</small>
                                        </TableCell>
                                        <TableCell>
                                            <span className="inline-detail">
                                                <LuUsers size={15} />
                                                {reservation.guests}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <strong>{formatCurrency(reservation.rate * nights)}</strong>
                                            <small>{formatCurrency(reservation.rate)} / night</small>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={reservation.status}
                                                size="small"
                                                className={getStatusClass(reservation.status)}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <div className="row-actions">
                                                <IconButton
                                                    className="icon-action"
                                                    aria-label={`View ${reservation.guest} reservation`}
                                                    data-title="View details"
                                                    onClick={() => setDetailTarget(reservation)}
                                                >
                                                    <LuEye size={17} />
                                                </IconButton>
                                                {reservation.status === "Confirmed" && (
                                                    <IconButton
                                                        className="icon-action action-green"
                                                        aria-label={`Check in ${reservation.guest}`}
                                                        data-title="Check in guest"
                                                        onClick={() =>
                                                            onUpdateReservation(reservation.id, {
                                                                status: "Checked in",
                                                            })
                                                        }
                                                    >
                                                        <LuArrowDownToLine size={17} />
                                                    </IconButton>
                                                )}
                                                {reservation.status === "Checked in" && (
                                                    <IconButton
                                                        className="icon-action action-blue"
                                                        aria-label={`Check out ${reservation.guest}`}
                                                        data-title="Check out guest"
                                                        onClick={() =>
                                                            onUpdateReservation(reservation.id, {
                                                                status: "Checked out",
                                                            })
                                                        }
                                                    >
                                                        <LuArrowUpFromLine size={17} />
                                                    </IconButton>
                                                )}
                                                {["Confirmed", "Checked in"].includes(reservation.status) && (
                                                    <IconButton
                                                        className="icon-action action-red"
                                                        aria-label={`Cancel ${reservation.guest} reservation`}
                                                        data-title="Cancel reservation"
                                                        onClick={() => setCancelTarget(reservation)}
                                                    >
                                                        <LuTrash2 size={17} />
                                                    </IconButton>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                            {!filteredReservations.length && (
                                <TableRow>
                                    <TableCell colSpan={7}>
                                        <div className="empty-table">
                                            <LuSearch size={22} />
                                            <strong>No reservations match those filters.</strong>
                                            <span>Try another name, room, or status.</span>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <div className="table-footer">
                    <span>Demo reservations update in this session and reset on refresh.</span>
                    <span>{reservations.length} total bookings</span>
                </div>
            </Paper>

            <Dialog
                open={bookingOpen}
                onClose={() => setBookingOpen(false)}
                disableScrollLock
                transitionDuration={0}
                fullWidth
                maxWidth="sm"
                aria-labelledby="booking-dialog-title"
            >
                <form onSubmit={submitBooking}>
                    <DialogTitle id="booking-dialog-title">Create a reservation</DialogTitle>
                    <DialogContent className="dialog-fields">
                        <Typography className="dialog-intro">Add a guest and assign a room for their stay.</Typography>
                        {formError && <Alert severity="error">{formError}</Alert>}
                        <TextField
                            label="Guest name"
                            name="guest"
                            value={form.guest}
                            onChange={handleFormChange}
                            required
                            fullWidth
                            autoFocus
                        />
                        <TextField
                            label="Email address"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleFormChange}
                            required
                            fullWidth
                        />
                        <div className="form-grid-two">
                            <TextField
                                select
                                label="Room"
                                name="room"
                                value={form.room}
                                onChange={handleFormChange}
                                fullWidth
                                slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                            >
                                {rooms
                                    .filter((room) => room.status !== "Maintenance")
                                    .map((room) => (
                                        <MenuItem key={room.number} value={room.number}>
                                            Room {room.number} · {room.type}
                                        </MenuItem>
                                    ))}
                            </TextField>
                            <TextField
                                label="Guests"
                                name="guests"
                                type="number"
                                value={form.guests}
                                onChange={handleFormChange}
                                slotProps={{ htmlInput: { min: 1, max: 8 } }}
                                required
                            />
                        </div>
                        <div className="form-grid-two">
                            <TextField
                                label="Check-in"
                                name="checkIn"
                                type="date"
                                value={form.checkIn}
                                onChange={handleFormChange}
                                slotProps={{ inputLabel: { shrink: true } }}
                                required
                            />
                            <TextField
                                label="Check-out"
                                name="checkOut"
                                type="date"
                                value={form.checkOut}
                                onChange={handleFormChange}
                                slotProps={{ inputLabel: { shrink: true } }}
                                required
                            />
                        </div>
                        <Typography className="helper-line">
                            <LuCalendarDays size={15} /> Rate is shown per room night and can be reviewed in the table.
                        </Typography>
                    </DialogContent>
                    <DialogActions className="dialog-actions">
                        <Button onClick={() => setBookingOpen(false)}>Cancel</Button>
                        <Button type="submit" variant="contained" className="primary-button">
                            Create reservation
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            <Dialog
                open={Boolean(cancelTarget)}
                onClose={() => setCancelTarget(null)}
                disableScrollLock
                transitionDuration={0}
                maxWidth="xs"
                fullWidth
                aria-labelledby="cancel-dialog-title"
            >
                <DialogTitle id="cancel-dialog-title">Cancel this reservation?</DialogTitle>
                <DialogContent>
                    <Typography className="dialog-intro">
                        {cancelTarget?.guest}’s booking for room {cancelTarget?.room} will be marked cancelled.
                    </Typography>
                </DialogContent>
                <DialogActions className="dialog-actions">
                    <Button onClick={() => setCancelTarget(null)}>Keep reservation</Button>
                    <Button
                        color="error"
                        variant="contained"
                        onClick={() => {
                            onUpdateReservation(cancelTarget.id, { status: "Cancelled" });
                            setCancelTarget(null);
                        }}
                    >
                        Cancel reservation
                    </Button>
                </DialogActions>
            </Dialog>

            <Dialog
                open={Boolean(detailTarget)}
                onClose={() => setDetailTarget(null)}
                disableScrollLock
                transitionDuration={0}
                maxWidth="xs"
                fullWidth
                aria-labelledby="reservation-detail-title"
            >
                {detailTarget && (
                    <>
                        <DialogTitle id="reservation-detail-title">Reservation details</DialogTitle>
                        <DialogContent className="detail-content">
                            <div className="detail-guest">
                                <span className="guest-avatar large-avatar">
                                    {detailTarget.guest
                                        .split(" ")
                                        .map((part) => part[0])
                                        .join("")}
                                </span>
                                <div>
                                    <strong>{detailTarget.guest}</strong>
                                    <small>{detailTarget.email}</small>
                                </div>
                            </div>
                            <div className="detail-grid">
                                <span>Booking ID</span>
                                <strong>{detailTarget.id}</strong>
                                <span>Room</span>
                                <strong>
                                    {detailTarget.room} · {detailTarget.roomType}
                                </strong>
                                <span>Check-in</span>
                                <strong>{formatDate(detailTarget.checkIn)}</strong>
                                <span>Check-out</span>
                                <strong>{formatDate(detailTarget.checkOut)}</strong>
                                <span>Guests</span>
                                <strong>{detailTarget.guests}</strong>
                                <span>Stay total</span>
                                <strong>
                                    {formatCurrency(
                                        detailTarget.rate * getNights(detailTarget.checkIn, detailTarget.checkOut),
                                    )}
                                </strong>
                            </div>
                            <Chip
                                label={detailTarget.status}
                                size="small"
                                className={getStatusClass(detailTarget.status)}
                            />
                        </DialogContent>
                        <DialogActions className="dialog-actions">
                            <Button onClick={() => setDetailTarget(null)}>Close</Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </div>
    );
};

export default ReservationsPage;
