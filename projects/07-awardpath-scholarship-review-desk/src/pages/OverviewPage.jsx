// File: OverviewPage.jsx
// Purpose: Summarize the scholarship cycle and direct reviewers to the next application to assess.

import { Box, Button, Card, CardContent, LinearProgress, Typography } from "@mui/material";
import {
    FiArrowRight,
    FiAward,
    FiCheckCircle,
    FiClock,
    FiFileText,
    FiUsers,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";

import PageHeading from "../components/ui/PageHeading.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { formatCurrency, formatDate } from "../utils/formatters.js";

const OverviewPage = ({ applications }) => {
    const pendingCount = applications.filter((application) =>
        ["Pending", "In review"].includes(application.status),
    ).length;
    const shortlistedCount = applications.filter((application) => application.status === "Shortlisted").length;
    const awardedApplications = applications.filter((application) => application.status === "Awarded");
    const committedAmount = awardedApplications.reduce(
        (total, application) => total + (application.awardAmount || 0),
        0,
    );
    const reviewQueue = applications.filter((application) =>
        ["Pending", "In review"].includes(application.status),
    ).slice(0, 4);

    const metrics = [
        {
            label: "Applications",
            value: applications.length,
            note: "Across 3 programs",
            icon: FiFileText,
            tone: "blue",
        },
        {
            label: "Need review",
            value: pendingCount,
            note: "Pending or in progress",
            icon: FiClock,
            tone: "amber",
        },
        {
            label: "Shortlisted",
            value: shortlistedCount,
            note: "Ready for committee",
            icon: FiUsers,
            tone: "violet",
        },
        {
            label: "Awarded",
            value: formatCurrency(committedAmount),
            note: `${awardedApplications.length} award recorded`,
            icon: FiAward,
            tone: "green",
        },
    ];

    const programSummary = [
        {
            label: "STEM Futures Award",
            count: applications.filter((item) => item.program === "STEM Futures Award").length,
            total: applications.length,
            color: "#356d91",
        },
        {
            label: "Community Leaders Grant",
            count: applications.filter((item) => item.program === "Community Leaders Grant").length,
            total: applications.length,
            color: "#b97842",
        },
        {
            label: "Arts & Culture Fellowship",
            count: applications.filter((item) => item.program === "Arts & Culture Fellowship").length,
            total: applications.length,
            color: "#8870a5",
        },
    ];

    return (
        <Box className="page-stack">
            <PageHeading
                eyebrow="SCHOLARSHIP CYCLE · DECEMBER 2026"
                title="A clearer path to every decision"
                description="Review applications, share the workload, and keep award recommendations moving."
                icon={FiUsers}
                action={
                    <Button
                        component={NavLink}
                        to="/reviews"
                        variant="contained"
                        endIcon={<FiArrowRight aria-hidden="true" />}
                    >
                        Open review queue
                    </Button>
                }
            />

            <Box className="metric-grid">
                {metrics.map(({ label, value, note, icon: Icon, tone }) => (
                    <Card className={`metric-card metric-card--${tone}`} key={label}>
                        <CardContent>
                            <Box className="metric-card__icon"><Icon aria-hidden="true" /></Box>
                            <Typography className="metric-card__label">{label}</Typography>
                            <Typography component="p" className="metric-card__value">{value}</Typography>
                            <Typography className="metric-card__note">{note}</Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Box className="overview-grid">
                <Card className="surface-card overview-queue-card">
                    <CardContent>
                        <Box className="section-card-heading">
                            <Box>
                                <Typography component="h2">Next in the review queue</Typography>
                                <Typography className="muted-copy">
                                    Start with an application that needs attention.
                                </Typography>
                            </Box>
                            <Button component={NavLink} to="/reviews" endIcon={<FiArrowRight aria-hidden="true" />}>
                                View queue
                            </Button>
                        </Box>
                        <Box className="overview-queue-list">
                            {reviewQueue.map((application) => (
                                <NavLink
                                    className="overview-queue-item"
                                    to={`/reviews?app=${application.id}`}
                                    key={application.id}
                                    data-title={`Review ${application.name}'s application`}
                                >
                                    <Box className="person-avatar" aria-hidden="true">
                                        {application.name.split(" ").map((part) => part[0]).join("")}
                                    </Box>
                                    <Box className="overview-queue-item__copy">
                                        <strong>{application.name}</strong>
                                        <span>{application.program}</span>
                                    </Box>
                                    <span className="queue-date">{formatDate(application.submitted)}</span>
                                    <StatusChip status={application.status} />
                                </NavLink>
                            ))}
                        </Box>
                    </CardContent>
                </Card>

                <Card className="surface-card program-summary-card">
                    <CardContent>
                        <Box className="section-card-heading">
                            <Box>
                                <Typography component="h2">Applications by program</Typography>
                                <Typography className="muted-copy">A quick workload check for this cycle.</Typography>
                            </Box>
                            <Box className="summary-icon"><FiCheckCircle aria-hidden="true" /></Box>
                        </Box>
                        <Box className="program-summary-list">
                            {programSummary.map(({ label, count, total, color }) => (
                                <Box className="program-summary-row" key={label}>
                                    <Box className="program-summary-row__top">
                                        <span>{label}</span>
                                        <strong>{count} applications</strong>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={Math.min(100, (count / total) * 100)}
                                        sx={{ "& .MuiLinearProgress-bar": { backgroundColor: color } }}
                                        aria-label={`${count} applications for ${label}`}
                                    />
                                </Box>
                            ))}
                        </Box>
                        <Box className="cycle-note">
                            <FiClock aria-hidden="true" />
                            <Typography>
                                {pendingCount} applications still need a reviewer decision.
                                Keep the shortlist current before the committee meeting.
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Box>

            <Card className="callout-card">
                <CardContent>
                    <Box className="callout-card__copy">
                        <Typography className="page-eyebrow">REVIEW WORKFLOW</Typography>
                        <Typography component="h2">
                            One consistent rubric, from first read to recommendation.
                        </Typography>
                        <Typography className="muted-copy">
                            Assign a reviewer, score four criteria, and record a clear next
                            step.
                        </Typography>
                    </Box>
                    <Button
                        component={NavLink}
                        to="/guide#review-workflow"
                        endIcon={<FiArrowRight aria-hidden="true" />}
                    >
                        How the review works
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
};

export default OverviewPage;
