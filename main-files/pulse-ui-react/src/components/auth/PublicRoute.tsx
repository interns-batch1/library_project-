import { Navigate } from "react-router-dom"
import { ReactNode, useEffect, useState } from "react"
import { useAuth } from "@/context/AuthContext"

export function PublicRoute({ children }: { children: ReactNode }) {
  const auth = useAuth()
  const [externalRedirect, setExternalRedirect] = useState<string | null>(null)

  useEffect(() => {
    if (auth.isAuthenticated) {
      const destination = auth.getDashboardRoute(auth.user!.role)
      if (destination.startsWith("http://") || destination.startsWith("https://")) {
        setExternalRedirect(destination)
      }
    }
  }, [auth])

  if (externalRedirect) {
    window.location.href = externalRedirect
    return null
  }

  if (auth.isAuthenticated) {
    return <Navigate to={auth.getDashboardRoute(auth.user!.role)} replace />
  }

  return <>{children}</>
}
