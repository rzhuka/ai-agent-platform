export type UserRole = 'admin' | 'viewer';

export interface User {
  readonly id: string;
  readonly name: string;
  readonly role: UserRole;
}