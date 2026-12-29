// File: TeamPage.jsx
// Use: Manage the people who belong to the demo workspace.
// Work: Searches, filters, sorts, paginates, invites, edits, and removes members.
import { useMemo, useState } from "react";
import {
    Alert,
    Avatar,
    Box,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    TableSortLabel,
    Typography,
} from "@mui/material";
import { LuPencil, LuTrash2, LuUserPlus, LuUsers, LuX } from "react-icons/lu";

import PageIntro from "../components/ui/PageIntro";
import ActionButton from "../components/ui/ActionButton";
import BodyText from "../components/ui/BodyText";
import PageSection from "../components/ui/PageSection";
import SearchField from "../components/ui/SearchField";
import MemberDialog from "../components/app/MemberDialog";

const statusColors = { Active: "success", Invited: "warning", Suspended: "default" };

const TeamPage = ({ members, addMember, updateMember, removeMember }) => {
    // These state values remember the current search, filters, dialog, and table page.
    const [search, setSearch] = useState("");
    const [teamFilter, setTeamFilter] = useState("All teams");
    const [statusFilter, setStatusFilter] = useState("All statuses");
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [memberToRemove, setMemberToRemove] = useState(null);
    const [notice, setNotice] = useState("");
    const [orderBy, setOrderBy] = useState("name");
    const [order, setOrder] = useState("asc");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(7);

    // Build team filter options from data so newly added teams appear automatically.
    const teams = useMemo(() => ["All teams", ...new Set(members.map((member) => member.team))], [members]);
    // Apply filters first, then sort. Pagination uses this final list below.
    const filteredMembers = useMemo(() => {
        const query = search.trim().toLowerCase();
        return members
            .filter((member) => teamFilter === "All teams" || member.team === teamFilter)
            .filter((member) => statusFilter === "All statuses" || member.status === statusFilter)
            .filter((member) => !query || `${member.name} ${member.email} ${member.team} ${member.role}`.toLowerCase().includes(query))
            .sort((first, second) => {
                const comparison = String(first[orderBy]).localeCompare(String(second[orderBy]));
                return order === "asc" ? comparison : -comparison;
            });
    }, [members, order, orderBy, search, statusFilter, teamFilter]);

    const openInvite = () => {
        // Clear the edit selection so the dialog opens with blank invite defaults.
        setEditingMember(null);
        setDialogOpen(true);
    };
    const openEdit = (member) => {
        // Remember the selected row so the dialog can show its current values.
        setEditingMember(member);
        setDialogOpen(true);
    };
    const saveMember = (member) => {
        // The selected edit record decides whether this is an update or a new invite.
        if (editingMember) {
            updateMember({ ...editingMember, ...member });
            setNotice(`${member.name} updated.`);
        } else {
            addMember(member);
            setNotice(`Invite prepared for ${member.name}.`);
        }
        setDialogOpen(false);
        setEditingMember(null);
    };
    const confirmRemove = () => {
        // This handler runs only after the visitor confirms the removal dialog.
        removeMember(memberToRemove);
        setNotice(`${memberToRemove.name} removed from the workspace.`);
        setMemberToRemove(null);
    };
    const requestSort = (field) => {
        // Clicking the active column reverses its order; a new column starts ascending.
        if (orderBy === field) setOrder((current) => current === "asc" ? "desc" : "asc");
        else {
            setOrderBy(field);
            setOrder("asc");
        }
    };

    return (
        <PageSection>
            <PageIntro
                icon={LuUsers}
                eyebrow="PEOPLE"
                title="Team directory"
                description="Keep member access, team assignments, and invitations in one place. Changes last for this session."
            />
            {/* Search and filters narrow the member list before sorting and pagination. */}
            <Stack direction={{ xs: "column", lg: "row" }} spacing={1.5} justifyContent="space-between">
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                    <SearchField
                        size="small"
                        label="Search members"
                        value={search}
                        onChange={(event) => { setSearch(event.target.value); setPage(0); }}
                        sx={{ width: { xs: "100%", sm: 280 } }}
                    />
                    <FormControl size="small" sx={{ minWidth: 170 }}>
                        <InputLabel id="team-filter-label">Team</InputLabel>
                        <Select labelId="team-filter-label" label="Team" value={teamFilter} onChange={(event) => { setTeamFilter(event.target.value); setPage(0); }} MenuProps={{ disableScrollLock: true }}>
                            {teams.map((team) => <MenuItem key={team} value={team}>{team}</MenuItem>)}
                        </Select>
                    </FormControl>
                    <FormControl size="small" sx={{ minWidth: 170 }}>
                        <InputLabel id="status-filter-label">Status</InputLabel>
                        <Select labelId="status-filter-label" label="Status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(0); }} MenuProps={{ disableScrollLock: true }}>
                            {["All statuses", "Active", "Invited", "Suspended"].map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                        </Select>
                    </FormControl>
                </Stack>
                <ActionButton variant="contained" icon={LuUserPlus} onClick={openInvite} sx={{ alignSelf: { xs: "stretch", lg: "center" } }}>
                    Invite member
                </ActionButton>
            </Stack>

            {/* Display the current page of rows and the table's page controls. */}
            <Paper variant="outlined" sx={{ overflow: "hidden" }}>
                <TableContainer sx={{ display: { xs: "none", sm: "block" }, overflowX: "auto" }}>
                    <Table sx={{ minWidth: 880 }} aria-label="Team members">
                        <TableHead>
                            <TableRow>
                                <TableCell sortDirection={orderBy === "name" ? order : false}>
                                    <TableSortLabel active={orderBy === "name"} direction={orderBy === "name" ? order : "asc"} onClick={() => requestSort("name")}>Member</TableSortLabel>
                                </TableCell>
                                <TableCell sortDirection={orderBy === "team" ? order : false}>
                                    <TableSortLabel active={orderBy === "team"} direction={orderBy === "team" ? order : "asc"} onClick={() => requestSort("team")}>Team</TableSortLabel>
                                </TableCell>
                                <TableCell sortDirection={orderBy === "role" ? order : false}>
                                    <TableSortLabel active={orderBy === "role"} direction={orderBy === "role" ? order : "asc"} onClick={() => requestSort("role")}>Role</TableSortLabel>
                                </TableCell>
                                <TableCell sortDirection={orderBy === "status" ? order : false}>
                                    <TableSortLabel active={orderBy === "status"} direction={orderBy === "status" ? order : "asc"} onClick={() => requestSort("status")}>Status</TableSortLabel>
                                </TableCell>
                                <TableCell sortDirection={orderBy === "joined" ? order : false}>
                                    <TableSortLabel active={orderBy === "joined"} direction={orderBy === "joined" ? order : "asc"} onClick={() => requestSort("joined")}>Added</TableSortLabel>
                                </TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredMembers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((member) => (
                                <TableRow hover key={member.id}>
                                    <TableCell>
                                        <Stack direction="row" spacing={1.25} alignItems="center">
                                            <Avatar sx={{ width: 34, height: 34, fontSize: 13, bgcolor: "primary.light", color: "primary.dark" }}>{member.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</Avatar>
                                            <Box>
                                                <Typography variant="body2" fontWeight={650}>{member.name}</Typography>
                                                <Typography variant="caption" color="text.secondary">{member.email}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>{member.team}</TableCell>
                                    <TableCell>{member.role}</TableCell>
                                    <TableCell><Chip size="small" label={member.status} color={statusColors[member.status]} variant="outlined" /></TableCell>
                                    <TableCell>{new Date(`${member.joined}T00:00:00`).toLocaleDateString()}</TableCell>
                                    <TableCell align="right">
                                        {/* Keep compact row actions icon-only and name each action for assistive technology. */}
                                        <Stack direction="row" justifyContent="flex-end" spacing={0.5}>
                                            <IconButton
                                                size="small"
                                                className="icon-action-tooltip"
                                                data-title={`Edit ${member.name}`}
                                                aria-label={`Edit ${member.name}`}
                                                onClick={() => openEdit(member)}
                                            >
                                                <LuPencil size={18} aria-hidden="true" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                className="icon-action-tooltip"
                                                data-title={`Remove ${member.name}`}
                                                aria-label={`Remove ${member.name}`}
                                                onClick={() => setMemberToRemove(member)}
                                            >
                                                <LuTrash2 size={18} aria-hidden="true" />
                                            </IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {filteredMembers.length === 0 && (
                                <TableRow><TableCell colSpan={6} align="center" sx={{ py: 6 }}>
                                    <Typography fontWeight={650}>No team members found</Typography>
                                    <BodyText>Try another search or filter.</BodyText>
                                </TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                {/* Use stacked member cards on phones so all details stay visible without sideways scrolling. */}
                <Stack spacing={1} sx={{ display: { xs: "flex", sm: "none" }, p: 1 }}>
                    {filteredMembers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((member) => (
                        <Paper key={member.id} variant="outlined" sx={{ p: 1.5 }}>
                            <Stack direction="row" spacing={1.25} alignItems="center" justifyContent="space-between">
                                <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
                                    <Avatar sx={{ width: 34, height: 34, fontSize: 13, bgcolor: "primary.light", color: "primary.dark" }}>{member.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</Avatar>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant="body2" fontWeight={650} sx={{ overflowWrap: "anywhere" }}>{member.name}</Typography>
                                        <Typography variant="caption" color="text.secondary" sx={{ overflowWrap: "anywhere" }}>{member.email}</Typography>
                                    </Box>
                                </Stack>
                                <Stack direction="row" spacing={0.25} flexShrink={0}>
                                    <IconButton size="small" className="icon-action-tooltip" data-title={`Edit ${member.name}`} aria-label={`Edit ${member.name}`} onClick={() => openEdit(member)}>
                                        <LuPencil size={18} aria-hidden="true" />
                                    </IconButton>
                                    <IconButton size="small" color="error" className="icon-action-tooltip" data-title={`Remove ${member.name}`} aria-label={`Remove ${member.name}`} onClick={() => setMemberToRemove(member)}>
                                        <LuTrash2 size={18} aria-hidden="true" />
                                    </IconButton>
                                </Stack>
                            </Stack>
                            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center" sx={{ mt: 1, pl: "46px" }}>
                                <Typography variant="caption" color="text.secondary">{member.team}</Typography>
                                <Typography variant="caption" color="text.secondary">·</Typography>
                                <Typography variant="caption" color="text.secondary">{member.role}</Typography>
                                <Chip size="small" label={member.status} color={statusColors[member.status]} variant="outlined" />
                            </Stack>
                        </Paper>
                    ))}
                    {filteredMembers.length === 0 && (
                        <Box sx={{ py: 4, textAlign: "center" }}>
                            <Typography fontWeight={650}>No team members found</Typography>
                            <BodyText>Try another search or filter.</BodyText>
                        </Box>
                    )}
                </Stack>
                {/* Page controls select which part of filteredMembers is displayed above. */}
                <TablePagination
                    component="div"
                    count={filteredMembers.length}
                    page={page}
                    onPageChange={(_, nextPage) => setPage(nextPage)}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={(event) => { setRowsPerPage(Number(event.target.value)); setPage(0); }}
                    rowsPerPageOptions={[5, 7, 10]}
                />
            </Paper>

            {/* One form component is reused for both new invites and edits. */}
            <MemberDialog
                key={`${editingMember?.id ?? "new"}-${dialogOpen}`}
                open={dialogOpen}
                onClose={() => { setDialogOpen(false); setEditingMember(null); }}
                onSave={saveMember}
                initialMember={editingMember}
            />
            {/* Confirm removal before changing the in-memory member list. */}
            <Dialog
                open={Boolean(memberToRemove)}
                onClose={() => setMemberToRemove(null)}
                disableScrollLock
                transitionDuration={0}
                aria-labelledby="remove-member-title"
            >
                <DialogTitle id="remove-member-title">Remove team member?</DialogTitle>
                <DialogContent>
                    <BodyText>{memberToRemove?.name} will lose access to this workspace for this session.</BodyText>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <ActionButton onClick={() => setMemberToRemove(null)} icon={LuX}>Cancel</ActionButton>
                    <ActionButton color="error" variant="contained" icon={LuTrash2} onClick={confirmRemove}>
                        Remove member
                    </ActionButton>
                </DialogActions>
            </Dialog>
            <Snackbar open={Boolean(notice)} autoHideDuration={3000} onClose={() => setNotice("")} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
                <Alert onClose={() => setNotice("")} severity="success" variant="filled">{notice}</Alert>
            </Snackbar>
        </PageSection>
    );
};

export default TeamPage;
