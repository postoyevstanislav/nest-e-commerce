import { Injectable } from '@nestjs/common';

type User = { id: string; email: string };

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    { id: '1', email: 'demo@local.dev' },
  ];

  findAll() {
    return this.users;
  }
}