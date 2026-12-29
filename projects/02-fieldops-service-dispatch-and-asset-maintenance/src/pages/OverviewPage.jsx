/* OverviewPage.jsx - Summarizes today's work, urgent jobs, and technician assignments. */
import { NavLink } from "react-router-dom";
import { Box, Button, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import { FiAlertTriangle, FiArrowRight, FiCalendar, FiCheckCircle, FiClipboard, FiGrid, FiPlus } from "react-icons/fi";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const OverviewPage = ({ workOrders }) => {
    // These counts are derived from the same work orders shown in the register and calendar.
    const active = workOrders.filter((item) => item.status !== "Completed");
    const urgent = workOrders.filter((item) => item.priority === "Urgent");
    const metrics = [["Open work orders", active.length, FiClipboard, "#5263df"], ["Urgent attention", urgent.length, FiAlertTriangle, "#d65a58"], ["Completed this week", workOrders.filter((item) => item.status === "Completed").length, FiCheckCircle, "#168e7d"]];
    return (
        <Box>
                <PageIntro eyebrow="OPERATIONS OVERVIEW" title="Good morning, team" description="A clear view of service work, site assets, and today's dispatch." icon={FiGrid} action={<Button component={NavLink} to="/work-orders" variant="contained" startIcon={<FiPlus />}>New work order</Button>} />
            {/* Grid gives the three summary metrics room to wrap on narrower screens. */}
            <Grid container spacing={2} className="metric-grid">
                {metrics.map(([label, value, Icon, color]) => <Grid key={label} size={{ xs: 12, sm: 4 }}><Card className="metric-card"><CardContent><Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}><Box><Typography className="metric-label">{label}</Typography><Typography className="metric-value">{value}</Typography></Box><span className="metric-icon" style={{ color, backgroundColor: `${color}16` }}><Icon /></span></Stack></CardContent></Card></Grid>)}
            </Grid>
            {/* The short list surfaces upcoming work without replacing the full dispatch board. */}
            <Card className="section-card overview-schedule">
                <CardContent>
                    <Stack className="section-heading" direction="row" spacing={2} sx={{ justifyContent: "space-between", alignItems: "center" }}>
                        <Box><Typography variant="h6">Today's service board</Typography><Typography className="muted-copy">Next jobs assigned across your field team</Typography></Box>
                        <Button component={NavLink} to="/dispatch" endIcon={<FiArrowRight />}>Open dispatch</Button>
                    </Stack>
                    <Stack className="job-list" spacing={0}>
                        {workOrders.slice(0, 4).map((job) => <Stack key={job.id} className="job-row" direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ alignItems: { xs: "flex-start", sm: "center" } }}>
                            <span className="job-time"><FiCalendar /> {new Date(job.start).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</span>
                            <Box className="job-main"><Typography className="job-title">{job.title}</Typography><Typography className="muted-copy">{job.site} · {job.asset}</Typography></Box>
                            <Typography className="job-tech">{job.technician}</Typography><StatusChip label={job.status} />
                        </Stack>)}
                    </Stack>
                </CardContent>
            </Card>
        </Box>
    );
};

export default OverviewPage;
