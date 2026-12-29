/* AssetsPage.jsx - Browses sites and equipment in a hierarchy and shows selected asset details. */
import { useMemo, useState } from "react";
import { Box, Card, CardContent, Divider, Stack, Typography } from "@mui/material";
import { RichTreeView } from "@mui/x-tree-view/RichTreeView";
import { FiMapPin, FiTool } from "react-icons/fi";
import { assetTree } from "../data/fieldOpsSeed.js";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";

const AssetsPage = ({ workOrders }) => {
    const [selected, setSelected] = useState("asset-ah04");
    // RichTreeView keeps the nested locations; this flat list is only for finding the selected node.
    const flatItems = useMemo(() => {
        const all = [];
        const visit = (items) => items.forEach((item) => { all.push(item); if (item.children) visit(item.children); });
        visit(assetTree);
        return all;
    }, []);
    const item = flatItems.find((entry) => entry.id === selected);
    const matchingJobs = workOrders.filter((job) => item && (job.asset.toLowerCase().includes(item.label.toLowerCase()) || item.label.toLowerCase().includes(job.asset.toLowerCase()) || (item.children && job.site.toLowerCase().includes(item.label.toLowerCase()))));
    const isSite = item?.children;
    return <Box>
        <PageIntro eyebrow="SITE REGISTER" title="Sites and assets" description="Explore the location hierarchy and check the maintenance record for each asset." icon={FiMapPin} />
        <Box className="asset-layout">
            <Card className="section-card asset-tree-card"><CardContent><Typography variant="h6">Locations</Typography><Typography className="muted-copy">Expand a site to browse its equipment.</Typography><Divider sx={{ my: 2 }} />
                {/* A controlled selection keeps the detail card in sync with the chosen tree item. */}
                <RichTreeView items={assetTree} defaultExpandedItems={["riverside", "riverside-production"]} selectedItems={selected} onSelectedItemsChange={(_event, itemId) => itemId && setSelected(itemId)} aria-label="Site and asset locations" />
            </CardContent></Card>
            <Card className="section-card asset-detail-card"><CardContent>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}><span className="asset-icon"><FiTool /></span><Box><Typography variant="h5">{item?.label ?? "Select a site or asset"}</Typography><Typography className="muted-copy">{isSite ? "Service location" : "Maintainable equipment"}</Typography></Box></Stack>
                <Divider sx={{ my: 2.5 }} />
                <Stack direction={{ xs: "column", sm: "row" }} useFlexGap sx={{ gap: 3 }} className="asset-facts">
                    <Box><Typography className="fact-label">Condition</Typography><StatusChip label={isSite ? "Operational" : "Operational"} /></Box>
                    <Box><Typography className="fact-label">Open work orders</Typography><Typography>{matchingJobs.length || 0}</Typography></Box>
                    <Box><Typography className="fact-label">Asset reference</Typography><Typography>{item?.id ?? "-"}</Typography></Box>
                </Stack>
                <Typography variant="h6" sx={{ mt: 4, mb: 1 }}>Maintenance history</Typography>
                {matchingJobs.length ? matchingJobs.map((job) => <Stack key={job.id} className="history-row" direction="row" spacing={1} sx={{ justifyContent: "space-between", alignItems: "center" }}><Box><Typography className="job-title">{job.title}</Typography><Typography className="muted-copy">{job.id} · {job.technician}</Typography></Box><StatusChip label={job.status} /></Stack>) : <Typography className="empty-state">No matching maintenance records yet. Create a work order to add one.</Typography>}
            </CardContent></Card>
        </Box>
    </Box>;
};

export default AssetsPage;
