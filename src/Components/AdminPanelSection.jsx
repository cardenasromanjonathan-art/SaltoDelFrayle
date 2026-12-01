'use client'

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { endAdminSession } from '../lib/adminAuth'
import AdminNavigationSidebarSection, { adminNavigationItems } from './AdminNavigationSidebarSection'
import AdminTopbarSection from './AdminTopbarSection'
import AdminFooterSection from './AdminFooterSection'
import { AdministrationDashboardSection } from './AdministrationDashboardSection'
import SiteContentsWorkspaceSection from './SiteContentsWorkspaceSection'
import PageEditorWorkspaceSection from './PageEditorWorkspaceSection'
import InboxWorkspaceSection from './InboxWorkspaceSection'
import GroupReservationsWorkspaceSection from './GroupReservationsWorkspaceSection'
import { MenuWorkspaceSection, TablesWorkspaceSection } from './CatalogWorkspaceSection'
import { siteContents } from './AdminSampleData'
import { getReservations, getMessages, getJobApplications } from '../lib/storageService'

export default function AdminPanelSection() {
  const navigateRoute = useNavigate()
  const [activeView, setActiveView] = useState('dashboard')
  const [editingContentId, setEditingContentId] = useState(null)
  const [contents, setContents] = useState(siteContents)
  const [reservations, setReservations] = useState(getReservations)
  const [messages, setMessages] = useState(getMessages)
  const [applications, setApplications] = useState(getJobApplications)
  const [inboxTab, setInboxTab] = useState('contact')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Sincronización reactiva con almacenamiento local
  useEffect(() => {
    const handleStorageChange = () => {
      setReservations(getReservations())
      setMessages(getMessages())
      setApplications(getJobApplications())
    }

    window.addEventListener('app_storage_updated', handleStorageChange)
    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('app_storage_updated', handleStorageChange)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const counts = {
    drafts: contents.filter((c) => c.status === 'draft' || c.status === 'published-draft').length,
    reservations: reservations.filter((r) => r.status === 'review' || r.status === 'deposit').length,
    unread: messages.filter((m) => !m.read).length,
    applications: applications.length,
  }

  const navigate = (view, tab) => {
    if (view === 'settings') {
      setEditingContentId('datos-contacto')
      setActiveView('editor')
    } else {
      setActiveView(view)
    }
    if (view === 'inbox' && tab) setInboxTab(tab)
    setIsMenuOpen(false)
    window.scrollTo({ top: 0 })
  }

  const editContent = (id) => {
    setEditingContentId(id)
    navigate('editor')
  }

  const editingContent = contents.find((c) => c.id === editingContentId)
  const isEditor = activeView === 'editor'

  const markEditingStatus = (status) => {
    setContents((prev) => prev.map((c) => (c.id === editingContentId ? { ...c, status } : c)))
  }

  const breadcrumbLabel = isEditor
    ? editingContentId === 'datos-contacto' ? 'Configuración' : 'Contenidos del sitio'
    : adminNavigationItems.find((item) => item.id === activeView)?.label

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <AdministrationDashboardSection counts={counts} onNavigate={navigate} onEditPage={editContent} />
      case 'contents':
        return <SiteContentsWorkspaceSection contents={contents} onContentsChange={setContents} onEditContent={editContent} />
      case 'editor':
        return (
          <PageEditorWorkspaceSection
            key={editingContentId}
            pageTitle={editingContent?.title ?? 'Inicio'}
            onNavigate={navigate}
            onDraftSaved={() =>
              markEditingStatus(editingContent?.status === 'draft' ? 'draft' : 'published-draft')
            }
            onPublished={() => markEditingStatus('published')}
          />
        )
      case 'inbox':
        return (
          <InboxWorkspaceSection
            key={inboxTab}
            initialTab={inboxTab}
            messages={messages}
            onMessagesChange={setMessages}
          />
        )
      case 'reservations':
        return <GroupReservationsWorkspaceSection reservations={reservations} />
      case 'menu':
        return <MenuWorkspaceSection />
      case 'tables':
        return <TablesWorkspaceSection />
      case 'media':
        return (
          <SiteContentsWorkspaceSection
            title="Recursos multimedia"
            description="Organiza y edita los recursos multimedia vinculados al sitio."
            contents={contents.filter((content) => content.icon === 'media')}
            onContentsChange={(nextContents) =>
              setContents((currentContents) => {
                const nextById = new Map(nextContents.map((content) => [content.id, content]))
                const updatedContents = currentContents.map((content) => nextById.get(content.id) ?? content)
                const addedContents = nextContents.filter(
                  (content) => !currentContents.some((current) => current.id === content.id),
                )
                return [...updatedContents, ...addedContents]
              })
            }
            onEditContent={editContent}
          />
        )
      default:
        return <AdministrationDashboardSection counts={counts} onNavigate={navigate} onEditPage={editContent} />
    }
  }

  return (
    <div className={isEditor ? 'flex min-h-screen bg-surface' : 'flex min-h-screen bg-canvas'}>
      {!isEditor && (
        <AdminNavigationSidebarSection
          activeView={activeView}
          onNavigate={navigate}
          counts={counts}
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          onLogout={() => {
            endAdminSession()
            navigateRoute('/acceso')
          }}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbarSection
          currentLabel={breadcrumbLabel}
          showMenuButton={!isEditor}
          onOpenMenu={() => setIsMenuOpen(true)}
          onNavigateHome={() => navigate(isEditor ? 'contents' : 'dashboard')}
        />
        <main className="px-5 py-8 sm:px-8 lg:px-12">
          {renderView()}
        </main>
        <AdminFooterSection />
      </div>
    </div>
  )
}
