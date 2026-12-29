// File: AppShell.jsx
// Use: Give every route the same responsive workspace frame.
// Work: Shows the app bar, desktop and mobile navigation drawers, route content, and footer.
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { AppBar, Box, Divider, Drawer, Toolbar, Typography } from "@mui/material";
import { LuMenu } from "react-icons/lu";

import { config } from "../../config";
import ActionButton from "../ui/ActionButton";
import Footer from "./Footer";
import WorkspaceSidebar from "./WorkspaceSidebar";

const drawerWidth = 256;

const AppShell = ({ children }) => {
    // Track whether the temporary navigation drawer is open on a small screen.
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();
    const currentPage = config.navigation.find(({ path }) => path === location.pathname);
    const closeMobileNavigation = () => setMobileOpen(false);

    return (
        <Box sx={{ display: "flex", width: "100%", minWidth: 0, minHeight: "100vh", overflowX: "hidden" }}>
            {/* Keep the current page name and mobile menu control in the top bar. */}
            <AppBar
                position="fixed"
                color="inherit"
                elevation={0}
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    borderBottom: 1,
                    borderColor: "divider",
                    left: { xs: 0, md: `${drawerWidth}px` },
                    right: 0,
                }}
            >
                <Toolbar sx={{ gap: 1.5 }}>
                    <ActionButton size="small" icon={LuMenu} onClick={() => setMobileOpen(true)} sx={{ display: { md: "none" } }}>
                        Menu
                    </ActionButton>
                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle1" fontWeight={700} noWrap>
                            {currentPage?.label ?? "Workspace"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap>
                            {config.website.name} / Team operations
                        </Typography>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* The sidebar owns the brand and navigation links for wide screens. */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    display: { xs: "none", md: "block" },
                    "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box", borderRightColor: "divider" },
                }}
            >
                <WorkspaceSidebar onNavigate={closeMobileNavigation} />
            </Drawer>
            {/* On small screens the same sidebar appears in a temporary drawer. */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={closeMobileNavigation}
                ModalProps={{ disableScrollLock: true }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
                }}
            >
                <WorkspaceSidebar onNavigate={closeMobileNavigation} />
            </Drawer>

            {/* Place route content between the shared header and footer. */}
            <Box sx={{ display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0, minHeight: "100vh" }}>
                <Toolbar />
                <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3, lg: 4 } }}>
                    <Box sx={{ maxWidth: 1440, mx: "auto", width: "100%" }}>{children}</Box>
                </Box>
                <Divider />
                <Footer />
            </Box>
        </Box>
    );
};

export default AppShell;
