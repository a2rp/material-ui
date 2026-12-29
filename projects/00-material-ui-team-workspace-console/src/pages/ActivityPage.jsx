// File: ActivityPage.jsx
// Use: Review changes made during the current workspace session.
// Work: Searches, filters, and paginates the in-memory activity feed.
import { useMemo, useState } from "react";
import {
    Alert,
    Box,
    Chip,
    FormControl,
    InputLabel,
    MenuItem,
    Pagination,
    Select,
    Stack,
    Typography,
} from "@mui/material";
import { LuActivity } from "react-icons/lu";

import PageIntro from "../components/ui/PageIntro";
import BodyText from "../components/ui/BodyText";
import ContentPanel from "../components/ui/ContentPanel";
import PageSection from "../components/ui/PageSection";
import SearchField from "../components/ui/SearchField";

const labels = {
    // Shared labels keep event category chips and the filter menu consistent.
    all: "All activity",
    member: "People",
    team: "Team work",
    role: "Access",
    settings: "Settings",
};

const ActivityPage = ({ activity }) => {
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const pageSize = 6;

    // Search and type filters are combined before calculating which page to show.
    const filtered = useMemo(() => {
        const query = search.trim().toLowerCase();
        return activity.filter((event) => (filter === "all" || event.kind === filter)
            && (!query || `${event.actor} ${event.action} ${event.target}`.toLowerCase().includes(query)));
    }, [activity, filter, search]);
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    // Convert the 1-based page number into the zero-based array range for slice().
    const visibleEvents = filtered.slice((page - 1) * pageSize, page * pageSize);

    return (
        <PageSection>
            <PageIntro
                icon={LuActivity}
                eyebrow="WORKSPACE HISTORY"
                title="Activity"
                description="A readable record of changes to team membership, access, and workspace preferences."
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                <SearchField
                    size="small"
                    label="Search activity"
                    value={search}
                    onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                    sx={{ width: { xs: "100%", sm: 320 } }}
                />
                <FormControl size="small" sx={{ width: { xs: "100%", sm: 210 } }}>
                    <InputLabel id="activity-filter-label">Activity type</InputLabel>
                    <Select
                        labelId="activity-filter-label"
                        label="Activity type"
                        value={filter}
                        onChange={(event) => { setFilter(event.target.value); setPage(1); }}
                        MenuProps={{ disableScrollLock: true }}
                    >
                        {Object.entries(labels).map(([value, label]) => <MenuItem key={value} value={value}>{label}</MenuItem>)}
                    </Select>
                </FormControl>
            </Stack>
            {/* Show matching activity rows or a message when there are no matches. */}
            <ContentPanel>
                <Stack spacing={2}>
                    {visibleEvents.length ? (
                        <Stack spacing={0} sx={{ ml: 1.25, borderLeft: 1, borderColor: "divider" }}>
                            {visibleEvents.map((event) => (
                                <Box key={event.id} sx={{ position: "relative", pl: 3, pb: 3, "&:last-child": { pb: 0 } }}>
                                    <Box sx={{ position: "absolute", left: -6, top: 5, width: 11, height: 11, borderRadius: "50%", bgcolor: "primary.main", border: 2, borderColor: "background.paper" }} />
                                    <Box sx={{ minWidth: 0 }}>
                                        {/* Keep the action, category chip, and time readable as one wrapping row. */}
                                        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center">
                                            <Typography variant="body2"><strong>{event.actor}</strong> {event.action}</Typography>
                                            <Chip size="small" variant="outlined" label={labels[event.kind] ?? "Workspace"} />
                                            <Typography variant="caption" color="text.secondary">
                                                {new Date(event.time).toLocaleString()}
                                            </Typography>
                                        </Stack>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35 }}>{event.target}</Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    ) : (
                        <Alert severity="info">No activity matches these filters.</Alert>
                    )}
                    {filtered.length > pageSize && (
                        <Stack alignItems="center">
                            <Pagination count={pages} page={page} onChange={(_, nextPage) => setPage(nextPage)} color="primary" />
                        </Stack>
                    )}
                </Stack>
            </ContentPanel>
            <BodyText variant="caption">
                Activity stays in memory for this session and is not an audit log for a live service.
            </BodyText>
        </PageSection>
    );
};

export default ActivityPage;
