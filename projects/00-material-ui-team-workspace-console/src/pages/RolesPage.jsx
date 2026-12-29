// File: RolesPage.jsx
// Use: Review which workspace areas each role can access.
// Work: Displays a permission matrix and updates role permissions in session state.
import {
    Alert,
    Checkbox,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from "@mui/material";
import { LuShield } from "react-icons/lu";

import PageIntro from "../components/ui/PageIntro";
import BodyText from "../components/ui/BodyText";
import PageSection from "../components/ui/PageSection";

// Each permission key matches a boolean value stored on every role.
const permissions = [
    { key: "members", label: "Manage members", description: "Invite, edit, and remove workspace members." },
    { key: "projects", label: "Manage team work", description: "Create and update shared projects." },
    { key: "billing", label: "View billing", description: "Access plans and payment details." },
    { key: "settings", label: "Edit settings", description: "Change workspace profile and preferences." },
];

const RolesPage = ({ roles, updatePermission }) => {

    return (
        <PageSection>
            {/* These controls are a demo permission matrix, not live server security. */}
            <PageIntro
                icon={LuShield}
                eyebrow="ACCESS CONTROL"
                title="Roles and permissions"
                description="Choose what each role can access. Changes apply for this session and appear in workspace activity."
            />
            <Alert severity="info">
                Permissions in this demo describe workspace access. They do not connect to an authentication service.
            </Alert>
            {/* Each row is a role and each permission column is one access choice. */}
            <Paper variant="outlined" sx={{ overflow: "hidden" }}>
                <TableContainer sx={{ overflowX: "auto" }}>
                    <Table sx={{ minWidth: 880 }} aria-label="Role permissions matrix">
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ minWidth: 260 }}>Role</TableCell>
                                {permissions.map((permission) => (
                                    <TableCell key={permission.key} align="center" sx={{ minWidth: 145 }}>
                                        <Typography variant="body2" fontWeight={700}>{permission.label}</Typography>
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {roles.map((role) => (
                                <TableRow key={role.id} hover>
                                    <TableCell>
                                        <Stack spacing={0.25}>
                                            <Typography fontWeight={700}>{role.name}</Typography>
                                            <BodyText variant="caption">{role.description}</BodyText>
                                        </Stack>
                                    </TableCell>
                                    {permissions.map((permission) => (
                                        <TableCell key={permission.key} align="center">
                                            <Checkbox
                                                checked={Boolean(role.permissions[permission.key])}
                                                onChange={(event) => updatePermission(role.id, permission.key, event.target.checked)}
                                                inputProps={{ "aria-label": `${role.name}: ${permission.label}` }}
                                            />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </PageSection>
    );
};

export default RolesPage;
