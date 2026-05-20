const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface UserProfile {
  authId: number;
  email: string;
  roles: string[];
  xp: number;
}

export interface UserProfileResponse {
  data: UserProfile;
}

export async function getUserProfile(accessToken: string): Promise<UserProfileResponse> {
  const response = await fetch(`${API_URL}/users/me`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    credentials: 'include',
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('unauthenticated');
    }
    const errorData = await response.json().catch(() => ({}));
    throw errorData;
  }

  return response.json();
}
