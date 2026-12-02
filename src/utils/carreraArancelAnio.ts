import type { Database } from '@/types/supabase'

type CarreraRow = Database['public']['Tables']['carreras_uniacc']['Row']

/** Año académico de consulta (= año calendario de sysdate). */
export function anioConsultaArancel(fecha: Date = new Date()): number {
  return fecha.getFullYear()
}

/**
 * Carrera visible en "Carrera de Interés":
 * tiene arancel > 0 para el año en curso o el año siguiente (sysdate).
 */
export function carreraTieneArancelAnioActual(
  carrera: Pick<CarreraRow, 'arancel' | 'anio'>,
  anio: number = anioConsultaArancel(),
): boolean {
  const monto = Number(carrera.arancel ?? 0)
  if (!(monto > 0)) return false
  if (carrera.anio == null) return false
  const anioCarrera = Number(carrera.anio)
  return anioCarrera === anio || anioCarrera === anio + 1
}

/**
 * Programa habilitado en el simulador: `programa_activo` distinto de false.
 * Un valor nulo o ausente se trata como activo (no oculta nada por omisión).
 */
export function carreraEstaActiva(
  carrera: Pick<CarreraRow, 'programa_activo'>,
): boolean {
  return carrera.programa_activo !== false
}

/** Carrera visible en el simulador: activa y con arancel del año en curso o el siguiente. */
export function carreraEsVigente(
  carrera: Pick<CarreraRow, 'arancel' | 'anio' | 'programa_activo'>,
  anio: number = anioConsultaArancel(),
): boolean {
  return carreraEstaActiva(carrera) && carreraTieneArancelAnioActual(carrera, anio)
}
