import { client } from '../api/client'
import type { User } from '../types'

export const userService = {
  currentUser: () => client<User>('/users/current'),
}
