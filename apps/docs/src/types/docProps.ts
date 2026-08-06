export interface AnatomyItem {
  attribute: string
  description: string
  name: string
}

export interface PropsTableItem {
  name: string
  description: string
  attribute: string
  type: string
  default: string
}

export interface DocPropsMenuState {
  props: PropsTableItem[]
  anatomy: AnatomyItem[]
}

export type PropRowKind = 'description' | 'attribute' | 'type' | 'default'

export interface PropRow {
  kind: PropRowKind
  labelKey: string
  value: string
}
