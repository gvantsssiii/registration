import { z } from 'zod'

export const userSchema = z.object({
    firstName: z.string().regex(/^[a-zA-Zა-ჰ\s]+$/, 'First Name cannot be empty').min(6, 'Min 6 letters'),
    lastName: z.string().regex(/^[a-zA-Zა-ჰ\s]+$/, 'Last Name cannot be empty').min(6, 'Min 6 letters'),
    email: z.string().email('Looks like this is not an email'),
    password: z.string().regex(/^[a-z0-9_]{6,20}$/, 'Password cannot be empty').min(6).max(20),
})
