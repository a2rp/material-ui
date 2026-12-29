/* VolunteerAvatar.jsx - Shows a fictional portrait inline with a safe initials fallback. */
import { useState } from "react";
import { Avatar } from "@mui/material";

const VolunteerAvatar = ({ volunteer, size = 42 }) => {
    const [imageFailed, setImageFailed] = useState(false);
    const initials = volunteer.name
        .split(" ")
        .slice(0, 2)
        .map((part) => part[0])
        .join("");

    return (
        <Avatar
            className="volunteer-avatar"
            alt={volunteer.name}
            sx={{ width: size, height: size }}
        >
            {!imageFailed && volunteer.avatar ? (
                <img
                    src={volunteer.avatar}
                    alt=""
                    onError={() => setImageFailed(true)}
                />
            ) : (
                initials
            )}
        </Avatar>
    );
};

export default VolunteerAvatar;
