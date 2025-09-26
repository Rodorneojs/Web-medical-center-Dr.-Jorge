import admin from 'firebase-admin';
import { logger } from 'firebase-functions';
import { onDocumentCreated, onDocumentUpdated } from 'firebase-functions/v2/firestore';
import { onCall } from 'firebase-functions/v2/https';

admin.initializeApp();

// Se dispara cuando se crea una cita (placeholder que solo loguea)
export const onAppointmentCreated = onDocumentCreated('appointments/{appointmentId}', async (event) => {
  logger.info('appointment created', event.params.appointmentId);
});

// Se dispara cuando se actualiza una cita (placeholder que solo loguea)
export const onAppointmentUpdated = onDocumentUpdated('appointments/{appointmentId}', async (event) => {
  logger.info('appointment updated', event.params.appointmentId);
});

// Ejemplo de callable que siempre responde OK (para probar)
export const checkAvailability = onCall(async () => {
  return { available: true };
});
