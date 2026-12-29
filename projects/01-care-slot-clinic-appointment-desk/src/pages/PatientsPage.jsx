// PatientsPage.jsx - Lets clinic staff find a patient and review their contact and visit history.
import { Avatar, Box, Paper, TextField, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useMemo, useState } from "react";
import { TbSearch, TbUsers } from "react-icons/tb";
import PageIntro from "../components/ui/PageIntro";
import { patients } from "../data/clinicSeed";

function PatientsPage() {
    const [query, setQuery] = useState("");
    const rows = useMemo(() => patients.filter((patient) => `${patient.name} ${patient.email} ${patient.phone}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
    const columns = [
        { field: "avatarUrl", headerName: "", width: 54, sortable: false, filterable: false, align: "center", cellClassName: "patient-avatar-cell", renderCell: (params) => <Avatar className="patient-avatar" src={params.row.avatarUrl} alt={params.row.name}>{params.row.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</Avatar> },
        { field: "name", headerName: "Patient", minWidth: 165, flex: 1, renderCell: (params) => <Box className="grid-person"><strong>{params.value}</strong><small>Patient ID {params.row.id.toUpperCase()}</small></Box> },
        { field: "email", headerName: "Email", minWidth: 220, flex: 1.1 },
        { field: "phone", headerName: "Phone", minWidth: 155, flex: 0.8 },
        { field: "birthDate", headerName: "Date of birth", minWidth: 145, valueGetter: (value) => new Date(`${value}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) },
        { field: "visits", headerName: "Visits", minWidth: 110, type: "number", renderCell: (params) => <span className="visit-count">{params.value} visits</span> },
    ];

    return (
        <Box className="page-stack">
            <PageIntro eyebrow="PATIENT RECORDS" icon={TbUsers} title="Patients" description="Find patient contact details and get a quick view of how often they have visited the clinic." />
            <Paper className="content-card" elevation={0}>
                <Box className="card-heading patient-heading"><Box><Typography className="section-title">Patient directory</Typography><Typography className="muted-copy">Demo records for the Willow Creek Clinic</Typography></Box><TextField className="search-input" type="search" placeholder="Search patient records" value={query} onChange={(event) => setQuery(event.target.value)} InputProps={{ startAdornment: <TbSearch aria-hidden="true" /> }} inputProps={{ "aria-label": "Search patients" }} /></Box>
                <Box className="grid-summary"><Typography>{rows.length} patient records</Typography></Box>
                <DataGrid rows={rows} columns={columns} autoHeight disableRowSelectionOnClick pageSizeOptions={[5, 10, 25]} initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }} getRowHeight={() => 68} localeText={{ noRowsLabel: "No patients match this search." }} />
            </Paper>
        </Box>
    );
}

export default PatientsPage;
