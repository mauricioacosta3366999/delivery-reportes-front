import { formatGs } from '@/lib/format'
import { metodosCobro, montoContraentrega, type MetodoCobro } from '../cobro'
import type { Pedido } from '../types'

/** Cómo se cobró al entregar: transferencia al vendedor o contraentrega. Viene marcado lo que cargó el vendedor. */
export function MetodoCobroSelector({ pedido, value, onChange, disabled }: { pedido: Pedido; value: MetodoCobro | null; onChange: (metodo: MetodoCobro) => void; disabled?: boolean }) {
  const opciones: Array<{ metodo: MetodoCobro; ayuda: string }> = [
    { metodo: 'TRANSFERENCIA_VENDEDOR', ayuda: 'El cliente le pagó directo al vendedor. No cobré nada.' },
    { metodo: 'CONTRAENTREGA', ayuda: `Le cobré ${formatGs(montoContraentrega(pedido))} al cliente al entregar.` },
  ]
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-semibold text-tinta">¿Cómo se cobró el pedido?</legend>
      {opciones.map(({ metodo, ayuda }) => (
        <label
          key={metodo}
          className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-sm transition-colors ${
            value === metodo ? 'border-azul bg-celeste-50' : 'border-linea hover:bg-crema/60'
          }`}
        >
          <input
            type="radio"
            name="metodoCobro"
            value={metodo}
            checked={value === metodo}
            onChange={() => onChange(metodo)}
            disabled={disabled}
            className="mt-0.5 size-5 accent-azul"
          />
          <span>
            <span className="block font-semibold">{metodosCobro[metodo].label}</span>
            <span className="block text-gris">{ayuda}</span>
          </span>
        </label>
      ))}
      {!value && <p className="text-xs text-gris">Elegí una opción para confirmar la entrega.</p>}
    </fieldset>
  )
}
