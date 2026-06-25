import { client } from '../api/client'

interface RegisterInput { email: string; firstName: string; lastName: string; password: string }

export const authService = {
  register: (input: RegisterInput) => client<{ id: number }>('/users/register', { method: 'POST', body: input }),
  login: (email: string, password: string) => client<{ token: string }>('/auth/login', { method: 'POST', body: { email, password } }),
}
