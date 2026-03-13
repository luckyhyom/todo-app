export type Priority = 'high' | 'medium' | 'low'

export interface Todo {
  id: number
  text: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  tags: string[]
}

export type FilterType = 'all' | 'active' | 'completed'
