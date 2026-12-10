
import React, { useState } from 'react'
import { FolderOpen, FolderPlus, X } from 'lucide-react'
import { useStore } from '../store'
import { Btn } from '../components/ui'
import { ago } from '../lib/format'

export function Welcome() {
  const {
    workspaces,
    openWorkspaceDialog,
    createWorkspace,
    selectWorkspace,
    removeWorkspace
  } = useStore()

  const [naming, setNaming] = useState(false)
  const [name, setName] = useState('')

  const create = () => {
    if (!name.trim()) return
    void createWorkspace(name.trim())
    setNaming(false)
    setName('')
  }

  return (
    <div className="welcome">
      <div className="welcome-inner">
        <div className="welcome-heading">
          <h1>Projects</h1>
          <p>Your recent workspaces.</p>
        </div>

        <div className="welcome-actions">
          <Btn
            variant="primary"
            size="md"
            icon={<FolderOpen size={15} />}
            onClick={() => void openWorkspaceDialog()}
          >
            Open project
          </Btn>

          {naming ? (
            <div className="inline-form">
              <input
                autoFocus
                placeholder="Project name"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') create()
                  if (e.key === 'Escape') setNaming(false)
                }}
              />
              <Btn size="md" disabled={!name.trim()} onClick={create}>
                Choose folder
              </Btn>
            </div>
          ) : (
            <Btn
              size="md"
              icon={<FolderPlus size={15} />}
              onClick={() => setNaming(true)}
            >
              New project
            </Btn>
          )}
        </div>

        <section className="welcome-projects">
          <div className="welcome-section">
            <span>Recent projects</span>
            <span className="muted small">{workspaces.length}</span>
          </div>

          {workspaces.length === 0 ? (
            <div className="projects-empty">
              No projects yet. Open a folder to get started.
            </div>
          ) : (
            <div className="recent">
              {workspaces.slice(0, 8).map(w => (
                <div
                  key={w.id}
                  className={`recent-row ${w.exists ? '' : 'missing'}`}
                  onClick={() => w.exists && void selectWorkspace(w.id)}
                >
                  <FolderOpen size={16} />

                  <div className="recent-main">
                    <div className="recent-name">{w.name}</div>
                    <div className="recent-path">
                      {w.path}{w.exists ? '' : ' · folder not found'}
                    </div>
                  </div>

                  <span className="muted small">{ago(w.lastOpened)}</span>

                  <button
                    className="icon-btn"
                    title="Remove from list"
                    onClick={e => {
                      e.stopPropagation()
                      void removeWorkspace(w.id)
                    }}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
