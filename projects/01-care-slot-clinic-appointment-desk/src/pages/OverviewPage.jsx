// OverviewPage.jsx - Summarizes the clinic day, weekly booking pattern, and provider schedule.
import { useMemo } from "react";
import { Avatar, Box, Button, Paper, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";
import { PieChart } from "@mui/x-charts/PieChart";
import { useNavigate } from "react-router-dom";
import {
    TbCalendarPlus,
    TbCalendarTime,
    TbCircleCheck,
    TbClockHour4,
    TbHeartRateMonitor,
    TbUsers,
} from "react-icons/tb";
import dayjs from "dayjs";
import PageIntro from "../components/ui/PageIntro";
import MetricCard from "../components/ui/MetricCard";
import StatusChip from "../components/ui/StatusChip";

function OverviewPage({ clinicState }) {
    const navigate = useNavigate();
    const { appointmentRows, providers } = clinicState;
    const today = dayjs().format("YYYY-MM-DD");

    // The top cards focus on active visits scheduled for today.
    const todayRows = appointmentRows.filter((row) => (
        row.date === today && row.status !== "Cancelled"
    ));
    const waiting = todayRows.filter((row) => row.status === "Confirmed").length;
    const completed = todayRows.filter((row) => row.status === "Completed").length;

    // Build a seven-day view from the same bookings shown in the schedule table.
    const weeklyCounts = useMemo(() => Array.from({ length: 7 }, (_, index) => {
        const date = dayjs().add(index, "day");
        const dateText = date.format("YYYY-MM-DD");
        const count = appointmentRows.filter((row) => (
            row.date === dateText && row.status !== "Cancelled"
        )).length;
        return { label: date.format("ddd"), count };
    }), [appointmentRows]);

    // These values give the status chart a simple, useful legend.
    const statusData = [
        { id: 0, value: appointmentRows.filter((row) => row.status === "Confirmed").length, label: "Confirmed", color: "#5a52d6" },
        { id: 1, value: appointmentRows.filter((row) => row.status === "Completed").length, label: "Completed", color: "#1c9a7a" },
        { id: 2, value: appointmentRows.filter((row) => row.status === "Checked in").length, label: "Checked in", color: "#e5a640" },
        { id: 3, value: appointmentRows.filter((row) => row.status === "Cancelled").length, label: "Cancelled", color: "#a4a8b4" },
    ];

    return (
        <Box className="page-stack">
            <PageIntro
                eyebrow="CLINIC OPERATIONS"
                icon={TbHeartRateMonitor}
                title="Your clinic at a glance"
                description={`Here is the clinic schedule for ${dayjs().format("dddd, MMMM D")}. Keep visits moving and give every patient a clear next step.`}
                action={<Button variant="contained" startIcon={<TbCalendarPlus />} onClick={() => navigate("/appointments")}>Book an appointment</Button>}
            />

            {/* Metric cards summarize today's work before staff open a detailed list. */}
            <Box className="metric-grid">
                <MetricCard label="Today's appointments" value={todayRows.length} note="Scheduled visits today" icon={TbCalendarTime} tone="violet" />
                <MetricCard label="Awaiting arrival" value={waiting} note="Confirmed and not checked in" icon={TbClockHour4} tone="amber" />
                <MetricCard label="Visits completed" value={completed} note="Marked complete today" icon={TbCircleCheck} tone="green" />
                <MetricCard label="Care providers" value={providers.length} note="Available across specialties" icon={TbUsers} tone="blue" />
            </Box>

            {/* MUI X Charts show weekly volume and the current mix of visit statuses. */}
            <Box className="overview-grid">
                <Paper className="content-card chart-card" elevation={0}>
                    <Box className="card-heading">
                        <Box>
                            <Typography className="section-title">Appointments this week</Typography>
                            <Typography className="muted-copy">Booked visits by day, excluding cancellations</Typography>
                        </Box>
                        <span className="chart-key"><i /> Visits</span>
                    </Box>
                    <BarChart
                        xAxis={[{ scaleType: "band", data: weeklyCounts.map((item) => item.label), categoryGapRatio: 0.48 }]}
                        series={[{ data: weeklyCounts.map((item) => item.count), color: "#635bdb", label: "Visits" }]}
                        height={250}
                        margin={{ left: 28, right: 10, top: 18, bottom: 24 }}
                        borderRadius={7}
                        grid={{ horizontal: true }}
                    />
                </Paper>
                <Paper className="content-card chart-card status-chart-card" elevation={0}>
                    <Box className="card-heading">
                        <Box>
                            <Typography className="section-title">Appointment status</Typography>
                            <Typography className="muted-copy">All appointments in this demo</Typography>
                        </Box>
                    </Box>
                    <PieChart
                        series={[{
                            data: statusData.filter((item) => item.value > 0),
                            innerRadius: 56,
                            outerRadius: 84,
                            paddingAngle: 3,
                            cornerRadius: 4,
                            valueFormatter: (item) => `${item.value} visits`,
                        }]}
                        height={194}
                        slotProps={{ legend: { hidden: true } }}
                    />
                    <Box className="status-legend">
                        {statusData.map((item) => (
                            <span key={item.id}>
                                <i style={{ backgroundColor: item.color }} />
                                {item.label}
                                <strong>{item.value}</strong>
                            </span>
                        ))}
                    </Box>
                </Paper>
            </Box>

            {/* The upcoming list is a fast starting point for the appointment workflow. */}
            <Paper className="content-card today-card" elevation={0}>
                <Box className="card-heading">
                    <Box>
                        <Typography className="section-title">Today's schedule</Typography>
                        <Typography className="muted-copy">A quick look at the next people arriving</Typography>
                    </Box>
                    <Button variant="text" onClick={() => navigate("/appointments")}>View schedule</Button>
                </Box>
                {todayRows.length === 0 ? (
                    <Typography className="muted-copy">No visits are booked for today.</Typography>
                ) : (
                    <Box className="schedule-list">
                        {todayRows.slice(0, 5).map((row) => {
                            const provider = providers.find((item) => item.id === row.providerId);
                            const initials = row.patientName.split(" ").map((part) => part[0]).slice(0, 2).join("");

                            return (
                                <Box className="schedule-row" key={row.id}>
                                    <Box className="schedule-time">{dayjs(`${row.date}T${row.time}`).format("h:mm A")}</Box>
                                    <Box className="schedule-patient">
                                        <Avatar className="patient-avatar" src={row.patientAvatarUrl} alt={row.patientName}>{initials}</Avatar>
                                        <Box><strong>{row.patientName}</strong><small>{row.service}</small></Box>
                                    </Box>
                                    <Box className="schedule-provider">
                                        <span className="provider-dot" style={{ backgroundColor: provider?.color }} />
                                        {row.providerName}
                                    </Box>
                                    <StatusChip status={row.status} />
                                </Box>
                            );
                        })}
                    </Box>
                )}
            </Paper>
        </Box>
    );
}

export default OverviewPage;
