// File: OverviewPage.jsx
// Purpose: Summarize catalog size, stock on hand, reorder needs, and items that need attention.

import { Button, Card, CardContent, LinearProgress, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { FiArrowRight, FiBox, FiClipboard, FiDollarSign, FiGrid, FiPackage, FiPlus } from "react-icons/fi";

import PageIntro from "../components/ui/PageIntro.jsx";
import StockStatusChip from "../components/ui/StockStatusChip.jsx";
import { formatCurrency, getStockStatus } from "../utils/inventoryHelpers.js";

const OverviewPage = ({ inventory }) => {
    const { items, summary } = inventory;
    const needsAttention = items
        .filter((item) => getStockStatus(item).key !== "in-stock")
        .sort((left, right) => left.quantity - right.quantity)
        .slice(0, 5);
    const reorderCount = summary.lowStock + summary.outOfStock;

    const metrics = [
        {
            label: "Catalog items",
            value: summary.itemCount,
            detail: "Unique products tracked",
            icon: FiPackage,
            tone: "blue",
        },
        {
            label: "Units on hand",
            value: summary.units.toLocaleString("en-IN"),
            detail: "Across all catalog items",
            icon: FiBox,
            tone: "green",
        },
        {
            label: "Need attention",
            value: reorderCount,
            detail: `${summary.outOfStock} out of stock, ${summary.lowStock} low`,
            icon: FiClipboard,
            tone: "amber",
            to: "/inventory?status=low",
        },
        {
            label: "Stock value",
            value: formatCurrency(summary.stockValue),
            detail: "Estimated at unit cost",
            icon: FiDollarSign,
            tone: "violet",
        },
    ];

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Stockroom overview"
                title="Inventory overview"
                description="See what is on hand, what needs reordering, and where your stock is stored."
                icon={FiGrid}
                action={(
                    <Button
                        component={NavLink}
                        to="/inventory"
                        variant="contained"
                        startIcon={<FiPlus />}
                    >
                        Manage inventory
                    </Button>
                )}
            />

            <div className="metric-grid">
                {metrics.map(({ label, value, detail, icon: Icon, tone, to }) => {
                    const content = (
                        <CardContent className="metric-card__content">
                            <span className={`metric-card__icon metric-card__icon--${tone}`}>
                                <Icon aria-hidden="true" />
                            </span>
                            <span className="metric-card__copy">
                                <Typography component="span" className="metric-card__label">
                                    {label}
                                </Typography>
                                <Typography component="strong" className="metric-card__value">
                                    {value}
                                </Typography>
                                <Typography component="span" className="metric-card__detail">
                                    {detail}
                                </Typography>
                            </span>
                            {to && <FiArrowRight className="metric-card__arrow" aria-hidden="true" />}
                        </CardContent>
                    );

                    return (
                        <Card
                            key={label}
                            component={to ? NavLink : "article"}
                            to={to}
                            className={`metric-card${to ? " metric-card--link" : ""}`}
                            data-title={to ? "Show items that need attention" : undefined}
                        >
                            {content}
                        </Card>
                    );
                })}
            </div>

            <div className="overview-grid">
                <Card className="panel-card">
                    <CardContent className="panel-card__content">
                        <div className="panel-heading">
                            <div>
                                <Typography component="h2" className="panel-heading__title">
                                    Items to review
                                </Typography>
                                <Typography className="panel-heading__hint">
                                    Low and empty stock, sorted by quantity.
                                </Typography>
                            </div>
                            <Button
                                component={NavLink}
                                to="/inventory?status=low"
                                endIcon={<FiArrowRight />}
                            >
                                View attention list
                            </Button>
                        </div>

                        {needsAttention.length > 0 ? (
                            <div className="attention-list">
                                {needsAttention.map((item) => {
                                    const stockPercent = item.reorderPoint
                                        ? Math.min((item.quantity / item.reorderPoint) * 100, 100)
                                        : 100;

                                    return (
                                        <div className="attention-row" key={item.id}>
                                            <div className="attention-row__main">
                                                <span className="attention-row__icon">
                                                    <FiPackage aria-hidden="true" />
                                                </span>
                                                <div className="attention-row__copy">
                                                    <strong>{item.name}</strong>
                                                    <small>{item.sku} <span aria-hidden="true">·</span> {item.location}</small>
                                                </div>
                                            </div>
                                            <div className="attention-row__stock">
                                                <strong>{item.quantity} <span>on hand</span></strong>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={stockPercent}
                                                    className={`stock-progress stock-progress--${getStockStatus(item).key}`}
                                                    aria-label={`${item.name} stock compared with reorder point`}
                                                />
                                            </div>
                                            <StockStatusChip item={item} />
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <FiPackage aria-hidden="true" />
                                <strong>Every item is above its reorder point</strong>
                                <span>Check back after the next stock update.</span>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="panel-card stock-health-card">
                    <CardContent className="panel-card__content">
                        <div className="panel-heading">
                            <div>
                                <Typography component="h2" className="panel-heading__title">
                                    Stock health
                                </Typography>
                                <Typography className="panel-heading__hint">
                                    A quick count of the current catalog.
                                </Typography>
                            </div>
                            <span className="stock-health-card__badge">
                                {summary.itemCount} items
                            </span>
                        </div>
                        <div className="health-summary">
                            <div className="health-summary__number">{summary.itemCount - reorderCount}</div>
                            <div>
                                <strong>items are comfortably stocked</strong>
                                <span>Stock is above its reorder point.</span>
                            </div>
                        </div>
                        <div className="health-bar" aria-label="Stock health distribution">
                            <span
                                className="health-bar__in-stock"
                                style={{ width: `${summary.itemCount ? ((summary.itemCount - reorderCount) / summary.itemCount) * 100 : 0}%` }}
                            />
                            <span
                                className="health-bar__low"
                                style={{ width: `${summary.itemCount ? (summary.lowStock / summary.itemCount) * 100 : 0}%` }}
                            />
                            <span
                                className="health-bar__out"
                                style={{ width: `${summary.itemCount ? (summary.outOfStock / summary.itemCount) * 100 : 0}%` }}
                            />
                        </div>
                        <div className="health-legend">
                            <span><i className="health-legend__dot health-legend__dot--in" /> In stock <strong>{summary.itemCount - reorderCount}</strong></span>
                            <span><i className="health-legend__dot health-legend__dot--low" /> Low <strong>{summary.lowStock}</strong></span>
                            <span><i className="health-legend__dot health-legend__dot--out" /> Out <strong>{summary.outOfStock}</strong></span>
                        </div>
                        <Button
                            component={NavLink}
                            to="/inventory?status=low"
                            variant="outlined"
                            endIcon={<FiArrowRight />}
                            className="health-action"
                        >
                            Review reorder needs
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <Card className="overview-note">
                <CardContent>
                    <div>
                        <Typography component="p" className="eyebrow">A simple stock check-in</Typography>
                        <Typography component="p" className="overview-note__title">
                            {reorderCount === 0
                                ? "Your catalog is above its reorder points."
                                : `${reorderCount} ${reorderCount === 1 ? "item needs" : "items need"} a stock check.`}
                        </Typography>
                        <Typography className="overview-note__copy">
                            This demo uses sample inventory and keeps changes in memory until refresh.
                        </Typography>
                    </div>
                    <Button component={NavLink} to="/guide" endIcon={<FiArrowRight />}>
                        How this demo works
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default OverviewPage;
