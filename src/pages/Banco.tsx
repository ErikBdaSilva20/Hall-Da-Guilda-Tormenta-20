import { Link } from 'react-router'
import { GuildCard } from '@/components/GuildCard'
import { useBanco } from '@/hooks/useBanco'
import woodGrain from '@/assets/images/wood/Wood051_color.jpg'
import leather from '@/assets/images/leather/Leather037_color.jpg'
import coins from '@/assets/images/icons/delapouite_coins.svg'

function formatarData(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function Banco() {
  const { saldoDg, lancamentos, loading, error } = useBanco()

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-wood-950" style={{ backgroundImage: `url(${woodGrain})`, backgroundSize: '420px' }} />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,6,4,0.75) 100%)' }}
      />

      <div className="relative mx-auto flex max-w-2xl flex-col gap-8">
        <Link to="/hall" className="font-body text-sm text-parchment-200/80 hover:text-gold-400">
          ← Voltar ao Hall
        </Link>

        {loading && <p className="font-body text-parchment-100">Carregando extrato…</p>}
        {error !== null && (
          <p role="alert" className="font-body text-red-300">
            Não foi possível carregar seu extrato. Tente novamente mais tarde.
          </p>
        )}

        {!loading && error === null && (
          <>
            <div
              className="flex items-center gap-4 rounded-sm bg-leather-700 p-6 shadow-lg"
              style={{ backgroundImage: `url(${leather})`, backgroundSize: 'cover' }}
            >
              <img src={coins} alt="" aria-hidden="true" className="h-12 w-12 opacity-90 sepia" />
              <div>
                <p className="font-heading-alt text-sm text-parchment-200/80">Saldo atual</p>
                <p className="font-heading text-4xl text-gold-400">{saldoDg} DG</p>
              </div>
            </div>

            <section className="flex flex-col gap-4">
              <h1 className="font-heading-alt text-2xl text-parchment-100">Extrato</h1>

              {lancamentos.length === 0 ? (
                <GuildCard title="Nenhuma movimentação ainda">
                  Seu extrato aparecerá aqui assim que a guilda registrar alguma movimentação de DG.
                </GuildCard>
              ) : (
                <ul className="flex flex-col divide-y divide-parchment-300/20 rounded-sm bg-wood-900/60 px-5">
                  {lancamentos.map((lancamento) => (
                    <li key={lancamento.id} className="flex items-center justify-between gap-4 py-3">
                      <div>
                        <p className="font-body text-parchment-100">{lancamento.motivo}</p>
                        <p className="font-body text-xs text-parchment-200/60">{formatarData(lancamento.createdAt)}</p>
                      </div>
                      <span className={`font-heading-alt text-lg ${lancamento.valor >= 0 ? 'text-gold-400' : 'text-red-300'}`}>
                        {lancamento.valor >= 0 ? '+' : ''}
                        {lancamento.valor} DG
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  )
}
