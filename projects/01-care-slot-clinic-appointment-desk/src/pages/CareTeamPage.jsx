// CareTeamPage.jsx - Shows each provider's specialty and booked workload for the next seven days.
import { Box, Button, Paper, Typography } from "@mui/material";
import { TbCalendarTime, TbHeartRateMonitor } from "react-icons/tb";
import PageIntro from "../components/ui/PageIntro";
import dayjs from "dayjs";
import { NavLink } from "react-router-dom";

function CareTeamPage({ clinicState }) {
    const { providers, appointmentRows } = clinicState;
    const today = dayjs().format("YYYY-MM-DD");

    return (
        <Box className="page-stack">
            <PageIntro eyebrow="CLINICAL STAFF" icon={TbHeartRateMonitor} title="Care team" description="See the clinicians at Willow Creek Clinic and the visits on each provider's upcoming schedule." />
            <Box className="provider-grid">
                {providers.map((provider) => {
                    const upcoming = appointmentRows.filter((row) => row.providerId === provider.id && row.date >= today && row.status !== "Cancelled");
                    const nextVisit = upcoming.toSorted((first, second) => `${first.date}${first.time}`.localeCompare(`${second.date}${second.time}`))[0];
                    return <Paper className="provider-card" elevation={0} key={provider.id}>
                        <Box className="provider-card-top"><span className="provider-avatar" style={{ backgroundColor: provider.color }}>{provider.initials}</span><span className="available-label"><i /> Provider</span></Box>
                        <Typography component="h2" className="provider-name">{provider.name}</Typography>
                        <Typography className="provider-specialty">{provider.specialty}</Typography>
                        <Box className="provider-stats"><Box><span>{upcoming.length}</span><small>upcoming visits</small></Box><Box><TbCalendarTime aria-hidden="true" /><small>{nextVisit ? `Next ${dayjs(`${nextVisit.date}T${nextVisit.time}`).format("ddd, MMM D at h:mm A")}` : "No upcoming visit"}</small></Box></Box>
                        <Button fullWidth variant="outlined" startIcon={<TbCalendarTime />} component={NavLink} to={`/appointments?providerId=${provider.id}`} data-title={`View appointments for ${provider.name}`}>View appointments</Button>
                    </Paper>;
                })}
            </Box>
        </Box>
    );
}

export default CareTeamPage;
