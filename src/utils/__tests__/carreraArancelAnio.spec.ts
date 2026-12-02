import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  anioConsultaArancel,
  carreraEsVigente,
  carreraEstaActiva,
  carreraTieneArancelAnioActual,
} from '@/utils/carreraArancelAnio'

describe('carreraArancelAnio', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('anioConsultaArancel usa el año de sysdate', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-10T12:00:00Z'))
    expect(anioConsultaArancel()).toBe(2026)
  })

  it('exige arancel > 0 y anio = año actual o siguiente', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-10T12:00:00Z'))
    expect(carreraTieneArancelAnioActual({ arancel: 2510000, anio: 2026 })).toBe(true)
    expect(carreraTieneArancelAnioActual({ arancel: 2510000, anio: 2027 })).toBe(true)
    expect(carreraTieneArancelAnioActual({ arancel: 2510000, anio: 2025 })).toBe(false)
    expect(carreraTieneArancelAnioActual({ arancel: 0, anio: 2026 })).toBe(false)
    expect(carreraTieneArancelAnioActual({ arancel: null, anio: 2026 })).toBe(false)
    expect(carreraTieneArancelAnioActual({ arancel: 100, anio: null })).toBe(false)
  })

  it('carreraEstaActiva: solo false oculta; null o ausente cuentan como activa', () => {
    expect(carreraEstaActiva({ programa_activo: true })).toBe(true)
    expect(carreraEstaActiva({ programa_activo: null })).toBe(true)
    expect(carreraEstaActiva({} as { programa_activo?: boolean | null } as never)).toBe(true)
    expect(carreraEstaActiva({ programa_activo: false })).toBe(false)
  })

  it('carreraEsVigente: combina activa + arancel del año; una inactiva no se muestra', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-10T12:00:00Z'))
    expect(carreraEsVigente({ arancel: 2800000, anio: 2026, programa_activo: true })).toBe(true)
    expect(carreraEsVigente({ arancel: 2800000, anio: 2026, programa_activo: null })).toBe(true)
    expect(carreraEsVigente({ arancel: 2800000, anio: 2026, programa_activo: false })).toBe(false)
    expect(carreraEsVigente({ arancel: 2800000, anio: 2025, programa_activo: true })).toBe(false)
  })
})
