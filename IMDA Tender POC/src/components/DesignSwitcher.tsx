import { useDesignSystem } from '../lib/themeContext'

/**
 * Floating demo control: flip the active design system live to show the whole
 * site adopt a different design language. In production this choice lives in
 * Directus (the active `design_systems` row); this is just a presenter shortcut.
 */
export function DesignSwitcher() {
  const { systems, active, setActiveById } = useDesignSystem()
  if (systems.length < 2) return null

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex items-center gap-1 rounded-base bg-text/90 p-1 text-primary-contrast shadow-card backdrop-blur">
      <span className="px-2 text-xs uppercase tracking-widest opacity-70">Design</span>
      {systems.map((ds) => (
        <button
          key={ds.id}
          onClick={() => setActiveById(ds.id)}
          className={`rounded-base px-3 py-1.5 text-xs font-medium transition-colors ${
            active?.id === ds.id
              ? 'bg-primary text-primary-contrast'
              : 'text-primary-contrast/80 hover:bg-white/10'
          }`}
        >
          {ds.name}
        </button>
      ))}
    </div>
  )
}
