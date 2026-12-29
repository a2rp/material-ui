/* DispatchPage.jsx - Coordinates technician visits in MUI X Scheduler and opens the job form. */
import { useMemo, useState } from "react";
import { Alert, Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { EventCalendar } from "@mui/x-scheduler/event-calendar";
import { FiCalendar, FiPlus } from "react-icons/fi";
import PageIntro from "../components/ui/PageIntro.jsx";
import WorkOrderDialog from "../components/app/WorkOrderDialog.jsx";

const technicianId = (name) => `tech-${name.toLowerCase().split(" ")[0]}`;
const dateValue = (value) => new Date(value?.epochMilliseconds ?? value?.toString?.() ?? value);
// EventCalendar does not expose its internal view Menu props, so scope the no-scroll-lock default to this calendar only.
const schedulerMenuTheme = createTheme({
    components: {
        MuiMenu: {
            defaultProps: { disableScrollLock: true },
        },
    },
});

const DispatchPage = ({ workOrders, technicians, saveWorkOrder, updateWorkOrder }) => {
    // The selected job and new-job draft determine whether the shared form is open.
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [draft, setDraft] = useState(null);
    const [notice, setNotice] = useState("");
    // Scheduler events use the same IDs and dates as work orders, with each technician as a resource.
    const events = useMemo(() => workOrders.map((job) => ({ id: job.id, title: job.title, description: `${job.site} · ${job.asset}`, start: job.start, end: job.end, resource: technicianId(job.technician) })), [workOrders]);
    const resources = useMemo(() => technicians.map((name) => ({ id: technicianId(name), title: name, eventColor: "indigo" })), [technicians]);

    const startEditing = (occurrence, eventDetails) => {
        // Scheduler's built-in dialog would lock page scrolling, so the app opens its own dialog instead.
        eventDetails.cancel();
        const existing = workOrders.find((job) => job.id === occurrence.id);
        if (existing) {
            setSelectedOrder(existing);
            return;
        }
        const resource = Array.isArray(occurrence.resource) ? occurrence.resource[0] : occurrence.resource;
        const person = technicians.find((name) => technicianId(name) === resource) ?? technicians[0];
        const start = dateValue(occurrence.start);
        setDraft({ title: "", site: "Riverside Plant", asset: "", technician: person, priority: "Normal", status: "Scheduled", start: Number.isNaN(start.getTime()) ? new Date().toISOString() : start.toISOString(), description: "" });
    };

    const save = (job) => {
        const isEdit = workOrders.some((item) => item.id === job.id);
        saveWorkOrder(job);
        setSelectedOrder(null);
        setDraft(null);
        setNotice(isEdit ? "Work order updated." : "Work order scheduled for the selected technician.");
    };

    return <Box>
        <PageIntro eyebrow="TECHNICIAN COORDINATION" title="Dispatch board" description="Plan service visits by technician, then move or resize a booking as the day changes." icon={FiCalendar} action={<Button variant="contained" startIcon={<FiPlus />} onClick={() => setDraft({ title: "", site: "Riverside Plant", asset: "", technician: technicians[0] ?? "", priority: "Normal", status: "Scheduled", start: new Date(Date.now() + 60 * 60 * 1000).toISOString(), description: "" })}>Schedule a visit</Button>} />
        {notice && <Alert severity="success" onClose={() => setNotice("")} sx={{ mb: 2 }}>{notice}</Alert>}
        {/* EventCalendar provides date navigation, calendar views, resource lanes, and drag handles. */}
        <Card className="section-card scheduler-card"><CardContent>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }} className="scheduler-help">
                <Box><Typography variant="h6">Technician schedule</Typography><Typography className="muted-copy">Drag a booking to move it. Resize its edge to adjust the visit length. Select a visit to edit its details.</Typography></Box>
                <span className="scheduler-count">{workOrders.filter((job) => job.status !== "Completed").length} active jobs</span>
            </Stack>
            <Box className="scheduler-viewport">
                <ThemeProvider theme={schedulerMenuTheme}>
                    {/* Keep the scheduler's built-in view menu from setting body overflow to hidden. */}
                    <EventCalendar
                        events={events}
                        resources={resources}
                        defaultView="week"
                        views={["day", "week", "month", "agenda"]}
                        viewConfig={{ day: { startTime: 7, endTime: 19, initialScrollTime: 8 }, week: { startTime: 7, endTime: 19, initialScrollTime: 8 } }}
                        areEventsDraggable
                        areEventsResizable
                        eventCreation={{ interaction: "double-click", duration: 60 }}
                        onEventEditingStart={startEditing}
                        onEventsChange={(nextEvents) => nextEvents.forEach((event) => {
                            const job = workOrders.find((item) => item.id === event.id);
                            if (!job) return;
                            const resource = Array.isArray(event.resource) ? event.resource[0] : event.resource;
                            const person = technicians.find((name) => technicianId(name) === resource);
                            updateWorkOrder(job.id, { start: dateValue(event.start).toISOString(), end: dateValue(event.end).toISOString(), ...(person ? { technician: person } : {}) });
                        })}
                        sx={{ minHeight: 650 }}
                    />
                </ThemeProvider>
            </Box>
        </CardContent></Card>
        {(selectedOrder || draft) && <WorkOrderDialog key={selectedOrder?.id ?? "dispatch-draft"} open order={selectedOrder ?? draft} technicians={technicians} onClose={() => { setSelectedOrder(null); setDraft(null); }} onSave={save} />}
    </Box>;
};

export default DispatchPage;
