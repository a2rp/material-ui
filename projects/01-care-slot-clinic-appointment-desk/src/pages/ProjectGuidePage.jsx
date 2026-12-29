// ProjectGuidePage.jsx - Explains CareSlot's purpose, workflows, demo limits, and MUI usage.
import { Box, Paper, Typography } from "@mui/material";
import { TbCalendarCheck, TbChartBar, TbClipboardList, TbHeartHandshake, TbUsers } from "react-icons/tb";
import PageIntro from "../components/ui/PageIntro";

const sections = [
    { icon: TbCalendarCheck, title: "Coordinate appointments", text: "Book or update a visit, choose a patient and care provider, set the date and start time, and give the team a short note. A provider cannot be booked twice at the same time." },
    { icon: TbUsers, title: "Find patient and provider details", text: "Use the patient directory to search contact and visit information. The care team page shows specialties and upcoming workload." },
    { icon: TbChartBar, title: "Understand the clinic day", text: "The overview brings today's appointments, arrival progress, and weekly booking trends together so staff can spot the next task quickly." },
];

function ProjectGuidePage() {
    return (
        <Box className="page-stack guide-page">
            <PageIntro eyebrow="ABOUT THIS PROJECT" icon={TbClipboardList} title="CareSlot, at a glance" description="CareSlot is a small clinic operations desk for coordinating appointments, patient records, and provider schedules." />
            <Paper className="guide-banner" elevation={0}><span className="guide-banner-icon"><TbHeartHandshake aria-hidden="true" /></span><Box><Typography component="h2">A practical clinic workflow</Typography><Typography>It demonstrates how Material UI and MUI X can support a realistic, multi-page scheduling task with clear feedback and responsive layouts.</Typography></Box></Paper>
            <Box className="guide-grid">{sections.map(({ icon: Icon, title, text }) => <Paper className="guide-card" elevation={0} key={title}><Icon aria-hidden="true" /><Typography component="h2">{title}</Typography><Typography>{text}</Typography></Paper>)}</Box>
            <Paper className="content-card guide-details" elevation={0}><Typography component="h2" className="section-title">What this project demonstrates</Typography><Box component="ul"><li><strong>Material UI Core:</strong> app navigation, responsive layout, cards, forms, dialogs, buttons, chips, snackbars, and accessible controls.</li><li><strong>MUI X Community:</strong> Data Grid for searchable records, Date and Time Pickers for booking, and Charts for clinic activity summaries.</li><li><strong>React patterns:</strong> lazy route loading, a shared state owner with simple props, form validation, and focused empty or success feedback.</li></Box><Typography className="demo-note">Demo data lives in memory and resets after a page reload. No patient data is stored or sent to a server.</Typography></Paper>
        </Box>
    );
}

export default ProjectGuidePage;
