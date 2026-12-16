import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '../models/user.model';
import { MOCK_USERS } from '../data/users.data';
import { TrainingCenterService } from './training-center.service';
import { TrainerService } from './trainer.service';

const SESSION_KEY = 'cambridge_session_user_id';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainerService = inject(TrainerService);

  private readonly usersSignal = signal<User[]>([...MOCK_USERS]);
  private readonly currentUserIdSignal = signal<number | null>(this.readSessionUserId());

  readonly currentUser = computed<User | null>(() => {
    const id = this.currentUserIdSignal();
    if (id === null) {
      return null;
    }
    return this.usersSignal().find((user) => user.id === id) ?? null;
  });

  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  private readSessionUserId(): number | null {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }
    const parsed = Number(raw);
    return Number.isNaN(parsed) ? null : parsed;
  }

  login(username: string, password: string): boolean {
    const normalized = username.trim().toLowerCase();
    const matched = this.usersSignal().find(
      (user) => user.username.toLowerCase() === normalized && user.password === password
    );
    if (!matched) {
      return false;
    }
    this.currentUserIdSignal.set(matched.id);
    sessionStorage.setItem(SESSION_KEY, String(matched.id));
    return true;
  }

  logout(): void {
    this.currentUserIdSignal.set(null);
    sessionStorage.removeItem(SESSION_KEY);
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }

  hasRole(role: string): boolean {
    return this.currentUser()?.role === role;
  }

  getDashboardRoute(): string {
    const role = this.currentUser()?.role;
    if (role === 'Admin') {
      return '/admin';
    }
    if (role === 'TrainingCenter') {
      return '/center';
    }
    if (role === 'Trainer') {
      return '/trainer';
    }
    return '/';
  }

  register(payload: {
    username: string;
    password: string;
    role: 'TrainingCenter' | 'Trainer';
    trainingCenterId?: number;
    trainerId?: number;
  }): { success: boolean; message: string } {
    const cleanUsername = payload.username.trim();
    const exists = this.usersSignal().some(
      (user) => user.username.toLowerCase() === cleanUsername.toLowerCase()
    );
    if (exists) {
      return { success: false, message: 'Username is already taken.' };
    }

    if (payload.role === 'TrainingCenter') {
      if (!payload.trainingCenterId || !this.centerService.getCenterById(payload.trainingCenterId)) {
        return { success: false, message: 'Please select a valid training center.' };
      }
    }

    if (payload.role === 'Trainer') {
      if (!payload.trainerId || !this.trainerService.getTrainerById(payload.trainerId)) {
        return { success: false, message: 'Please select a valid trainer.' };
      }
    }

    const current = this.usersSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((u) => u.id)) + 1 : 1;
    const newUser: User = {
      id: nextId,
      username: cleanUsername,
      password: payload.password,
      role: payload.role,
      trainingCenterId: payload.role === 'TrainingCenter' ? payload.trainingCenterId : undefined,
      trainerId: payload.role === 'Trainer' ? payload.trainerId : undefined
    };

    this.usersSignal.update((list) => [...list, newUser]);
    return { success: true, message: 'Account registered successfully. You can now sign in.' };
  }
}
