/* crewUtils.js - Shares small date and coverage calculations across CrewCircle routes. */
import dayjs from "dayjs";

export const getCoverage = (shift) => {
    const assigned = shift.volunteerIds.length;
    const capacity = shift.capacity;

    return {
        assigned,
        capacity,
        remaining: Math.max(capacity - assigned, 0),
        percent: capacity === 0 ? 0 : Math.min((assigned / capacity) * 100, 100),
    };
};

export const getEventCoverage = (event) =>
    event.shifts.reduce(
        (total, shift) => {
            const coverage = getCoverage(shift);
            return {
                assigned: total.assigned + coverage.assigned,
                capacity: total.capacity + coverage.capacity,
                remaining: total.remaining + coverage.remaining,
            };
        },
        { assigned: 0, capacity: 0, remaining: 0 },
    );

export const getAllShifts = (events) =>
    events.flatMap((event) =>
        event.shifts.map((shift) => ({
            ...shift,
            eventId: event.id,
            eventTitle: event.title,
            eventDate: event.date,
            eventLocation: event.location,
        })),
    );

export const formatDate = (value, format = "ddd, MMM D, YYYY") =>
    dayjs(value).format(format);

export const formatShiftTime = (value) => dayjs(value).format("h:mm A");

export const formatShiftRange = (start, durationHours) =>
    `${formatShiftTime(start)} - ${formatShiftTime(
        dayjs(start).add(durationHours, "hour"),
    )}`;

export const getInitials = (name) =>
    name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("");
