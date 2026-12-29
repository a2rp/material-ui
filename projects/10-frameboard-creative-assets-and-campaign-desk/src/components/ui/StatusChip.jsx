// src/components/ui/StatusChip.jsx maps workflow labels to themed chip styles.
import { Chip } from "@mui/material";
import { styled } from "@mui/material/styles";

const ThemedStatusChip = styled(Chip, {
    shouldForwardProp: (prop) => prop !== "tone",
})(({ theme, tone }) => {
    const styles = {
        positive: {
            color: theme.palette.success.dark,
            borderColor: "#c9e9d9",
            backgroundColor: "#f0fbf5",
        },
        review: {
            color: theme.palette.warning.dark,
            borderColor: "#f1dfbd",
            backgroundColor: "#fff9ed",
        },
        progress: {
            color: theme.palette.info.dark,
            borderColor: "#d2e0f3",
            backgroundColor: "#f3f8ff",
        },
        neutral: {
            color: theme.palette.text.secondary,
            borderColor: "#e4e4ea",
            backgroundColor: "#fafafd",
        },
    };

    return {
        border: "1px solid",
        fontSize: 11,
        height: 25,
        ...styles[tone],
    };
});

const StatusChip = ({ status, size = "small" }) => {
    let tone = "neutral";

    if (status === "Approved" || status === "Ready") tone = "positive";
    if (status === "In review") tone = "review";
    if (status === "In progress") tone = "progress";

    return <ThemedStatusChip size={size} label={status} className="status-chip" tone={tone} />;
};

export default StatusChip;
