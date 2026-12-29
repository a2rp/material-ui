/* WorkOrdersPage.jsx - Searches, filters, edits, and safely removes maintenance work orders. */
import { useMemo, useState } from "react";
import { Alert, Box, Button, Card, CardContent, Dialog, DialogActions, DialogTitle, IconButton, InputAdornment, MenuItem, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { FiEdit2, FiPlus, FiSearch, FiTrash2, FiX } from "react-icons/fi";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import WorkOrderDialog from "../components/app/WorkOrderDialog.jsx";

const WorkOrdersPage = ({ workOrders, technicians, saveWorkOrder, removeWorkOrder }) => {
    // Search and status filters stay local to this page and do not change the demo records.
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [editing, setEditing] = useState(null);
    const [adding, setAdding] = useState(false);
    const [removing, setRemoving] = useState(null);
    const [notice, setNotice] = useState("");
    // The visible rows are calculated from the shared list and the current filter values.
    const rows = useMemo(() => workOrders.filter((job) => (status === "All statuses" || job.status === status) && `${job.id} ${job.title} ${job.site} ${job.asset} ${job.technician}`.toLowerCase().includes(query.toLowerCase())), [workOrders, query, status]);
    const save = (job) => { saveWorkOrder(job); setAdding(false); setEditing(null); setNotice(`${job.id} saved. The dispatch board is updated.`); };

    return <Box>
        <PageIntro eyebrow="MAINTENANCE REGISTER" title="Work orders" description="Track planned jobs, their site and equipment, and the technician responsible." icon={FiEdit2} action={<Button variant="contained" startIcon={<FiPlus />} onClick={() => setAdding(true)}>Create work order</Button>} />
        {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ mb: 2 }}>{notice}</Alert>}
        {/* The register keeps each job's location, assignment, schedule, and status in one row. */}
        <Card className="section-card work-orders-card"><CardContent>
            <Stack className="filter-row" direction={{ xs: "column", md: "row" }} spacing={1.5}>
                <TextField type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs, sites, assets, or technicians" aria-label="Search work orders" slotProps={{ input: { startAdornment: <InputAdornment position="start"><FiSearch className="search-icon" /></InputAdornment> } }} />
                <TextField select label="Status" value={status} onChange={(event) => setStatus(event.target.value)} className="status-filter" slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}>{["All statuses", "Scheduled", "In progress", "Needs parts", "Completed"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}</TextField>
            </Stack>
            <Typography className="result-count">Showing {rows.length} of {workOrders.length} work orders</Typography>
            <TableContainer className="table-wrap"><Table aria-label="Work orders">
                <TableHead><TableRow><TableCell>Work order</TableCell><TableCell>Site and asset</TableCell><TableCell>Technician</TableCell><TableCell>Priority</TableCell><TableCell>Schedule</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
                <TableBody>{rows.map((job) => <TableRow key={job.id} hover>
                    <TableCell data-label="Work order"><Typography className="job-title">{job.title}</Typography><Typography className="muted-copy">{job.id}</Typography></TableCell>
                    <TableCell data-label="Site and asset">{job.site}<Typography className="muted-copy">{job.asset}</Typography></TableCell><TableCell data-label="Technician">{job.technician}</TableCell><TableCell data-label="Priority"><StatusChip label={job.priority} /></TableCell>
                    <TableCell data-label="Schedule">{new Date(job.start).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</TableCell><TableCell data-label="Status"><StatusChip label={job.status} /></TableCell>
                    <TableCell data-label="Actions" align="right"><Stack className="row-actions" direction="row" spacing={0.5} sx={{ justifyContent: "flex-end" }}>
                        <IconButton className="icon-action" data-title="Edit work order" aria-label={`Edit ${job.id}`} onClick={() => setEditing(job)}><FiEdit2 /></IconButton>
                        <IconButton className="icon-action danger-action" data-title="Delete work order" aria-label={`Delete ${job.id}`} onClick={() => setRemoving(job)}><FiTrash2 /></IconButton>
                    </Stack></TableCell>
                </TableRow>)}
                {!rows.length && <TableRow><TableCell colSpan={7}><Typography className="empty-state">No work orders match those filters.</Typography></TableCell></TableRow>}
                </TableBody>
            </Table></TableContainer>
        </CardContent></Card>
        {/* Mounting only while open gives each new or edited order a clean form state. */}
        {(adding || editing) && <WorkOrderDialog key={editing?.id ?? "new-work-order"} open order={editing} technicians={technicians} onClose={() => { setAdding(false); setEditing(null); }} onSave={save} />}
        {/* Deletion has its own explicit confirmation step. */}
        <Dialog open={Boolean(removing)} onClose={() => setRemoving(null)} disableScrollLock transitionDuration={0}>
            <DialogTitle>Delete {removing?.id}?</DialogTitle><DialogActions sx={{ p: 2 }}><Button onClick={() => setRemoving(null)} startIcon={<FiX />}>Cancel</Button><Button color="error" variant="contained" startIcon={<FiTrash2 />} onClick={() => { removeWorkOrder(removing.id); setRemoving(null); }}>Delete work order</Button></DialogActions>
        </Dialog>
    </Box>;
};

export default WorkOrdersPage;
