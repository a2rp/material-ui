// src/pages/InsightsPage.jsx turns campaign filters into useful charts and rows.
import { useMemo, useState } from "react";
import { Box, Card, CardContent, MenuItem, TextField, Typography } from "@mui/material";
import { LineChart, ScatterChart } from "@mui/x-charts";
import { DataGrid } from "@mui/x-data-grid";
import { FiBarChart2, FiTrendingUp } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";

const weeks = ["Dec 1", "Dec 8", "Dec 15", "Dec 22", "Dec 29"];

const InsightsPage = ({ campaigns }) => {
    const [campaignFilter, setCampaignFilter] = useState("all");
    const [metric, setMetric] = useState("spend");

    const visibleCampaigns = useMemo(
        () =>
            campaignFilter === "all"
                ? campaigns
                : campaigns.filter((campaign) => campaign.id === campaignFilter),
        [campaignFilter, campaigns],
    );

    const lineSeries = useMemo(
        () =>
            visibleCampaigns.map((campaign, index) => {
                const baseline = metric === "spend" ? campaign.spend : campaign.reach;
                const factors =
                    index % 2 === 0 ? [0.32, 0.48, 0.65, 0.83, 1] : [0.2, 0.41, 0.55, 0.78, 1];
                return {
                    id: campaign.id,
                    label: campaign.name,
                    data: factors.map((factor) => Math.round(baseline * factor)),
                    color: campaign.color,
                    showMark: false,
                    curve: "monotoneX",
                };
            }),
        [metric, visibleCampaigns],
    );

    const scatterSeries = useMemo(
        () => [
            {
                label: "Campaigns",
                data: visibleCampaigns.map((campaign) => ({
                    x: campaign.budget,
                    y: campaign.reach,
                    id: campaign.id,
                })),
                color: "#5d56c8",
            },
        ],
        [visibleCampaigns],
    );

    const tableColumns = [
        { field: "name", headerName: "Campaign", minWidth: 190, flex: 1 },
        { field: "client", headerName: "Client", minWidth: 150, flex: 0.9 },
        {
            field: "spend",
            headerName: "Spend",
            minWidth: 120,
            flex: 0.7,
            valueFormatter: (value) => `$${Number(value).toLocaleString()}`,
        },
        {
            field: "budget",
            headerName: "Budget",
            minWidth: 120,
            flex: 0.7,
            valueFormatter: (value) => `$${Number(value).toLocaleString()}`,
        },
        {
            field: "reach",
            headerName: "Reach",
            minWidth: 120,
            flex: 0.7,
            valueFormatter: (value) => Number(value).toLocaleString(),
        },
        { field: "status", headerName: "Stage", minWidth: 130, flex: 0.7 },
    ];

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Performance snapshot"
                title="Insights"
                description="Compare creative activity, planned budgets, and campaign reach with filters that update the view."
                icon={FiBarChart2}
            />
            <Box
                className="insight-filter-card"
                sx={{
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "minmax(180px, 1fr) minmax(180px, 245px)",
                        lg: "minmax(180px, 1fr) minmax(180px, 245px) minmax(180px, 245px)",
                    },
                }}
            >
                <div>
                    <strong>Explore the numbers</strong>
                    <span>Choose a campaign and measurement to update the charts and table.</span>
                </div>
                <TextField
                    select
                    size="small"
                    label="Campaign"
                    value={campaignFilter}
                    onChange={(event) => setCampaignFilter(event.target.value)}
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    <MenuItem value="all">All campaigns</MenuItem>
                    {campaigns.map((campaign) => (
                        <MenuItem key={campaign.id} value={campaign.id}>
                            {campaign.name}
                        </MenuItem>
                    ))}
                </TextField>
                <TextField
                    select
                    size="small"
                    label="Trend metric"
                    value={metric}
                    onChange={(event) => setMetric(event.target.value)}
                    slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                >
                    <MenuItem value="spend">Spend over time</MenuItem>
                    <MenuItem value="reach">Reach over time</MenuItem>
                </TextField>
            </Box>

            <section className="chart-grid">
                <Card className="panel-card chart-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    {metric === "spend" ? "Spend" : "Reach"} over time
                                </Typography>
                                <Typography color="text.secondary">
                                    A five-week sample view for{" "}
                                    {campaignFilter === "all"
                                        ? "all campaigns"
                                        : visibleCampaigns[0]?.name}
                                    .
                                </Typography>
                            </div>
                            <span className="chart-heading-icon">
                                <FiTrendingUp />
                            </span>
                        </div>
                        <LineChart
                            height={315}
                            xAxis={[
                                {
                                    scaleType: "point",
                                    data: weeks,
                                    tickLabelStyle: { fontSize: 12 },
                                },
                            ]}
                            yAxis={[
                                {
                                    valueFormatter: (value) =>
                                        metric === "spend"
                                            ? `$${Math.round(value / 1000)}k`
                                            : `${Math.round(value / 1000)}k`,
                                    tickLabelStyle: { fontSize: 12 },
                                },
                            ]}
                            series={lineSeries}
                            grid={{ horizontal: true }}
                            margin={{ left: 56, right: 18, top: 18, bottom: 32 }}
                            slotProps={{
                                legend: {
                                    direction: "row",
                                    position: { vertical: "bottom", horizontal: "middle" },
                                },
                            }}
                        />
                    </CardContent>
                </Card>
                <Card className="panel-card chart-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    Budget and audience
                                </Typography>
                                <Typography color="text.secondary">
                                    Each point compares planned spend with estimated reach.
                                </Typography>
                            </div>
                            <span className="chart-heading-icon tone-blue">
                                <FiBarChart2 />
                            </span>
                        </div>
                        <ScatterChart
                            height={315}
                            xAxis={[
                                {
                                    label: "Budget ($)",
                                    min: 0,
                                    tickLabelStyle: { fontSize: 12 },
                                    valueFormatter: (value) => `$${Math.round(value / 1000)}k`,
                                },
                            ]}
                            yAxis={[
                                {
                                    label: "Estimated reach",
                                    min: 0,
                                    tickLabelStyle: { fontSize: 12 },
                                    valueFormatter: (value) => `${Math.round(value / 1000)}k`,
                                },
                            ]}
                            series={scatterSeries}
                            grid={{ horizontal: true, vertical: true }}
                            margin={{ left: 62, right: 20, top: 22, bottom: 54 }}
                        />
                    </CardContent>
                </Card>
            </section>

            <Card className="panel-card insight-table-card">
                <CardContent>
                    <div className="section-heading">
                        <div>
                            <Typography component="h2" variant="h2">
                                Campaign data
                            </Typography>
                            <Typography color="text.secondary">
                                The same filtered campaign set shown as sortable rows.
                            </Typography>
                        </div>
                        <span className="table-row-count">{visibleCampaigns.length} rows</span>
                    </div>
                    <DataGrid
                        rows={visibleCampaigns}
                        columns={tableColumns}
                        disableRowSelectionOnClick
                        pageSizeOptions={[5, 10]}
                        initialState={{ pagination: { paginationModel: { pageSize: 5, page: 0 } } }}
                        autoHeight
                    />
                </CardContent>
            </Card>
        </div>
    );
};

export default InsightsPage;
