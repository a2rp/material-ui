// src/pages/CampaignsPage.jsx manages the searchable, editable campaign queue.
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Avatar,
    Button,
    Card,
    CardContent,
    IconButton,
    InputAdornment,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { FiArrowUpRight, FiEdit2, FiPlus, FiSearch } from "react-icons/fi";

import CampaignReviewDialog from "../components/app/CampaignReviewDialog.jsx";
import NewCampaignDialog from "../components/app/NewCampaignDialog.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const statusOptions = ["Planning", "In progress", "In review", "Ready"];
const fieldLabels = {
    name: "Campaign name",
    client: "Client",
    owner: "Owner",
    status: "Status",
    due: "Due date",
};

const CampaignsPage = ({ assets, campaigns, onCampaignUpdate, onNotice }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All campaigns");
    const [selectionModel, setSelectionModel] = useState({ type: "include", ids: new Set() });
    const selectedCampaign =
        campaigns.find((campaign) => campaign.id === searchParams.get("campaign")) ?? null;
    const newCampaignOpen = searchParams.get("new") === "1";

    const filteredCampaigns = useMemo(
        () =>
            campaigns.filter((campaign) => {
                const matchesSearch = [
                    campaign.name,
                    campaign.client,
                    campaign.owner,
                    campaign.type,
                ]
                    .join(" ")
                    .toLowerCase()
                    .includes(search.toLowerCase());
                return (
                    matchesSearch &&
                    (statusFilter === "All campaigns" || campaign.status === statusFilter)
                );
            }),
        [campaigns, search, statusFilter],
    );

    const openCampaign = (campaign) => {
        setSearchParams({ campaign: campaign.id });
    };

    const closeCampaign = () => {
        setSearchParams({}, { replace: true });
    };

    const processRowUpdate = (updatedRow) => {
        const existingRow = campaigns.find((campaign) => campaign.id === updatedRow.id);
        const editedFields = ["name", "client", "owner", "status", "due"].filter(
            (field) => existingRow?.[field] !== updatedRow[field],
        );
        const changeSummary = editedFields.map((field) => fieldLabels[field]).join(", ");
        const savedRow = editedFields.length
            ? {
                  ...updatedRow,
                  history: [
                      {
                          date: "Just now",
                          title: `${changeSummary} updated in queue`,
                          person: updatedRow.owner,
                      },
                      ...updatedRow.history,
                  ],
              }
            : updatedRow;
        onCampaignUpdate(savedRow);
        onNotice(`${savedRow.name} updated`);
        return savedRow;
    };

    const createCampaign = (campaign) => {
        onCampaignUpdate(campaign);
        onNotice(`${campaign.name} added to the workspace`);
    };

    const columns = [
        {
            field: "name",
            headerName: "Campaign",
            minWidth: 220,
            flex: 1.35,
            editable: true,
            renderCell: ({ row }) => (
                <button className="campaign-name-cell" onClick={() => openCampaign(row)}>
                    <span className="campaign-name-copy">
                        <span className="campaign-title-line">
                            <span className="campaign-grid-color" style={{ backgroundColor: row.color }} />
                            <strong>{row.name}</strong>
                        </span>
                        <small>{row.type}</small>
                    </span>
                    <FiArrowUpRight aria-hidden="true" />
                </button>
            ),
        },
        { field: "client", headerName: "Client", minWidth: 150, flex: 0.9, editable: true },
        {
            field: "owner",
            headerName: "Owner",
            minWidth: 160,
            flex: 0.9,
            editable: true,
            renderCell: ({ value }) => (
                <span className="grid-owner">
                    <Avatar>
                        {value
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                    </Avatar>
                    {value}
                </span>
            ),
        },
        {
            field: "status",
            headerName: "Status",
            type: "singleSelect",
            valueOptions: statusOptions,
            minWidth: 145,
            editable: true,
            renderCell: ({ value }) => <StatusChip status={value} />,
        },
        { field: "due", headerName: "Due date", minWidth: 140, flex: 0.7, editable: true },
        { field: "approvals", headerName: "Approvals", minWidth: 120, flex: 0.6 },
        {
            field: "actions",
            headerName: "Actions",
            width: 86,
            cellClassName: "grid-action-cell",
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: ({ row }) => (
                <IconButton
                    className="action-icon"
                    data-title="Review campaign"
                    aria-label={`Review ${row.name}`}
                    onClick={() => openCampaign(row)}
                >
                    <FiEdit2 />
                </IconButton>
            ),
        },
    ];

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Campaign workspace"
                title="Campaigns"
                description="Set owners, track approvals, and keep every creative launch moving."
                action={
                    <Button
                        variant="contained"
                        startIcon={<FiPlus />}
                        onClick={() => setSearchParams({ new: "1" })}
                    >
                        New campaign
                    </Button>
                }
            />
            <Card className="panel-card campaigns-panel">
                <CardContent>
                    <div className="table-toolbar">
                        <div>
                            <Typography component="h2" variant="h2">
                                Campaign queue
                            </Typography>
                            <Typography color="text.secondary">
                                Edit campaign, client, owner, status, and due date right in the
                                table.
                            </Typography>
                        </div>
                        <div className="table-filters">
                            <TextField
                                type="search"
                                size="small"
                                placeholder="Search campaigns"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                aria-label="Search campaigns"
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <FiSearch />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                            <TextField
                                select
                                size="small"
                                label="Show"
                                value={statusFilter}
                                onChange={(event) => setStatusFilter(event.target.value)}
                                className="status-filter-select"
                                slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                            >
                                {["All campaigns", ...statusOptions].map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </div>
                    </div>
                    <div className="data-grid-wrap">
                        <DataGrid
                            rows={filteredCampaigns}
                            columns={columns}
                            checkboxSelection
                            disableRowSelectionOnClick
                            rowSelectionModel={selectionModel}
                            onRowSelectionModelChange={setSelectionModel}
                            processRowUpdate={processRowUpdate}
                            onProcessRowUpdateError={() =>
                                onNotice("That change could not be saved. Please try again.")
                            }
                            pageSizeOptions={[5, 10]}
                            initialState={{
                                pagination: { paginationModel: { pageSize: 5, page: 0 } },
                                sorting: { sortModel: [{ field: "due", sort: "asc" }] },
                            }}
                            autoHeight
                            aria-label="Campaign queue table"
                        />
                    </div>
                    <div className="grid-help-line">
                        <span>{filteredCampaigns.length} campaigns shown</span>
                        <span>
                            {selectionModel.ids.size} selected · Select column headings to sort,
                            filter, or hide a column.
                        </span>
                    </div>
                </CardContent>
            </Card>
            <CampaignReviewDialog
                key={selectedCampaign?.id ?? "closed"}
                campaign={selectedCampaign}
                assets={assets}
                onClose={closeCampaign}
                onSave={(campaign) => {
                    onCampaignUpdate(campaign);
                    onNotice(`${campaign.name} saved`);
                }}
            />
            <NewCampaignDialog
                open={newCampaignOpen}
                onClose={() => setSearchParams({}, { replace: true })}
                onCreate={createCampaign}
            />
        </div>
    );
};

export default CampaignsPage;
