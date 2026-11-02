import { useState } from 'react'
import AdminNavigationSidebarSection from './AdminNavigationSidebarSection'

export function AdminSidebarSection({ counts = {}, onNavigate, onLogout }) {
  const [activeView, setActiveView] = useState('dashboard')
  const [isOpen, setIsOpen] = useState(true)

  const handleNavigate = (view) => {
    setActiveView(view)
    onNavigate?.(view)
    setIsOpen(true)
  }

  return (
    <AdminNavigationSidebarSection
      activeView={activeView}
      onNavigate={handleNavigate}
      counts={counts}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      onLogout={onLogout}
    />
  )
}

export default AdminSidebarSection
