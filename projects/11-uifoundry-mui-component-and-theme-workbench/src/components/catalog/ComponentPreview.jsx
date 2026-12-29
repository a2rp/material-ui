// ComponentPreview.jsx: Renders a small working example for the selected entry.
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    AppBar,
    Autocomplete,
    Avatar,
    Backdrop,
    Badge,
    BottomNavigation,
    BottomNavigationAction,
    Box,
    Breadcrumbs,
    Button,
    ButtonGroup,
    Card,
    CardContent,
    Checkbox,
    Chip,
    ClickAwayListener,
    CircularProgress,
    Container,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Drawer,
    Fab,
    Fade,
    FormControl,
    FormControlLabel,
    FormLabel,
    Grid,
    ImageList,
    ImageListItem,
    ImageListItemBar,
    IconButton,
    LinearProgress,
    Link,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Menu,
    MenuItem,
    Modal,
    Paper,
    Pagination,
    Popover,
    Popper,
    Portal,
    Radio,
    RadioGroup,
    Rating,
    Select,
    Skeleton,
    Slider,
    Snackbar,
    SpeedDial,
    SpeedDialAction,
    Stack,
    Step,
    StepLabel,
    Stepper,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tabs,
    Tab,
    TextareaAutosize,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
    FiActivity,
    FiChevronDown,
    FiGrid,
    FiMoreHorizontal,
    FiPlus,
    FiSave,
    FiSettings,
    FiStar,
} from "react-icons/fi";
import PaletteOutlined from "@mui/icons-material/PaletteOutlined";

const availableWorkstreams = [
    "Campaign review",
    "Asset handoff",
    "Product launch",
];

const galleryItems = [
    { label: "Primary", color: "#2d6c5b" },
    { label: "Clay", color: "#a85c3c" },
    { label: "Mist", color: "#d8e3e0" },
];

const ComponentPreview = ({ item }) => {
    const [value, setValue] = useState("Campaign review");
    const [checked, setChecked] = useState(true);
    const [rating, setRating] = useState(4);
    const [sliderValue, setSliderValue] = useState(55);
    const [selectedTab, setSelectedTab] = useState("examples");
    const [selectedBottomTab, setSelectedBottomTab] = useState("overview");
    const [selectedToggle, setSelectedToggle] = useState("grid");
    const [page, setPage] = useState(1);
    const [step, setStep] = useState(1);
    const [open, setOpen] = useState(false);
    const [notice, setNotice] = useState("");
    const [loading, setLoading] = useState(true);
    const [anchorEl, setAnchorEl] = useState(null);
    const [moved, setMoved] = useState(false);
    const [note, setNote] = useState("Clear type and a calm color palette.");
    const theme = useTheme();
    const isWide = useMediaQuery(theme.breakpoints.up("md"));

    const showNotice = (message) => setNotice(message);
    const openAt = (event) => setAnchorEl(event.currentTarget);
    const closeAt = () => setAnchorEl(null);
    const previewStatus = item.projectUrl
        ? "Project reference"
        : item.kind === "guidance"
          ? "Documentation note"
          : item.id === "transfer-list"
            ? "Interactive recipe"
            : item.kind === "recipe"
              ? "Recipe reference"
              : "Interactive";

    const renderDemo = () => {
        switch (item.demo) {
            case "autocomplete":
                return (
                    <Autocomplete
                        options={availableWorkstreams}
                        value={value}
                        onChange={(_, nextValue) => setValue(nextValue ?? "")}
                        renderInput={(params) => (
                            <TextField {...params} label="Choose a workstream" />
                        )}
                    />
                );
            case "button":
                return (
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                        <Button
                            variant="contained"
                            startIcon={<FiSave />}
                            onClick={() => showNotice("Example saved")}
                        >
                            Save example
                        </Button>
                        <Button variant="outlined" disabled>
                            Disabled state
                        </Button>
                    </Stack>
                );
            case "button-group":
                return (
                    <ButtonGroup aria-label="Choose a work view">
                        {["grid", "list", "board"].map((view) => (
                            <Button
                                key={view}
                                variant={selectedToggle === view ? "contained" : "outlined"}
                                onClick={() => setSelectedToggle(view)}
                            >
                                {view}
                            </Button>
                        ))}
                    </ButtonGroup>
                );
            case "checkbox":
                return (
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={checked}
                                onChange={(event) => setChecked(event.target.checked)}
                            />
                        }
                        label={checked ? "Include archived examples" : "Hide archived examples"}
                    />
                );
            case "floating-action-button":
                return (
                    <div className="demo-fab-row">
                        <Fab
                            color="primary"
                            size="medium"
                            aria-label="Add an example"
                            onClick={() => showNotice("Example added")}
                        >
                            <FiPlus />
                        </Fab>
                        <span>Click to add an example</span>
                    </div>
                );
            case "radio-group":
                return (
                    <FormControl>
                        <FormLabel id="density-choice-label">Preview density</FormLabel>
                        <RadioGroup
                            row
                            aria-labelledby="density-choice-label"
                            value={selectedToggle}
                            onChange={(event) => setSelectedToggle(event.target.value)}
                        >
                            <FormControlLabel
                                value="comfortable"
                                control={<Radio />}
                                label="Comfortable"
                            />
                            <FormControlLabel
                                value="compact"
                                control={<Radio />}
                                label="Compact"
                            />
                        </RadioGroup>
                    </FormControl>
                );
            case "rating":
                return (
                    <Stack spacing={1}>
                        <Rating
                            value={rating}
                            precision={0.5}
                            onChange={(_, nextValue) => setRating(nextValue ?? 0)}
                        />
                        <Typography variant="body2" color="text.secondary">
                            Current review score: {rating} out of 5
                        </Typography>
                    </Stack>
                );
            case "select":
                return (
                    <FormControl fullWidth>
                        <FormLabel id="select-view-label">Default view</FormLabel>
                        <Select
                            labelId="select-view-label"
                            value={selectedToggle}
                            onChange={(event) => setSelectedToggle(event.target.value)}
                            MenuProps={{ disableScrollLock: true }}
                        >
                            <MenuItem value="grid">Grid</MenuItem>
                            <MenuItem value="list">List</MenuItem>
                            <MenuItem value="board">Board</MenuItem>
                        </Select>
                    </FormControl>
                );
            case "slider":
                return (
                    <div className="demo-control-width">
                        <Typography id="spacing-slider-label" variant="body2">
                            Density: {sliderValue}%
                        </Typography>
                        <Slider
                            value={sliderValue}
                            onChange={(_, nextValue) => setSliderValue(nextValue)}
                            aria-labelledby="spacing-slider-label"
                            min={0}
                            max={100}
                            step={5}
                        />
                    </div>
                );
            case "switch":
                return (
                    <FormControlLabel
                        control={
                            <Switch
                                checked={checked}
                                onChange={(event) => setChecked(event.target.checked)}
                            />
                        }
                        label={checked ? "Show component notes" : "Hide component notes"}
                    />
                );
            case "text-field":
                return (
                    <TextField
                        label="Component name"
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        helperText={value ? "This value updates as you type." : "A name is required."}
                        error={!value}
                        required
                        fullWidth
                    />
                );
            case "transfer-list":
                return (
                    <div className="transfer-demo">
                        <List aria-label="Available components" className="transfer-list">
                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => setMoved(false)}
                                    selected={!moved}
                                >
                                    <ListItemText primary="Button" secondary="Available" />
                                </ListItemButton>
                            </ListItem>
                            <ListItem disablePadding>
                                <ListItemButton
                                    onClick={() => setMoved(true)}
                                    selected={moved}
                                >
                                    <ListItemText
                                        primary="Dialog"
                                        secondary={moved ? "Selected" : "Available"}
                                    />
                                </ListItemButton>
                            </ListItem>
                        </List>
                        <Button
                            variant="outlined"
                            onClick={() => setMoved((current) => !current)}
                            aria-label="Move selected component between lists"
                        >
                            Move
                        </Button>
                        <List aria-label="Included components" className="transfer-list">
                            <ListItem>
                                <ListItemText
                                    primary={moved ? "Dialog" : "Button"}
                                    secondary="Included"
                                />
                            </ListItem>
                        </List>
                    </div>
                );
            case "toggle-button":
                return (
                    <ToggleButtonGroup
                        value={selectedToggle}
                        exclusive
                        onChange={(_, nextValue) => nextValue && setSelectedToggle(nextValue)}
                        aria-label="Choose a layout"
                    >
                        <ToggleButton value="grid" aria-label="Grid layout">
                            <FiGrid />
                        </ToggleButton>
                        <ToggleButton value="list" aria-label="List layout">
                            <FiMoreHorizontal />
                        </ToggleButton>
                    </ToggleButtonGroup>
                );
            case "avatar":
                return (
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar sx={{ bgcolor: "primary.main" }}>MC</Avatar>
                        <div>
                            <Typography fontWeight={600}>Maya Chen</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Design systems
                            </Typography>
                        </div>
                    </Stack>
                );
            case "badge":
                return (
                    <Badge badgeContent={4} color="primary">
                        <IconButton aria-label="Four pending reviews">
                            <FiActivity />
                        </IconButton>
                    </Badge>
                );
            case "chip":
                return (
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                        <Chip label="Ready" color="success" />
                        {checked ? (
                            <Chip
                                label="Needs review"
                                color="warning"
                                onDelete={() => setChecked(false)}
                            />
                        ) : (
                            <Typography variant="body2">Review label cleared.</Typography>
                        )}
                    </Stack>
                );
            case "divider":
                return (
                    <Stack spacing={1}>
                        <Typography>Campaign overview</Typography>
                        <Divider />
                        <Typography variant="body2" color="text.secondary">
                            Updated just now
                        </Typography>
                    </Stack>
                );
            case "icons":
            case "material-icons":
                return (
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <PaletteOutlined color="primary" />
                        <FiStar aria-hidden="true" />
                        <Typography variant="body2">
                            MUI icons and React Icons can share the same control row.
                        </Typography>
                    </Stack>
                );
            case "list":
                return (
                    <List dense>
                        {["Buttons", "Inputs", "Overlays"].map((label) => (
                            <ListItemButton
                                key={label}
                                onClick={() => setValue(label)}
                                selected={value === label}
                            >
                                <ListItemText primary={label} secondary="Open this group" />
                            </ListItemButton>
                        ))}
                    </List>
                );
            case "table":
                return (
                    <Table size="small" aria-label="Component review table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Component</TableCell>
                                <TableCell>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>Switch</TableCell>
                                <TableCell>Ready</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Slider</TableCell>
                                <TableCell>Review</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                );
            case "tooltip":
                return (
                    <Tooltip title="Open component details" describeChild>
                        <Button variant="outlined" aria-label="Open component details">
                            Hover or focus for help
                        </Button>
                    </Tooltip>
                );
            case "typography":
                return (
                    <Stack spacing={0.5}>
                        <Typography variant="h2">Page title</Typography>
                        <Typography variant="body1">
                            Readable body copy uses the 16px baseline.
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Short supporting metadata
                        </Typography>
                    </Stack>
                );
            case "alert":
                return <Alert severity="success">The example is ready for review.</Alert>;
            case "backdrop":
                return (
                    <>
                        <Button variant="outlined" onClick={() => setOpen(true)}>
                            Show temporary backdrop
                        </Button>
                        <Backdrop
                            open={open}
                            onClick={() => setOpen(false)}
                            sx={{
                                color: "#fff",
                                zIndex: (currentTheme) => currentTheme.zIndex.drawer + 1,
                            }}
                        >
                            <Typography>Click anywhere to close</Typography>
                        </Backdrop>
                    </>
                );
            case "dialog":
                return (
                    <>
                        <Button variant="outlined" onClick={() => setOpen(true)}>
                            Open review dialog
                        </Button>
                        <Dialog
                            open={open}
                            onClose={() => setOpen(false)}
                            disableScrollLock
                            aria-labelledby="preview-dialog-title"
                        >
                            <DialogTitle id="preview-dialog-title">
                                Review this pattern
                            </DialogTitle>
                            <DialogContent>
                                <Typography color="text.secondary">
                                    A dialog keeps a short decision in context.
                                </Typography>
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={() => setOpen(false)}>Close</Button>
                                <Button variant="contained" onClick={() => setOpen(false)}>
                                    Confirm
                                </Button>
                            </DialogActions>
                        </Dialog>
                    </>
                );
            case "progress":
                return (
                    <Stack spacing={1.5}>
                        <LinearProgress
                            variant="determinate"
                            value={sliderValue}
                            aria-label="Pattern review progress"
                        />
                        <CircularProgress size={24} aria-label="Loading" />
                        <Slider
                            value={sliderValue}
                            onChange={(_, nextValue) => setSliderValue(nextValue)}
                            aria-label="Progress value"
                        />
                    </Stack>
                );
            case "skeleton":
                return (
                    <Stack spacing={1}>
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={loading}
                                    onChange={(event) => setLoading(event.target.checked)}
                                />
                            }
                            label="Loading"
                        />
                        {loading ? (
                            <Skeleton variant="rounded" width="100%" height={56} />
                        ) : (
                            <Alert severity="success">Content loaded</Alert>
                        )}
                    </Stack>
                );
            case "snackbar":
                return (
                    <Button
                        variant="outlined"
                        onClick={() => showNotice("Theme settings saved for this session")}
                    >
                        Show saved notice
                    </Button>
                );
            case "accordion":
                return (
                    <Accordion>
                        <AccordionSummary expandIcon={<FiChevronDown />}>
                            Why use an accordion?
                        </AccordionSummary>
                        <AccordionDetails>
                            It keeps secondary explanation nearby without making the whole page longer.
                        </AccordionDetails>
                    </Accordion>
                );
            case "app-bar":
                return (
                    <AppBar position="static" color="default" elevation={0}>
                        <Toolbar>
                            <Typography fontWeight={600}>Campaign workspace</Typography>
                            <Box sx={{ flexGrow: 1 }} />
                            <Chip label="Review open" size="small" color="success" variant="outlined" />
                        </Toolbar>
                    </AppBar>
                );
            case "card":
                return (
                    <Card variant="outlined">
                        <CardContent>
                            <Typography variant="h3">Component review</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                A card keeps the title, status, and action together.
                            </Typography>
                            <Button
                                sx={{ mt: 2 }}
                                onClick={() => showNotice("Review opened")}
                            >
                                Open example
                            </Button>
                        </CardContent>
                    </Card>
                );
            case "paper":
                return (
                    <Paper variant="outlined" sx={{ p: 2, bgcolor: "background.default" }}>
                        <Typography fontWeight={600}>Outlined surface</Typography>
                        <Typography variant="body2" color="text.secondary">
                            Use Paper when a simple surface is enough.
                        </Typography>
                    </Paper>
                );
            case "bottom-navigation":
                return (
                    <BottomNavigation
                        value={selectedBottomTab}
                        onChange={(_, nextValue) => setSelectedBottomTab(nextValue)}
                        showLabels
                    >
                        <BottomNavigationAction
                            label="Overview"
                            value="overview"
                            icon={<FiGrid />}
                        />
                        <BottomNavigationAction
                            label="Catalog"
                            value="catalog"
                            icon={<FiMoreHorizontal />}
                        />
                    </BottomNavigation>
                );
            case "breadcrumbs":
                return (
                    <Breadcrumbs>
                        <NavLink to="/" data-title="Go to overview">Workbench</NavLink>
                        <NavLink to="/catalog" data-title="Open component catalog">Catalog</NavLink>
                        <Typography color="text.primary">Switch</Typography>
                    </Breadcrumbs>
                );
            case "drawer":
                return (
                    <Drawer
                        variant="permanent"
                        open
                        sx={{
                            "& .MuiDrawer-paper": {
                                position: "relative",
                                width: 200,
                                boxSizing: "border-box",
                                border: 1,
                                borderColor: "divider",
                                borderRadius: 1,
                            },
                        }}
                    >
                        <List>
                            <ListItemButton
                                selected={selectedTab === "catalog"}
                                onClick={() => setSelectedTab("catalog")}
                            >
                                <ListItemText primary="Component catalog" />
                            </ListItemButton>
                            <ListItemButton
                                selected={selectedTab === "theme"}
                                onClick={() => setSelectedTab("theme")}
                            >
                                <ListItemText primary="Theme workbench" />
                            </ListItemButton>
                        </List>
                    </Drawer>
                );
            case "link":
                return (
                    <Stack direction="row" spacing={2} flexWrap="wrap">
                        <Link
                            href="https://mui.com/material-ui/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Open Material UI docs
                        </Link>
                        <Link
                            href="https://mui.com/system/"
                            target="_blank"
                            rel="noreferrer"
                            underline="hover"
                        >
                            Open System docs
                        </Link>
                    </Stack>
                );
            case "menu":
                return (
                    <>
                        <Button variant="outlined" onClick={openAt}>
                            Open actions
                        </Button>
                        <Menu
                            anchorEl={anchorEl}
                            open={Boolean(anchorEl)}
                            onClose={closeAt}
                            disableScrollLock
                        >
                            <MenuItem onClick={closeAt}>Rename</MenuItem>
                            <MenuItem onClick={closeAt}>Duplicate</MenuItem>
                        </Menu>
                    </>
                );
            case "pagination":
                return (
                    <Stack spacing={1}>
                        <Pagination
                            count={5}
                            page={page}
                            onChange={(_, nextPage) => setPage(nextPage)}
                            aria-label="Example pages"
                        />
                        <Typography variant="body2" color="text.secondary">
                            Page {page} of 5
                        </Typography>
                    </Stack>
                );
            case "speed-dial":
                return (
                    <SpeedDial
                        ariaLabel="Quick component actions"
                        icon={<FiMoreHorizontal />}
                        direction="right"
                    >
                        <SpeedDialAction
                            icon={<FiPlus />}
                            tooltipTitle="Add example"
                            onClick={() => showNotice("Example added")}
                        />
                        <SpeedDialAction
                            icon={<FiSettings />}
                            tooltipTitle="Show setting note"
                            onClick={() => showNotice("This action would open theme settings")}
                        />
                    </SpeedDial>
                );
            case "stepper":
                return (
                    <Stack spacing={2}>
                        <Stepper activeStep={step}>
                            <Step><StepLabel>Choose</StepLabel></Step>
                            <Step><StepLabel>Review</StepLabel></Step>
                            <Step><StepLabel>Finish</StepLabel></Step>
                        </Stepper>
                        <Button
                            variant="outlined"
                            onClick={() => setStep((current) => (current + 1) % 3)}
                        >
                            Next step
                        </Button>
                    </Stack>
                );
            case "tabs":
                return (
                    <>
                        <Tabs
                            value={selectedTab}
                            onChange={(_, nextTab) => setSelectedTab(nextTab)}
                            aria-label="Component example tabs"
                        >
                            <Tab value="examples" label="Examples" />
                            <Tab value="props" label="Key props" />
                        </Tabs>
                        <Typography sx={{ pt: 1 }} variant="body2">
                            Selected panel: {selectedTab}
                        </Typography>
                    </>
                );
            case "box":
                return (
                    <Box
                        sx={{
                            p: 2,
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            borderRadius: 2,
                        }}
                    >
                        A Box with theme-aware tokens
                    </Box>
                );
            case "container":
                return (
                    <Container maxWidth="sm" disableGutters>
                        <Paper variant="outlined" sx={{ p: 2 }}>
                            <Typography>Container keeps this sample readable.</Typography>
                        </Paper>
                    </Container>
                );
            case "grid":
                return (
                    <Grid container spacing={1}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper sx={{ p: 1.5 }}>Small screens: full width</Paper>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Paper sx={{ p: 1.5 }}>Wide screens: half width</Paper>
                        </Grid>
                    </Grid>
                );
            case "stack":
                return (
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                        <Button>Cancel</Button>
                        <Button variant="contained">Save pattern</Button>
                    </Stack>
                );
            case "image-list":
                return (
                    <ImageList cols={3} rowHeight={72} gap={8}>
                        {galleryItems.map((entry) => (
                            <ImageListItem key={entry.label}>
                                <Box sx={{ height: "100%", bgcolor: entry.color }} />
                                <ImageListItemBar title={entry.label} />
                            </ImageListItem>
                        ))}
                    </ImageList>
                );
            case "click-away-listener":
                return (
                    <ClickAwayListener onClickAway={() => setOpen(false)}>
                        <Box className="click-away-demo">
                            <Button variant="outlined" onClick={() => setOpen(true)}>
                                Open helper
                            </Button>
                            {open ? (
                                <Paper className="click-away-panel" elevation={3}>
                                    Click outside this panel to close it.
                                </Paper>
                            ) : null}
                        </Box>
                    </ClickAwayListener>
                );
            case "css-baseline":
                return (
                    <Alert severity="info">
                        CssBaseline is active around this whole app. It normalizes browser
                        defaults and applies the theme's base colors and typography.
                    </Alert>
                );
            case "ssr-guidance":
                return (
                    <Alert severity="info">
                        This app is rendered by Vite in the browser. NoSsr and
                        InitColorSchemeScript solve server-rendering or first-paint cases,
                        so this app explains them without adding them to the runtime.
                    </Alert>
                );
            case "modal":
                return (
                    <>
                        <Button variant="outlined" onClick={() => setOpen(true)}>
                            Open modal
                        </Button>
                        <Modal
                            open={open}
                            onClose={() => setOpen(false)}
                            disableScrollLock
                        >
                            <Paper
                                className="modal-preview"
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="modal-preview-title"
                            >
                                <Typography id="modal-preview-title" variant="h3">
                                    Quick note
                                </Typography>
                                <Typography variant="body2" sx={{ mt: 1 }}>
                                    The page stays in place while this modal is open.
                                </Typography>
                                <Button sx={{ mt: 2 }} onClick={() => setOpen(false)}>
                                    Close
                                </Button>
                            </Paper>
                        </Modal>
                    </>
                );
            case "popover":
                return (
                    <>
                        <Button variant="outlined" onClick={openAt}>
                            Open color choices
                        </Button>
                        <Popover
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            onClose={closeAt}
                            disableScrollLock
                            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                        >
                            <Stack spacing={1} sx={{ p: 2 }}>
                                <Typography fontWeight={600}>Color choices</Typography>
                                <Chip label="Forest" onClick={closeAt} />
                            </Stack>
                        </Popover>
                    </>
                );
            case "popper":
                return (
                    <>
                        <Button
                            variant="outlined"
                            onClick={(event) => {
                                if (anchorEl) {
                                    closeAt();
                                } else {
                                    setAnchorEl(event.currentTarget);
                                }
                            }}
                        >
                            Toggle helper
                        </Button>
                        <Popper
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            placement="bottom-start"
                        >
                            <Paper sx={{ p: 1.5 }}>
                                This is positioned without modal behavior.
                            </Paper>
                        </Popper>
                    </>
                );
            case "portal":
                return (
                    <>
                        <Button
                            variant="outlined"
                            onClick={() => setOpen((current) => !current)}
                        >
                            Toggle portal message
                        </Button>
                        {open ? (
                            <Portal>
                                <div className="portal-note">
                                    This note is rendered under document.body.
                                </div>
                            </Portal>
                        ) : null}
                    </>
                );
            case "textarea-autosize":
                return (
                    <TextareaAutosize
                        minRows={2}
                        maxRows={5}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        aria-label="Review note"
                        className="demo-textarea"
                    />
                );
            case "transitions":
                return (
                    <Stack spacing={1.5}>
                        <Button
                            variant="outlined"
                            onClick={() => setOpen((current) => !current)}
                        >
                            {open ? "Hide" : "Show"} content
                        </Button>
                        <Fade in={open} unmountOnExit>
                            <Paper sx={{ p: 2 }}>
                                Fade keeps the change small and readable.
                            </Paper>
                        </Fade>
                    </Stack>
                );
            case "use-media-query":
                return (
                    <Alert severity="info">
                        Current viewport is {isWide ? "at least the md breakpoint" : "below the md breakpoint"}.
                        The same breakpoint can also drive responsive sx styles.
                    </Alert>
                );
            case "base-ui-recipe":
                return (
                    <Alert severity="info">
                        This recipe belongs in the companion Base UI project. It is not
                        imported from @mui/material here.
                    </Alert>
                );
            default:
                return (
                    <Alert severity="info">
                        This item links to a working Community or Lab example in the
                        project collection.
                    </Alert>
                );
        }
    };

    return (
        <div className="component-preview">
            <div className="preview-heading">
                <div>
                    <span className="eyebrow">
                        {item.projectUrl
                            ? "Existing project example"
                            : item.kind === "guidance"
                              ? "Usage guidance"
                              : "Working example"}
                    </span>
                    <Typography component="h3" variant="h3">
                        {item.name} in practice
                    </Typography>
                </div>
                <span className="preview-status">
                    <span className="status-dot" />
                    {previewStatus}
                </span>
            </div>
            <div className="preview-stage">{renderDemo()}</div>
            <Snackbar
                open={Boolean(notice)}
                autoHideDuration={2600}
                onClose={() => setNotice("")}
                message={notice}
            />
        </div>
    );
};

export default ComponentPreview;
