import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/utils/supabase/client'

export interface Workspace {
  id: string
  nombre: string
  active: boolean
  avatar_url: string | null
}

export function useWorkspace(workspaceId?: string | null) {
  const [workspace, setWorkspace] = useState<Workspace | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const getWorkspaceData = useCallback(async () => {
    console.log("useWorkspace - ID recibido:", workspaceId)
    
    if (!workspaceId) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId)
        .single()

      console.log("useWorkspace - Data:", data)
      if (error) console.error("useWorkspace - Error:", error)
      
      setWorkspace(data as Workspace)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [workspaceId, supabase])

  useEffect(() => {
    getWorkspaceData()
  }, [getWorkspaceData])

  return {
    workspace,
    loading,
    nombre: workspace?.nombre,
    active: workspace?.active,
    avatar_url: workspace?.avatar_url
  }
}