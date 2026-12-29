// Shows room availability and lets housekeeping update the room-ready state.
import { useState } from "react";
import { Button, Card, CardContent, Chip, FormControl, InputLabel, MenuItem, Select, Typography } from "@mui/material";
import { LuBedDouble, LuCheck, LuClock3, LuDoorOpen, LuSparkles, LuUsers, LuWrench } from "react-icons/lu";
import { formatCurrency, formatDate } from "../data.js";

const roomStatuses = ["All rooms", "Ready", "Occupied", "Cleaning", "Maintenance"];
const today = "2026-12-28";

const RoomsPage = ({ reservations, rooms, onUpdateRoom }) => {
    const [statusFilter, setStatusFilter] = useState("All rooms");
    const visibleRooms = rooms.filter((room) => statusFilter === "All rooms" || room.status === statusFilter);
    const occupiedRoomNumbers = new Set(
        reservations
            .filter((reservation) => reservation.status === "Checked in")
            .map((reservation) => reservation.room),
    );

    const getRoomStatus = (room) => (occupiedRoomNumbers.has(room.number) ? "Occupied" : room.status);
    const setRoomReadyState = (room) => {
        const currentStatus = getRoomStatus(room);
        if (currentStatus === "Occupied") return;
        onUpdateRoom(room.number, { status: currentStatus === "Ready" ? "Cleaning" : "Ready" });
    };

    return (
        <div className="page-stack">
            <div className="page-heading-row">
                <div>
                    <span className="eyebrow">PROPERTY OPERATIONS</span>
                    <Typography variant="h1" className="page-title">
                        Rooms
                    </Typography>
                    <Typography className="page-description">
                        See what is ready, occupied, or waiting for housekeeping.
                    </Typography>
                </div>
                <FormControl size="small" className="room-filter">
                    <InputLabel id="room-filter-label">Show</InputLabel>
                    <Select
                        labelId="room-filter-label"
                        label="Show"
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value)}
                        MenuProps={{ disableScrollLock: true }}
                    >
                        {roomStatuses.map((status) => (
                            <MenuItem key={status} value={status}>
                                {status}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </div>

            <div className="room-summary-row">
                <div className="room-summary">
                    <span className="metric-icon tone-green">
                        <LuCheck size={18} />
                    </span>
                    <div>
                        <strong>{rooms.filter((room) => getRoomStatus(room) === "Ready").length}</strong>
                        <small>Rooms ready</small>
                    </div>
                </div>
                <div className="room-summary">
                    <span className="metric-icon tone-blue">
                        <LuDoorOpen size={18} />
                    </span>
                    <div>
                        <strong>{rooms.filter((room) => getRoomStatus(room) === "Occupied").length}</strong>
                        <small>In house</small>
                    </div>
                </div>
                <div className="room-summary">
                    <span className="metric-icon tone-amber">
                        <LuSparkles size={18} />
                    </span>
                    <div>
                        <strong>{rooms.filter((room) => getRoomStatus(room) === "Cleaning").length}</strong>
                        <small>Being serviced</small>
                    </div>
                </div>
                <div className="room-summary">
                    <span className="metric-icon tone-purple">
                        <LuWrench size={18} />
                    </span>
                    <div>
                        <strong>{rooms.filter((room) => getRoomStatus(room) === "Maintenance").length}</strong>
                        <small>Out of service</small>
                    </div>
                </div>
            </div>

            <div className="rooms-grid">
                {visibleRooms.map((room) => {
                    const status = getRoomStatus(room);
                    const guest = reservations.find(
                        (reservation) => reservation.room === room.number && reservation.status === "Checked in",
                    );
                    const upcomingGuest = reservations.find(
                        (reservation) =>
                            reservation.room === room.number &&
                            reservation.status === "Confirmed" &&
                            reservation.checkIn >= today,
                    );
                    const statusTone = status.toLowerCase();
                    return (
                        <Card className="room-card" variant="outlined" key={room.number}>
                            <CardContent>
                                <div className="room-card-top">
                                    <span className={`room-card-icon ${statusTone}`}>
                                        <LuBedDouble size={20} />
                                    </span>
                                    <Chip label={status} size="small" className={`status-chip status-${statusTone}`} />
                                </div>
                                <div className="room-heading">
                                    <div>
                                        <Typography variant="h2">Room {room.number}</Typography>
                                        <span>{room.type}</span>
                                    </div>
                                    <span className="room-floor">Floor {room.floor}</span>
                                </div>
                                <div className="room-details">
                                    <span>
                                        <LuUsers size={15} aria-hidden="true" /> Sleeps {room.capacity}
                                    </span>
                                    <span>{formatCurrency(room.rate)} / night</span>
                                </div>
                                <div className="room-occupancy">
                                    {guest ? (
                                        <>
                                            <span className="guest-avatar small-avatar">
                                                {guest.guest
                                                    .split(" ")
                                                    .map((part) => part[0])
                                                    .join("")}
                                            </span>
                                            <div>
                                                <strong>{guest.guest}</strong>
                                                <small>Currently staying</small>
                                            </div>
                                        </>
                                    ) : upcomingGuest ? (
                                        <>
                                            <span className="guest-avatar small-avatar">
                                                {upcomingGuest.guest
                                                    .split(" ")
                                                    .map((part) => part[0])
                                                    .join("")}
                                            </span>
                                            <div>
                                                <strong>{upcomingGuest.guest}</strong>
                                                <small>
                                                    Arriving{" "}
                                                    {formatDate(upcomingGuest.checkIn, {
                                                        month: "short",
                                                        day: "numeric",
                                                    })}
                                                </small>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <span className="empty-room-icon">
                                                <LuClock3 size={16} />
                                            </span>
                                            <div>
                                                <strong>
                                                    {status === "Ready"
                                                        ? "No stay assigned"
                                                        : status === "Maintenance"
                                                          ? "Temporarily unavailable"
                                                          : "Housekeeping in progress"}
                                                </strong>
                                                <small>
                                                    {status === "Ready"
                                                        ? "Prepared for a future booking"
                                                        : status === "Maintenance"
                                                          ? "Ask the property manager"
                                                          : "Update once the room is ready"}
                                                </small>
                                            </div>
                                        </>
                                    )}
                                </div>
                                <Button
                                    className="room-status-button"
                                    disabled={status === "Occupied"}
                                    onClick={() => setRoomReadyState(room)}
                                    startIcon={
                                        status === "Ready" || status === "Maintenance" ? (
                                            <LuSparkles size={16} />
                                        ) : (
                                            <LuCheck size={16} />
                                        )
                                    }
                                >
                                    {status === "Ready"
                                        ? "Mark for cleaning"
                                        : status === "Cleaning"
                                          ? "Mark room ready"
                                          : status === "Occupied"
                                            ? "Guest checked in"
                                            : "Return to service"}
                                </Button>
                            </CardContent>
                        </Card>
                    );
                })}
                {!visibleRooms.length && <div className="rooms-empty">No rooms match this filter.</div>}
            </div>
            <div className="room-note">
                <LuSparkles size={16} />
                <span>
                    Checking a guest in marks their room occupied. Checking them out moves the room to cleaning.
                </span>
            </div>
        </div>
    );
};

export default RoomsPage;
