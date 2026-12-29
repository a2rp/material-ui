// File: ReviewsPage.jsx
// Purpose: Filter the review queue and let reviewers save scores, assignments, and recommendations.

import { useEffect, useMemo } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import { FiCheckSquare, FiEdit3, FiSearch } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";

import ReviewDialog from "../components/app/ReviewDialog.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { filterApplications } from "../utils/filterApplications.js";
import { formatDate, getAverageScore } from "../utils/formatters.js";

const reviewFilters = ["Needs review", "All applications", "Completed reviews"];

const ReviewsPage = ({ applications, onUpdateApplication }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const selectedId = searchParams.get("app");
    const selectedApplication = applications.find((application) => application.id === selectedId);
    const currentFilter = searchParams.get("view") || "Needs review";

    const visibleApplications = useMemo(() => {
        const matchingApplications = filterApplications(applications, {
            query,
            status: "All statuses",
            program: "All programs",
        });

        if (currentFilter === "Completed reviews") {
            return matchingApplications.filter((application) =>
                ["Shortlisted", "Awarded", "Declined"].includes(application.status),
            );
        }

        if (currentFilter === "All applications") {
            return matchingApplications;
        }

        return matchingApplications.filter((application) =>
            ["Pending", "In review"].includes(application.status),
        );
    }, [applications, currentFilter, query]);

    useEffect(() => {
        if (!selectedId) {
            return;
        }

        document.getElementById(`review-${selectedId}`)?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    }, [selectedId, visibleApplications.length]);

    const updateParams = (updates) => {
        const nextParams = new URLSearchParams(searchParams);

        Object.entries(updates).forEach(([key, value]) => {
            if (!value || value === "Needs review") {
                nextParams.delete(key);
            } else {
                nextParams.set(key, value);
            }
        });

        setSearchParams(nextParams);
    };

    const closeReview = () => updateParams({ app: "" });

    return (
        <Box className="page-stack">
            <PageHeading
                eyebrow="REVIEW WORKSPACE"
                title="Reviews"
                description="Assign ownership, apply the same four-part rubric, and record a recommendation."
                icon={FiCheckSquare}
            />

            <Card className="surface-card applications-card">
                <CardContent>
                    <Box className="filter-bar review-filter-bar">
                        <TextField
                            className="application-search"
                            label="Search review queue"
                            type="search"
                            value={query}
                            onChange={(event) => updateParams({ q: event.target.value })}
                            placeholder="Search applicant, program, or reviewer"
                            slotProps={{
                                input: {
                                    startAdornment: <FiSearch aria-hidden="true" />,
                                },
                            }}
                            fullWidth
                        />
                        <FormControl className="filter-control review-view-filter">
                            <InputLabel id="review-view-label">Show</InputLabel>
                            <Select
                                labelId="review-view-label"
                                label="Show"
                                value={currentFilter}
                                onChange={(event) => updateParams({ view: event.target.value })}
                                MenuProps={{ disableScrollLock: true }}
                            >
                                {reviewFilters.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>

                    <Box className="result-summary">
                        <Typography>
                            <strong>{visibleApplications.length}</strong> applications in {currentFilter.toLowerCase()}
                        </Typography>
                    </Box>

                    <Box className="table-scroll-region">
                        <Table className="reviews-table" aria-label="Scholarship review queue">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Applicant</TableCell>
                                    <TableCell>Reviewer</TableCell>
                                    <TableCell>Submitted</TableCell>
                                    <TableCell>Rubric score</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="right">Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {visibleApplications.map((application) => {
                                    const averageScore = getAverageScore(application.scores);

                                    return (
                                        <TableRow
                                            id={`review-${application.id}`}
                                            key={application.id}
                                            className={selectedId === application.id ? "is-selected" : ""}
                                        >
                                            <TableCell>
                                                <Box className="table-person">
                                                    <Box className="person-avatar" aria-hidden="true">
                                                        {application.name.split(" ").map((part) => part[0]).join("")}
                                                    </Box>
                                                    <Box>
                                                        <strong>{application.name}</strong>
                                                        <span>{application.program}</span>
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell>{application.reviewer}</TableCell>
                                            <TableCell>{formatDate(application.submitted)}</TableCell>
                                            <TableCell>
                                                {averageScore ? (
                                                    `${averageScore.toFixed(1)} / 5`
                                                ) : (
                                                    <span className="muted-copy">Not scored</span>
                                                )}
                                            </TableCell>
                                            <TableCell><StatusChip status={application.status} /></TableCell>
                                            <TableCell align="right">
                                                <IconButton
                                                    className="row-action-button"
                                                    aria-label={`Review ${application.name}'s application`}
                                                    data-title="Open review"
                                                    onClick={() => updateParams({ app: application.id })}
                                                >
                                                    <FiEdit3 aria-hidden="true" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </Box>

                    {visibleApplications.length === 0 && (
                        <Box className="empty-state">
                            <Typography component="h2">No applications in this view</Typography>
                            <Typography className="muted-copy">
                                Choose another queue view or adjust your search.
                            </Typography>
                        </Box>
                    )}
                    <Box className="review-help-note">
                        <Typography>
                            A review contains four scores from 1 to 5, an assigned reviewer,
                            notes, and one recommendation.
                        </Typography>
                        <Button onClick={() => updateParams({ view: "All applications" })}>See all applications</Button>
                    </Box>
                </CardContent>
            </Card>

            <ReviewDialog
                key={selectedApplication?.id || "closed"}
                application={selectedApplication}
                open={Boolean(selectedApplication)}
                onClose={closeReview}
                onSave={onUpdateApplication}
            />
        </Box>
    );
};

export default ReviewsPage;
