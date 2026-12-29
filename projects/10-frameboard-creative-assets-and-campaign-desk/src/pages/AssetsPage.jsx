// src/pages/AssetsPage.jsx browses folders and previews the creative files.
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    ImageList,
    ImageListItem,
    IconButton,
    InputAdornment,
    MenuItem,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";
import Masonry from "@mui/lab/Masonry";
import { SimpleTreeView, TreeItem } from "@mui/x-tree-view";
import {
    FiArchive,
    FiCheck,
    FiChevronRight,
    FiEye,
    FiFolder,
    FiGrid,
    FiLayers,
    FiList,
    FiSearch,
} from "react-icons/fi";

import AssetPreviewModal from "../components/app/AssetPreviewModal.jsx";
import PageIntro from "../components/ui/PageIntro.jsx";
import StatusChip from "../components/ui/StatusChip.jsx";
import { assetsWithArtwork, initialFolders } from "../data/frameboardData.js";

const foldersById = new Map(initialFolders.map((folder) => [folder.id, folder]));

const collectFolderIds = (folderId) =>
    initialFolders
        .filter((folder) => folder.id === folderId || folder.parentId === folderId)
        .flatMap((folder) => [
            folder.id,
            ...initialFolders
                .filter((child) => child.parentId === folder.id)
                .map((child) => child.id),
        ]);

const folderLabel = (folderId) => foldersById.get(folderId)?.label ?? "All assets";

const AssetTile = ({ asset, index, onOpen }) => (
    <article className={`asset-card asset-ratio-${asset.ratio}`}>
        <button
            className="asset-art-button"
            onClick={() => onOpen(asset)}
            aria-label={`Preview ${asset.title}`}
        >
            <Tooltip
                placement="top"
                arrow
                title={
                    <span>
                        <strong>{asset.title}</strong>
                        <br />
                        {asset.type} · {asset.owner}
                        <br />
                        {asset.dimensions} · version {asset.version}
                    </span>
                }
            >
                <img
                    src={asset.cover}
                    alt={`Artwork preview for ${asset.title}`}
                    loading={index > 5 ? "lazy" : "eager"}
                />
            </Tooltip>
            <span className="asset-hover-open">
                <FiChevronRight aria-hidden="true" /> Open preview
            </span>
        </button>
        <div className="asset-card-copy">
            <div className="asset-card-heading">
                <strong>{asset.title}</strong>
                <StatusChip status={asset.status} />
            </div>
            <span>
                {asset.type} <i aria-hidden="true">·</i> {asset.updated}
            </span>
            <div className="asset-card-footer">
                <span>{asset.owner}</span>
                <IconButton
                    className="action-icon"
                    data-title="Open asset preview"
                    aria-label={`Open preview of ${asset.title}`}
                    onClick={() => onOpen(asset)}
                >
                    <FiEye />
                </IconButton>
            </div>
        </div>
    </article>
);

const renderFolder = (folder, folders) => {
    const children = folders.filter((candidate) => candidate.parentId === folder.id);

    return (
        <TreeItem
            key={folder.id}
            itemId={folder.id}
            label={
                <span className="tree-folder-label">
                    <FiFolder aria-hidden="true" />
                    {folder.label}
                </span>
            }
        >
            {children.map((child) => renderFolder(child, folders))}
        </TreeItem>
    );
};

const AssetsPage = ({ assets, onAssetUpdate, onNotice }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [activeFolder, setActiveFolder] = useState("all");
    const [typeFilter, setTypeFilter] = useState("All file types");
    const [view, setView] = useState("grid");
    const typedAssets = useMemo(
        () =>
            assetsWithArtwork(assets).map((asset) => ({
                ...asset,
                folderLabel: folderLabel(asset.folderId),
            })),
        [assets],
    );
    const fileTypes = useMemo(
        () => ["All file types", ...new Set(assets.map((asset) => asset.type))],
        [assets],
    );
    const selectedAsset =
        typedAssets.find((asset) => asset.id === searchParams.get("asset")) ?? null;

    const filteredAssets = useMemo(() => {
        const acceptedFolders = activeFolder === "all" ? null : collectFolderIds(activeFolder);
        return typedAssets.filter((asset) => {
            const matchesFolder = !acceptedFolders || acceptedFolders.includes(asset.folderId);
            const matchesType = typeFilter === "All file types" || asset.type === typeFilter;
            const matchesSearch = [
                asset.title,
                asset.type,
                asset.owner,
                asset.format,
                folderLabel(asset.folderId),
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase());
            return matchesFolder && matchesType && matchesSearch;
        });
    }, [activeFolder, search, typeFilter, typedAssets]);

    const openAsset = (asset) => {
        setSearchParams({ asset: asset.id });
    };

    const closeAsset = () => {
        setSearchParams({}, { replace: true });
    };

    const saveAssetReview = (updatedAsset) => {
        onAssetUpdate(updatedAsset);
        onNotice(`${updatedAsset.title} · ${updatedAsset.status}`);
        closeAsset();
    };

    return (
        <div className="page-stack">
            <PageIntro
                eyebrow="Creative library"
                title="Asset library"
                description="Find the right artwork, check its details, and leave review feedback in context."
                icon={FiArchive}
            />
            <section className="assets-workspace">
                <aside className="folder-panel">
                    <div className="folder-panel-heading">
                        <Typography component="h2" variant="h3">
                            Folders
                        </Typography>
                        <span>{assets.length} files</span>
                    </div>
                    <SimpleTreeView
                        aria-label="Asset folders"
                        selectedItems={activeFolder}
                        onSelectedItemsChange={(_event, itemId) => setActiveFolder(itemId ?? "all")}
                        defaultExpandedItems={["brand", "campaigns"]}
                    >
                        <TreeItem
                            itemId="all"
                            label={
                                <span className="tree-folder-label">
                                    <FiLayers aria-hidden="true" />
                                    All assets <small>{assets.length}</small>
                                </span>
                            }
                        />
                        {initialFolders
                            .filter((folder) => folder.parentId === null && folder.id !== "all")
                            .map((folder) => renderFolder(folder, initialFolders))}
                    </SimpleTreeView>
                    <div className="folder-tip">
                        <FiCheck />
                        <span>
                            Files are grouped for this demo. Pick a folder to narrow the gallery.
                        </span>
                    </div>
                </aside>
                <div className="asset-results">
                    <div className="asset-filter-bar">
                        <TextField
                            type="search"
                            size="small"
                            placeholder="Search assets, people, formats"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            aria-label="Search assets"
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
                            label="File type"
                            value={typeFilter}
                            onChange={(event) => setTypeFilter(event.target.value)}
                            className="asset-type-filter"
                            slotProps={{ select: { MenuProps: { disableScrollLock: true } } }}
                        >
                            {fileTypes.map((type) => (
                                <MenuItem key={type} value={type}>
                                    {type}
                                </MenuItem>
                            ))}
                        </TextField>
                        <div className="view-toggle" role="group" aria-label="Asset layout">
                            <IconButton
                                className={view === "grid" ? "is-selected" : ""}
                                onClick={() => setView("grid")}
                                data-title="Grid layout"
                                aria-label="Grid layout"
                            >
                                <FiGrid />
                            </IconButton>
                            <IconButton
                                className={view === "masonry" ? "is-selected" : ""}
                                onClick={() => setView("masonry")}
                                data-title="Masonry layout"
                                aria-label="Masonry layout"
                            >
                                <FiList />
                            </IconButton>
                        </div>
                    </div>
                    <div className="asset-result-count">
                        <strong>{filteredAssets.length} assets</strong>
                        <span>
                            in {activeFolder === "all" ? "all folders" : folderLabel(activeFolder)}
                        </span>
                    </div>
                    {filteredAssets.length ? (
                        view === "grid" ? (
                            <ImageList className="asset-image-list" cols={3} gap={16}>
                                {filteredAssets.map((asset, index) => (
                                    <ImageListItem key={asset.id}>
                                        <AssetTile asset={asset} index={index} onOpen={openAsset} />
                                    </ImageListItem>
                                ))}
                            </ImageList>
                        ) : (
                            <Masonry
                                className="asset-masonry"
                                columns={{ xs: 1, sm: 2, lg: 3 }}
                                spacing={2}
                            >
                                {filteredAssets.map((asset, index) => (
                                    <AssetTile
                                        key={asset.id}
                                        asset={asset}
                                        index={index}
                                        onOpen={openAsset}
                                    />
                                ))}
                            </Masonry>
                        )
                    ) : (
                        <div className="empty-assets">
                            <FiSearch />
                            <strong>No matching assets</strong>
                            <span>Try another folder, file type, or search phrase.</span>
                        </div>
                    )}
                </div>
            </section>
            <AssetPreviewModal
                key={selectedAsset?.id ?? "closed"}
                asset={selectedAsset}
                open={Boolean(selectedAsset)}
                onClose={closeAsset}
                onSaveReview={saveAssetReview}
            />
        </div>
    );
};

export default AssetsPage;
