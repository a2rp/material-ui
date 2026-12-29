// File: OverviewPage.jsx
// Use: Give workspace users a quick summary of people, access, and recent changes.
// Work: Calculates dashboard metrics and displays the activity and workspace summaries.
import { NavLink } from "react-router-dom";
import {
    Box,
    Chip,
    Divider,
    LinearProgress,
    List,
    ListItem,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";
import { LuActivity, LuBuilding2, LuLayoutDashboard, LuSettings, LuShieldCheck } from "react-icons/lu";

import PageIntro from "../components/ui/PageIntro";
import ActionButton from "../components/ui/ActionButton";
import BodyText from "../components/ui/BodyText";
import ContentPanel from "../components/ui/ContentPanel";
import IconHeading from "../components/ui/IconHeading";
import PageSection from "../components/ui/PageSection";

const MetricCard = ({ label, value, note }) => (
    /* A small reusable summary card keeps all four dashboard metrics consistent. */
    <ContentPanel sx={{ height: "100%", transition: "box-shadow 160ms ease", "&:hover": { boxShadow: 2 } }}>
            <Typography variant="body2" color="text.secondary">{label}</Typography>
            <Typography variant="h4" fontWeight={750} sx={{ mt: 1 }}>{value}</Typography>
            <Typography variant="caption" color="text.secondary">{note}</Typography>
    </ContentPanel>
);

const OverviewPage = ({ members, roles, activity, settings }) => {
    // These values are calculated from the current session data for the summary cards.
    const activeMembers = members.filter((member) => member.status === "Active").length;
    const invitedMembers = members.filter((member) => member.status === "Invited").length;
    const teamCount = new Set(members.map((member) => member.team)).size;
    const completion = Math.round((activeMembers / Math.max(members.length, 1)) * 100);

    return (
        <PageSection>
            {/* Identify the page and describe the workspace being summarized. */}
            <PageIntro
                icon={LuLayoutDashboard}
                eyebrow="WORKSPACE OVERVIEW"
                title={`Good morning, team`}
                description={`A quick view of ${settings.name}: people, access, and the latest workspace changes.`}
            />

            {/* Summary cards wrap into fewer columns as the screen gets narrower. */}
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", xl: "repeat(4, 1fr)" }, gap: 2 }}>
                <MetricCard label="Active members" value={activeMembers} note="People with active access" />
                <MetricCard label="Pending invites" value={invitedMembers} note="Waiting to join the workspace" />
                <MetricCard label="Teams" value={teamCount} note="Groups represented in the workspace" />
                <MetricCard label="Access roles" value={roles.length} note="Roles available to assign" />
            </Box>

            {/* The lower dashboard pairs the activity feed with workspace health details. */}
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.35fr) minmax(300px, 0.85fr)" }, gap: 2 }}>
                <ContentPanel>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2}>
                            <Box>
                                <IconHeading icon={LuActivity} fontWeight={700}>Recent activity</IconHeading>
                                <BodyText>Changes across your people and workspace settings.</BodyText>
                            </Box>
                            <ActionButton component={NavLink} to="/activity" className="nav-link-tooltip" data-title="View activity" size="small" icon={LuActivity}>
                                View activity
                            </ActionButton>
                        </Stack>
                        <List disablePadding sx={{ mt: 1 }}>
                            {activity.slice(0, 4).map((event, index) => (
                                <Box key={event.id}>
                                    <ListItem disableGutters alignItems="flex-start" sx={{ py: 1.5 }}>
                                        <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "primary.main", mt: 1, mr: 1.5, flexShrink: 0 }} />
                                        <ListItemText
                                            primary={<Typography variant="body2"><strong>{event.actor}</strong> {event.action}</Typography>}
                                            secondary={`${event.target} · ${new Date(event.time).toLocaleString()}`}
                                        />
                                    </ListItem>
                                    {index < Math.min(activity.length, 4) - 1 && <Divider component="li" />}
                                </Box>
                            ))}
                        </List>
                </ContentPanel>

                <Stack spacing={2}>
                    <ContentPanel>
                            <IconHeading icon={LuShieldCheck} fontWeight={700}>Team access health</IconHeading>
                            <BodyText sx={{ mt: 0.5 }}>
                                {activeMembers} of {members.length} people currently have active access.
                            </BodyText>
                            <LinearProgress variant="determinate" value={completion} sx={{ mt: 2, height: 8, borderRadius: 8 }} />
                            <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                                <Typography variant="caption" color="text.secondary">Active access</Typography>
                                <Typography variant="caption" fontWeight={700}>{completion}%</Typography>
                            </Stack>
                    </ContentPanel>
                    <ContentPanel>
                            <IconHeading
                                icon={LuBuilding2}
                                fontWeight={700}
                                endAdornment={
                                    <Chip
                                        size="small"
                                        label={settings.allowInvites ? "Invites on" : "Invites off"}
                                        color={settings.allowInvites ? "success" : "default"}
                                        variant="outlined"
                                    />
                                }
                            >
                                Workspace details
                            </IconHeading>
                            <Typography variant="body2" sx={{ mt: 1 }}>{settings.name}</Typography>
                            <Typography variant="body2" color="text.secondary">{settings.domain}</Typography>
                            <ActionButton component={NavLink} to="/settings" className="nav-link-tooltip" data-title="Manage settings" size="small" icon={LuSettings} sx={{ mt: 1, px: 0 }}>
                                Manage settings
                            </ActionButton>
                    </ContentPanel>
                </Stack>
            </Box>
        </PageSection>
    );
};

export default OverviewPage;
