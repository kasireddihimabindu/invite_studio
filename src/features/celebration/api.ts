import { type CelebrationFormData } from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface SavedCelebration extends CelebrationFormData {
  id: string;
}

export async function fetchCelebrations(): Promise<SavedCelebration[]> {
  const response = await fetch(`${API_BASE_URL}/api/celebrations`);
  if (!response.ok) {
    throw new Error(`Failed to fetch celebrations (${response.status})`);
  }
  return response.json();
}

export async function createCelebration(
  payload: CelebrationFormData
): Promise<SavedCelebration> {
  const response = await fetch(`${API_BASE_URL}/api/celebrations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Failed to save celebration (${response.status})`);
  }
  return response.json();
}