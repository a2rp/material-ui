// File: ApplicationsPage.jsx
// Purpose: Search and filter the applicant catalog, with the selected record kept in the URL.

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
import { FiArrowUpRight, FiEye, FiFilter, FiSearch } from "react-icons/fi";
import { NavLink, useSearchParams } from "react-router-dom";

import ApplicationDialog from "../components/app/ApplicationDialog.jsx";
import PageHeading from "../components/ui/PageHeading.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { programOptions } from "../data/applications.js";
import { filterApplications } from "../utils/filterApplications.js";
import { formatCurrency, formatDate } from "../utils/formatters.js";

const statusOptions = ["All statuses", "Pending", "In review", "Shortlisted", "Awarded", "Declined"];

const ApplicationsPage = ({ applications }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get("q") || "";
    const status = searchParams.get("status") || "All statuses";
    const program = searchParams.get("program") || "All programs";
    const selectedId = searchParams.get("app");
    const selectedApplication = applications.find((application) => application.id === selectedId);

    const visibleApplications = useMemo(
        () => filterApplications(applications, { query, status, program }),
        [applications, program, query, status],
    );

    useEffect(() => {
        if (!selectedId) {
            return;
        }

        document.getElementById(`application-${selectedId}`)?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
        });
    }, [selectedId, visibleApplications.length]);

    const updateFilter = (key, value) => {
        const nextParams = new URLSearchParams(searchParams);

        if (value === "" || value.startsWith("All ")) {
            nextParams.delete(key);
        } else {
            nextParams.set(key, value);
        }

        setSearchParams(nextParams);
    };

    const openApplication = (applicationId) => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set("app", applicationId);
        setSearchParams(nextParams);
    };

    const closeApplication = () => {
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete("app");
        setSearchParams(nextParams);
    };

    return (
        <Box className="page-stack">
            <PageHeading
                eyebrow="APPLICATION CATALOG"
                title="Applications"
                description="Find each applicant, check their program, and open the full application before reviewing."
                icon={FiEye}
                action={
                    <Button
                        component={NavLink}
                        to="/reviews"
                        variant="contained"
                        endIcon={<FiArrowUpRight aria-hidden="true" />}
                    >
                        Go to reviews
                    </Button>
                }
            />

            <Card className="surface-card applications-card">
                <CardContent>
                    <Box className="filter-bar">
                        <TextField
                            className="application-search"
                            label="Search applications"
                            type="search"
                            value={query}
                            onChange={(event) => updateFilter("q", event.target.value)}
                            placeholder="Name, program, school, or reviewer"
                            slotProps={{
                                input: {
                                    startAdornment: <FiSearch aria-hidden="true" />,
                                },
                            }}
                            fullWidth
                        />
                        <FormControl className="filter-control">
                            <InputLabel id="application-program-label">Program</InputLabel>
                            <Select
                                labelId="application-program-label"
                                label="Program"
                                value={program}
                                onChange={(event) => updateFilter("program", event.target.value)}
                                MenuProps={{ disableScrollLock: true }}
                            >
                                {programOptions.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <FormControl className="filter-control">
                            <InputLabel id="application-status-label">Status</InputLabel>
                            <Select
                                labelId="application-status-label"
                                label="Status"
                                value={status}
                                onChange={(event) => updateFilter("status", event.target.value)}
                                MenuProps={{ disableScrollLock: true }}
                            >
                                {statusOptions.map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Box>

                    <Box className="result-summary">
                        <Typography>
                            <strong>{visibleApplications.length}</strong> of {applications.length} applications
                        </Typography>
                        {(query || status !== "All statuses" || program !== "All programs") && (
                            <Button
                                startIcon={<FiFilter aria-hidden="true" />}
                                onClick={() => setSearchParams(selectedId ? { app: selectedId } : {})}
                            >
                                Clear filters
                            </Button>
                        )}
                    </Box>

                    <Box className="table-scroll-region">
                        <Table className="applications-table" aria-label="Scholarship applications">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Applicant</TableCell>
                                    <TableCell>Program and school</TableCell>
                                    <TableCell>Submitted</TableCell>
                                    <TableCell>Requested</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="right">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {visibleApplications.map((application) => (
                                    <TableRow
                                        id={`application-${application.id}`}
                                        key={application.id}
                                        className={selectedId === application.id ? "is-selected" : ""}
                                        hover
                                        onClick={() => openApplication(application.id)}
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter" || event.key === " ") {
                                                event.preventDefault();
                                                openApplication(application.id);
                                            }
                                        }}
                                        tabIndex={0}
                                    >
                                        <TableCell>
                                            <Box className="table-person">
                                                <Box className="person-avatar" aria-hidden="true">
                                                    {application.name.split(" ").map((part) => part[0]).join("")}
                                                </Box>
                                                <Box>
                                                    <strong>{application.name}</strong>
                                                    <span>{application.email}</span>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <strong>{application.program}</strong>
                                            <span className="table-secondary">{application.school}</span>
                                        </TableCell>
                                        <TableCell>{formatDate(application.submitted)}</TableCell>
                                        <TableCell>{formatCurrency(application.requestedAmount)}</TableCell>
                                        <TableCell><StatusChip status={application.status} /></TableCell>
                                        <TableCell align="right">
                                            <IconButton
                                                className="row-action-button"
                                                aria-label={`View ${application.name}'s application`}
                                                data-title="View application"
                                                onClick={(event) => {
                                                    event.stopPropagation();
                                                    openApplication(application.id);
                                                }}
                                            >
                                                <FiEye aria-hidden="true" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Box>

                    {visibleApplications.length === 0 && (
                        <Box className="empty-state">
                            <Typography component="h2">No applications match those filters</Typography>
                            <Typography className="muted-copy">
                                Try a different name or clear one of the filters.
                            </Typography>
                            <Button onClick={() => setSearchParams({})}>Clear filters</Button>
                        </Box>
                    )}
                </CardContent>
            </Card>

            <ApplicationDialog
                application={selectedApplication}
                open={Boolean(selectedApplication)}
                onClose={closeApplication}
            />
        </Box>
    );
};

export default ApplicationsPage;
