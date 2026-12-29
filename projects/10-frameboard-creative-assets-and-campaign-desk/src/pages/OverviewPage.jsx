// src/pages/OverviewPage.jsx introduces the creative workspace at a glance.
import { NavLink } from "react-router-dom";
import { Avatar, Button, Card, CardContent, Typography } from "@mui/material";
import PaletteOutlined from "@mui/icons-material/PaletteOutlined";
import {
    FiActivity,
    FiArchive,
    FiArrowRight,
    FiCheckCircle,
    FiClock,
    FiLayers,
    FiPlus,
    FiTrendingUp,
} from "react-icons/fi";

import MetricCard from "../components/ui/MetricCard.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { assetsWithArtwork } from "../data/frameboardData.js";

const OverviewPage = ({ assets, campaigns }) => {
    const featuredAssets = assetsWithArtwork(assets.slice(0, 4));
    const assetsForReview = assets.filter((asset) => asset.status === "In review").length;
    const totalBudget = campaigns.reduce((total, campaign) => total + campaign.budget, 0);
    const estimatedReach = campaigns.reduce((total, campaign) => total + campaign.reach, 0);

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Creative operations"
                title="Good ideas, moving forward."
                description="Keep campaign reviews, creative files, and the people behind them in one shared desk."
                icon={FiLayers}
                action={
                    <Button
                        component={NavLink}
                        to="/campaigns?new=1"
                        variant="contained"
                        startIcon={<FiPlus />}
                    >
                        Plan a campaign
                    </Button>
                }
            />

            <section className="metric-grid" aria-label="Workspace summary">
                <MetricCard
                    label="Campaigns"
                    value={campaigns.length}
                    detail="Across the active workspace"
                    icon={FiActivity}
                    tone="violet"
                />
                <MetricCard
                    label="Assets for review"
                    value={assetsForReview}
                    detail="Waiting for creative feedback"
                    icon={FiArchive}
                    tone="blue"
                />
                <MetricCard
                    label="Planned budget"
                    value={`$${(totalBudget / 1000).toFixed(0)}k`}
                    detail="Across the campaign queue"
                    icon={FiCheckCircle}
                    tone="amber"
                />
                <MetricCard
                    label="Estimated reach"
                    value={`${(estimatedReach / 1000).toFixed(1)}k`}
                    detail="Audience across active launches"
                    icon={FiTrendingUp}
                    tone="green"
                />
            </section>

            <section className="overview-columns">
                <Card className="panel-card campaign-overview-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    Campaigns in motion
                                </Typography>
                                <Typography color="text.secondary">
                                    A quick pulse on the creative pipeline.
                                </Typography>
                            </div>
                            <Button component={NavLink} to="/campaigns" endIcon={<FiArrowRight />}>
                                All campaigns
                            </Button>
                        </div>
                        <div className="overview-campaign-list">
                            {campaigns.slice(0, 3).map((campaign) => (
                                <NavLink
                                    className="overview-campaign-row"
                                    key={campaign.id}
                                    to={`/campaigns?campaign=${campaign.id}`}
                                >
                                    <span
                                        className="campaign-color"
                                        style={{ backgroundColor: campaign.color }}
                                    />
                                    <span className="overview-campaign-copy">
                                        <strong>{campaign.name}</strong>
                                        <small>
                                            {campaign.client} · due {campaign.due}
                                        </small>
                                    </span>
                                    <span className="campaign-owner">
                                        <Avatar>
                                            {campaign.owner
                                                .split(" ")
                                                .map((part) => part[0])
                                                .join("")}
                                        </Avatar>
                                        {campaign.owner}
                                    </span>
                                    <StatusChip status={campaign.status} />
                                </NavLink>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="panel-card progress-card">
                    <CardContent>
                        <div className="section-heading">
                            <div>
                                <Typography component="h2" variant="h2">
                                    Review rhythm
                                </Typography>
                                <Typography color="text.secondary">
                                    This month, across the team.
                                </Typography>
                            </div>
                            <span className="big-progress-icon">
                                <PaletteOutlined fontSize="small" />
                            </span>
                        </div>
                        <div className="review-progress-number">
                            <strong>12</strong>
                            <span>creative reviews completed</span>
                        </div>
                        <div className="progress-track">
                            <span style={{ width: "68%" }} />
                        </div>
                        <div className="progress-caption">
                            <span>Weekly target: 18</span>
                            <strong>68%</strong>
                        </div>
                        <div className="insight-note">
                            <FiClock />
                            <span>Median feedback time</span>
                            <strong>1.4 days</strong>
                        </div>
                        <Button component={NavLink} to="/insights" endIcon={<FiArrowRight />}>
                            Explore insights
                        </Button>
                    </CardContent>
                </Card>
            </section>

            <section className="panel-card featured-assets-section">
                <div className="section-heading">
                    <div>
                        <Typography component="h2" variant="h2">
                            Recently touched
                        </Typography>
                        <Typography color="text.secondary">
                            The latest work added to your creative library.
                        </Typography>
                    </div>
                    <Button component={NavLink} to="/assets" endIcon={<FiArrowRight />}>
                        Browse library
                    </Button>
                </div>
                <div className="featured-assets-grid">
                    {featuredAssets.map((asset) => (
                        <NavLink
                            key={asset.id}
                            to={`/assets?asset=${asset.id}`}
                            className="featured-asset-card"
                        >
                            <img src={asset.cover} alt={`Abstract artwork for ${asset.title}`} />
                            <span className="featured-asset-meta">
                                <strong>{asset.title}</strong>
                                <small>
                                    {asset.type} · {asset.updated}
                                </small>
                            </span>
                        </NavLink>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default OverviewPage;
