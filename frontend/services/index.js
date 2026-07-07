/**
 * Service layer index — add domain services in feature phases.
 *
 * Example structure:
 * - services/appointments/
 * - services/hospitals/
 * - services/auth/
 */

export { apiClient, ApiError } from './api-client';
export * from './doctorService';
export * from './patientService';
export * from './studentService';
export * from './practiceService';
export * from './entityCrudService';
