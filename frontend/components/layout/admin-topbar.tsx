import { auth, signOut } from '@/backend/auth'

export async function AdminTopbar() {
  const session = await auth()

  return (
    <header className="h-14 bg-cyber-bg-2 border-b border-cyber-border flex items-center justify-between px-6 flex-shrink-0">
      {/* Left: system status indicator */}
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
        <span className="font-mono text-[10px] text-cyber-green/60 uppercase tracking-widest">
          Sistem Aktif
        </span>
      </div>

      {/* Right: user info + logout */}
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-mono text-xs text-cyber-text leading-tight">
            {session?.user?.name ?? 'Admin'}
          </div>
          <div className="font-mono text-[10px] text-cyber-muted uppercase tracking-widest">
            {session?.user?.role ?? 'ADMIN'}
          </div>
        </div>
        <div className="w-px h-5 bg-cyber-border" />
        <form
          action={async () => {
            'use server'
            await signOut({ redirectTo: '/' })
          }}
        >
          <button
            type="submit"
            className="font-mono text-[10px] text-cyber-muted hover:text-cyber-red uppercase tracking-widest transition-colors"
          >
            ÇIKIŞ
          </button>
        </form>
      </div>
    </header>
  )
}
