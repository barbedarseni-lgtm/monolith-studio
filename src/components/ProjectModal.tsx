import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ProjectItem } from '../data/monolithData'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
  onDiscussProject: (project: ProjectItem) => void
}

export function ProjectModal({
  project,
  onClose,
  onDiscussProject,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return

    const previousFocus = document.activeElement as HTMLElement | null
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 60)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink)]/65 p-4 backdrop-blur-xs sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-ink)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)]/95 px-5 py-4 backdrop-blur-sm sm:px-8">
              <div className="type-sm text-[var(--color-muted)] tabular-nums">
                {project.category} · {project.location} · {project.year}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Закрыть описание проекта"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-surface)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--color-surface)]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="px-5 py-8 sm:px-8 sm:py-10">
              <h2 id="project-modal-title" className="type-section text-[var(--color-ink)]">
                {project.title}
              </h2>

              <p className="type-body mt-4 max-w-[60ch] text-[var(--color-muted)]">
                {project.summary}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-[var(--color-border)] py-6 sm:grid-cols-4">
                <div>
                  <dt className="type-sm text-[var(--color-muted)]">Площадь</dt>
                  <dd className="type-body mt-1 font-medium tabular-nums text-[var(--color-ink)]">
                    {project.area} м²
                  </dd>
                </div>
                <div>
                  <dt className="type-sm text-[var(--color-muted)]">Локация</dt>
                  <dd className="type-body mt-1 font-medium text-[var(--color-ink)]">
                    {project.location}
                  </dd>
                </div>
                <div>
                  <dt className="type-sm text-[var(--color-muted)]">Год реализации</dt>
                  <dd className="type-body mt-1 font-medium tabular-nums text-[var(--color-ink)]">
                    {project.year}
                  </dd>
                </div>
                <div>
                  <dt className="type-sm text-[var(--color-muted)]">Срок работы</dt>
                  <dd className="type-body mt-1 font-medium text-[var(--color-ink)]">
                    {project.duration}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h3 className="type-body font-medium text-[var(--color-ink)]">
                    Задача
                  </h3>
                  <p className="type-sm mt-2.5 text-[var(--color-muted)] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="type-body font-medium text-[var(--color-ink)]">
                    Архитектурное решение
                  </h3>
                  <p className="type-sm mt-2.5 text-[var(--color-muted)] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--color-border)] pt-6">
                <h3 className="type-sm text-[var(--color-muted)]">
                  Ключевые материалы
                </h3>
                <p className="type-body mt-2 text-[var(--color-ink)]">
                  {project.materials.join(' · ')}
                </p>
              </div>

              {project.secondaryImage && (
                <div className="mt-8 aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface)]">
                  <img
                    src={project.secondaryImage}
                    alt={`${project.title}: вид фасада и террасы`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center">
                <p className="type-sm text-[var(--color-muted)]">
                  Понравилась эстетика этого объекта? Подготовим концепцию под вашу задачу.
                </p>
                <button
                  type="button"
                  onClick={() => onDiscussProject(project)}
                  className="type-sm inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 font-medium text-[var(--color-on-dark)] transition-colors duration-200 hover:bg-[var(--color-ink-hover)]"
                >
                  <span>Обсудить похожий проект</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
