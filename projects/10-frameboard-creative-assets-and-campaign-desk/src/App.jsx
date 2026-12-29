// src/App.jsx owns the demo state and shared application shell.
import { useMemo, useState } from "react";

import { Alert, Snackbar } from "@mui/material";
import { initialAssets, initialCampaigns } from "./data/frameboardData.js";
import AppShell from "./components/app/AppShell.jsx";
import AppRoutes from "./AppRoutes.jsx";

const App = () => {
    const [campaigns, setCampaigns] = useState(initialCampaigns);
    const [assets, setAssets] = useState(initialAssets);
    const [notice, setNotice] = useState("");
    const campaignCount = useMemo(() => campaigns.length, [campaigns.length]);

    const updateCampaign = (updatedCampaign) => {
        setCampaigns((current) => {
            const alreadyExists = current.some((campaign) => campaign.id === updatedCampaign.id);
            return alreadyExists
                ? current.map((campaign) =>
                      campaign.id === updatedCampaign.id ? updatedCampaign : campaign,
                  )
                : [...current, updatedCampaign];
        });
    };

    const updateAsset = (updatedAsset) => {
        setAssets((current) =>
            current.map((asset) => (asset.id === updatedAsset.id ? updatedAsset : asset)),
        );
    };

    return (
        <AppShell campaignCount={campaignCount}>
            <AppRoutes
                assets={assets}
                campaigns={campaigns}
                onAssetUpdate={updateAsset}
                onCampaignUpdate={updateCampaign}
                onNotice={setNotice}
            />
            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={3200}
                onClose={() => setNotice("")}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert severity="success" variant="filled" onClose={() => setNotice("")}>
                    {notice}
                </Alert>
            </Snackbar>
        </AppShell>
    );
};

export default App;
