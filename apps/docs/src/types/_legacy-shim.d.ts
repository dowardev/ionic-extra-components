declare module 'ionic-extra-components' {
  import { DefineComponent } from 'vue'

  interface InputConfig {
    fill?: 'solid' | 'outline'
    label?: string
    placeholder?: string
    mode?: 'ios' | 'md'
  }

  interface ButtonConfig {
    text?: string
    icon?: {
      path: string
      position: 'start' | 'end'
      type: 'icon' | 'image'
    }
    fill?: 'clear' | 'outline' | 'solid' | 'default'
    color?:
      | 'danger'
      | 'primary'
      | 'secondary'
      | 'tertiary'
      | 'success'
      | 'warning'
      | 'light'
      | 'medium'
      | 'dark'
  }

  type TodoElement = { checked: boolean; value: string }

  export const ListComponent: DefineComponent<{
    mode?: 'list' | 'todo'
    input?: InputConfig
    button: ButtonConfig
    elements?: (string | TodoElement)[]
  }>

  export const LoadButton: DefineComponent<{
    status?: boolean
    color?: 'danger' | 'dark' | 'light' | 'medium' | 'primary' | 'secondary' | 'success' | 'tertiary' | 'warning' | string
    mode?: 'md' | 'ios'
    disabled?: boolean
    fill?: 'clear' | 'outline' | 'solid' | 'default'
    shadow?: boolean
  }>

  export const CardAlert: DefineComponent<{
    border?: boolean
    background?: boolean
    color?: string
    content?: string
    icon?: string
    mode?: 'ios' | 'md'
    title?: string
    subtitle?: string
  }>

  export const CardOptionsExpand: DefineComponent<{
    expanded?: boolean
    border?: {
      active: boolean
      type: 'solid' | 'animated'
      color: string
    }
  }>

  export const CardCode: DefineComponent<{
    border?: boolean
    code?: string
    color?: string
    language?: string
    lineNumbers?: boolean
    showCopyButton?: boolean
    prettierFormat?: boolean
    shadow?: boolean
  }>
}