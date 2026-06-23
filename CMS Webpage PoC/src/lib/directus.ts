import { createDirectus, rest } from '@directus/sdk'
import type { Schema } from './types'

export const DIRECTUS_URL = 'http://localhost:8055'

export const directus = createDirectus<Schema>(DIRECTUS_URL).with(rest())
