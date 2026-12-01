export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { hydrateFromDb } = await import('./lib/hydrate')
    await hydrateFromDb().catch((e: any) =>
      console.warn('[instrumentation] hydrate skipped:', e?.message))
  }
}
