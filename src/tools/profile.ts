import { z } from 'zod';
import {
  saveProfile,
  loadProfile,
  clearProfile,
  PatientProfileSchema,
  type PatientProfile
} from '../profile/manager.js';

export const SetPatientProfileSchema = PatientProfileSchema;

export type SetPatientProfileArgs = z.infer<typeof SetPatientProfileSchema>;

export async function setPatientProfile(args: SetPatientProfileArgs): Promise<string> {
  const savedPath = await saveProfile(args);
  return `Patient profile saved to ${savedPath}`;
}

export async function getPatientProfile(): Promise<PatientProfile | null> {
  return await loadProfile();
}

export async function deletePatientProfile(): Promise<string> {
  const removed = await clearProfile();
  return removed.length > 0
    ? `Patient profile cleared. Removed: ${removed.join(', ')}`
    : 'No patient profile to clear';
}
