import { useEffect, useState, useCallback, useMemo } from 'react'
import { createClient } from '@/utils/supabase/client'
import { type User, type AuthChangeEvent } from '@supabase/supabase-js'

export interface UserProfile {
  id: string
  name: string | null
  role: string | null
  active: boolean
  workspace_id: string | null
}

export function useUserSesion() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  
  const supabase = useMemo(() => createClient(), [])

  const getFullUserData = useCallback(async () => {
    try {
      setLoading(true)
      const { data: { user: authUser } } = await supabase.auth.getUser()
      
      if (authUser) {
        setUser(authUser)
        const { data, error } = await supabase
          .from('info_usuario')
          .select('*')
          .eq('id', authUser.id)
          .single()
        
        if (!error) {
          setProfile(data as UserProfile)
        }
      }
    } catch (e) {
      console.error("Error cargando sesión:", e)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    getFullUserData()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event: AuthChangeEvent, session) => {
      if (session) {
        getFullUserData()
      } else {
        setUser(null)
        setProfile(null)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, getFullUserData])

  return {
    user,
    profile,
    loading,
    name: profile?.name,
    workspace_id: profile?.workspace_id
  }
}