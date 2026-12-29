// src/components/app/AssetPreviewModal.jsx previews an asset without page scroll locking.
import { useState } from "react";
import { Box, Button, Fade, IconButton, Modal, TextareaAutosize, Typography } from "@mui/material";
import { FiCheck, FiClock, FiX } from "react-icons/fi";

import StatusChip from "../ui/StatusChip.jsx";

const AssetPreviewModal = ({ asset, open, onClose, onSaveReview }) => {
    const [reviewNote, setReviewNote] = useState(asset?.reviewNote ?? "");

    if (!asset) return null;

    return (
        <Modal
            open={open}
            onClose={onClose}
            disableScrollLock
            closeAfterTransition
            aria-labelledby="asset-preview-title"
            aria-describedby="asset-preview-description"
        >
            <Fade in={open}>
                <Box className="asset-preview-modal">
                    <IconButton
                        className="preview-close action-icon"
                        data-title="Close preview"
                        aria-label="Close preview"
                        onClick={onClose}
                    >
                        <FiX />
                    </IconButton>
                    <div className="preview-artwork-wrap">
                        <img
                            className="preview-artwork"
                            src={asset.cover}
                            alt={`Artwork preview for ${asset.title}`}
                        />
                    </div>
                    <div className="preview-details">
                        <div className="preview-title-row">
                            <div>
                                <span className="eyebrow">{asset.type}</span>
                                <Typography component="h2" variant="h2" id="asset-preview-title">
                                    {asset.title}
                                </Typography>
                            </div>
                            <StatusChip status={asset.status} />
                        </div>
                        <Typography color="text.secondary" id="asset-preview-description">
                            {asset.format} · {asset.dimensions}
                        </Typography>
                        <div className="asset-metadata-grid">
                            <div>
                                <span>Folder</span>
                                <strong>{asset.folderLabel}</strong>
                            </div>
                            <div>
                                <span>Owner</span>
                                <strong>{asset.owner}</strong>
                            </div>
                            <div>
                                <span>Last updated</span>
                                <strong>{asset.updated}</strong>
                            </div>
                            <div>
                                <span>Version</span>
                                <strong>v{asset.version}</strong>
                            </div>
                        </div>
                        <div className="preview-review-block">
                            <Typography variant="h3">Review note</Typography>
                            <TextareaAutosize
                                minRows={3}
                                maxRows={6}
                                value={reviewNote}
                                onChange={(event) => setReviewNote(event.target.value)}
                                placeholder="Add feedback for the creative team..."
                                aria-label="Asset review note"
                                className="review-note-input"
                            />
                            <Typography variant="caption" color="text.secondary">
                                This note stays in this demo until the page is refreshed.
                            </Typography>
                        </div>
                        <div className="preview-actions">
                            <Button
                                startIcon={<FiClock />}
                                onClick={() =>
                                    onSaveReview({ ...asset, reviewNote, status: "In review" })
                                }
                            >
                                Request review
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<FiCheck />}
                                onClick={() =>
                                    onSaveReview({ ...asset, reviewNote, status: "Approved" })
                                }
                            >
                                Mark approved
                            </Button>
                        </div>
                    </div>
                </Box>
            </Fade>
        </Modal>
    );
};

export default AssetPreviewModal;
