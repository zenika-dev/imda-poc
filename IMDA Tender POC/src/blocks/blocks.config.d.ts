export interface BlockFieldMeta {
  interface?: string
  special?: string[]
  options?: Record<string, unknown>
  hidden?: boolean
  note?: string
}

export interface BlockField {
  field: string
  type: string
  schema?: Record<string, unknown>
  meta?: BlockFieldMeta
}

export interface BlockSchema {
  collection: string
  name: string
  icon: string
  fields: BlockField[]
}

export const blockSchemas: BlockSchema[]
export const blockCollections: string[]
