// File: ProjectGuidePage.jsx
// Use: Explain Workloom's purpose and the Material UI patterns shown in the app.
// Work: Maps each workspace route to its main workflow and UI demonstrations.
import { Box, Chip, Stack, Typography } from "@mui/material";
import { LuBookOpen, LuBuilding2, LuClipboardList, LuSettings2, LuShieldCheck, LuUsers } from "react-icons/lu";

import BodyText from "../components/ui/BodyText";
import ContentPanel from "../components/ui/ContentPanel";
import IconHeading from "../components/ui/IconHeading";
import PageIntro from "../components/ui/PageIntro";
import PageSection from "../components/ui/PageSection";

const demonstrations = [
    {
        title: "Overview",
        icon: LuBuilding2,
        summary: "Workspace counts, recent activity, and an access health summary.",
        mui: "Responsive layout, cards, lists, chips, progress, and route navigation.",
    },
    {
        title: "Team",
        icon: LuUsers,
        summary: "Find, filter, sort, page through, invite, edit, and remove members.",
        mui: "Tables, sorting, pagination, search fields, selects, validation, dialogs, and snackbars.",
    },
    {
        title: "Roles and permissions",
        icon: LuShieldCheck,
        summary: "Review and change what each workspace role can access.",
        mui: "Checkbox controls, accessible labels, table layout, and state-driven feedback.",
    },
    {
        title: "Activity",
        icon: LuClipboardList,
        summary: "Search and filter the changes made during this browser session.",
        mui: "Search, select filters, chips, a timeline layout, and pagination.",
    },
    {
        title: "Settings",
        icon: LuSettings2,
        summary: "Edit the workspace profile and member invitation preferences.",
        mui: "Controlled text fields, switches, form validation, and action buttons.",
    },
];

const ProjectGuidePage = () => (
    <PageSection>
        <PageIntro
            icon={LuBookOpen}
            eyebrow="PROJECT GUIDE"
            title="About Workloom"
            description="A small team operations workspace built to show how Material UI components work together in realistic flows."
        />

        <ContentPanel>
            <Stack spacing={1}>
                <IconHeading icon={LuBuilding2} fontWeight={700}>What this project is</IconHeading>
                <BodyText variant="body1">
                    Workloom brings a team directory, role access, recent workspace changes, and basic preferences into one responsive app. The sample workspace is local to this browser session, so edits reset when the page is refreshed.
                </BodyText>
            </Stack>
        </ContentPanel>

        <Stack spacing={1.5}>
            <IconHeading icon={LuClipboardList} fontWeight={700}>What the app demonstrates</IconHeading>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: 2 }}>
                {demonstrations.map(({ title, icon: Icon, summary, mui }) => (
                    <ContentPanel key={title}>
                        <Stack spacing={1.25}>
                            <IconHeading icon={Icon} variant="h6" fontWeight={700}>{title}</IconHeading>
                            <BodyText>{summary}</BodyText>
                            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="flex-start">
                                <Chip size="small" color="primary" variant="outlined" label="MUI in use" />
                                <Typography variant="body2" color="text.secondary">{mui}</Typography>
                            </Stack>
                        </Stack>
                    </ContentPanel>
                ))}
            </Box>
        </Stack>

        <ContentPanel>
            <Stack spacing={1}>
                <IconHeading icon={LuShieldCheck} fontWeight={700}>Demo boundaries</IconHeading>
                <BodyText>
                    This is a frontend demonstration. It has no authentication service, backend, invitation delivery, or real permission enforcement. Changes stay in memory and reset on refresh.
                </BodyText>
            </Stack>
        </ContentPanel>
    </PageSection>
);

export default ProjectGuidePage;
