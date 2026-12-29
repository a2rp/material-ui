// useClinicState.js - Owns the in-memory bookings and provides readable rows to clinic pages.
import { useMemo, useState } from "react";
import {
    createInitialAppointments,
    patients,
    providers,
    services,
} from "../data/clinicSeed";

function useClinicState() {
    // Use seed bookings once when the app starts. A page reload starts a fresh demo.
    const [appointments, setAppointments] = useState(createInitialAppointments);

    // Turn patient and provider IDs into names so tables can show useful labels.
    const appointmentRows = useMemo(() => appointments.map((appointment) => {
        const patient = patients.find((item) => item.id === appointment.patientId);
        const provider = providers.find((item) => item.id === appointment.providerId);

        return {
            ...appointment,
            patientName: patient?.name ?? "Unknown patient",
            patientEmail: patient?.email ?? "",
            patientAvatarUrl: patient?.avatarUrl ?? "",
            providerName: provider?.name ?? "Unknown provider",
            specialty: provider?.specialty ?? "",
        };
    }), [appointments]);

    // Add a new booking or replace the matching booking when it is edited.
    const saveAppointment = (appointment) => {
        setAppointments((current) => {
            const alreadyExists = current.some((item) => item.id === appointment.id);

            if (alreadyExists) {
                return current.map((item) => item.id === appointment.id ? appointment : item);
            }

            return [...current, { ...appointment, id: `apt-${Date.now()}` }];
        });
    };

    // Keep cancellation and visit progress as appointment status changes.
    const updateAppointmentStatus = (id, status) => {
        setAppointments((current) => current.map((item) => (
            item.id === id ? { ...item, status } : item
        )));
    };

    return {
        appointments,
        appointmentRows,
        patients,
        providers,
        services,
        saveAppointment,
        updateAppointmentStatus,
    };
}

export default useClinicState;
