// File: WorkspaceSidebar.jsx
// Use: Show the app's brand and page navigation inside a drawer.
// Work: Builds active NavLinks from config and closes the mobile drawer after navigation.
import { NavLink } from "react-router-dom";
import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from "@mui/material";
import { LuActivity, LuBookOpen, LuLayoutDashboard, LuSettings, LuShield, LuUsers, LuX } from "react-icons/lu";

import { config } from "../../config";
import ActionButton from "../ui/ActionButton";
import AppImage from "../ui/AppImage";

// Match each route to the icon shown beside its navigation label.
const navigationIcons = {
    "/overview": LuLayoutDashboard,
    "/team": LuUsers,
    "/roles": LuShield,
    "/activity": LuActivity,
    "/settings": LuSettings,
    "/guide": LuBookOpen,
};

const WorkspaceSidebar = ({ onNavigate }) => (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
        {/* Show the logo and app name at the top of the drawer. */}
        <Toolbar sx={{ px: 2.5, gap: 1.25, minHeight: "72px !important" }}>
            <AppImage src={config.assets.logo} alt="" width={34} height={34} />
            <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle1" fontWeight={750} noWrap>
                    {config.website.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                    Team workspace
                </Typography>
            </Box>
            {/* This close button is only visible in the mobile drawer. */}
            <ActionButton
                size="small"
                icon={LuX}
                onClick={onNavigate}
                sx={{ ml: "auto", display: { md: "none" }, minWidth: 0 }}
            >
                Close
            </ActionButton>
        </Toolbar>
        <Divider />
        <Box component="nav" aria-label="Workspace navigation" sx={{ p: 1.5 }}>
            <Typography variant="overline" color="text.secondary" sx={{ px: 1.5, display: "block", mb: 0.75 }}>
                WORKSPACE
            </Typography>
            {/* Build every navigation item from the shared route config. */}
            <List disablePadding>
                {config.navigation.map(({ path, label }) => {
                    const Icon = navigationIcons[path];
                    return (
                        <ListItemButton
                            key={path}
                            component={NavLink}
                            to={path}
                            className="nav-link-tooltip"
                            data-title={label}
                            end
                            onClick={onNavigate}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                minHeight: 44,
                                transition: "box-shadow 160ms ease",
                                "&:hover": { boxShadow: 1 },
                                "&.active": { bgcolor: "action.selected", color: "primary.main" },
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 34, color: "inherit" }}>
                                <Icon size={18} aria-hidden="true" />
                            </ListItemIcon>
                            <ListItemText primary={label} primaryTypographyProps={{ variant: "body2", fontWeight: 600 }} />
                        </ListItemButton>
                    );
                })}
            </List>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ px: 2.5, py: 2, borderTop: 1, borderColor: "divider" }}>
            <Typography variant="caption" color="text.secondary">
                Demo changes reset on refresh.
            </Typography>
        </Box>
    </Box>
);

export default WorkspaceSidebar;
