import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Coins,
  Crown,
  Gem,
  Globe,
  Megaphone,
  Package,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import {
  LandingHeader,
  PlansSectionClient,
  ProductShowcaseInteractive,
} from '@/components/public/LandingInteractive';
import { readDb } from '@/lib/server/store';

export const dynamic = 'force-dynamic';

const SEGMENTS = [
  { label: 'Barbearias', icon: Scissors },
  { label: 'Salões de Beleza', icon: Sparkles },
  { label: 'Beleza e Estilo', icon: Star },
  { label: 'Estética Avançada', icon: Crown },
  { label: 'Cuidados Masculinos', icon: Gem },
];

const PRODUCT_BENEFITS = [
  'Agendamento online e presencial sem conflitos.',
  'Controle financeiro, caixa e comissões automáticas.',
  'CRM de clientes com pontos, selos e cashback.',
  'Marketing com cupons e notificações WhatsApp.',
  'Relatórios completos e gestão multiunidades.',
];

const SECONDARY_FEATURES = [
  {
    icon: UserCheck,
    title: 'Gestão de profissionais',
    description: 'Escalas, especialidades e produtividade individual por especialista.',
  },
  {
    icon: Users,
    title: 'CRM & Fidelidade',
    description: 'Histórico de visitas, preferências, pontos e cashback automático.',
  },
  {
    icon: Wallet,
    title: 'Caixa & Financeiro',
    description: 'Entradas, saídas, fechamento diário e cobrança integrada.',
  },
  {
    icon: Package,
    title: 'Controle de estoque',
    description: 'Alertas de estoque mínimo e histórico de movimentações.',
  },
  {
    icon: Megaphone,
    title: 'Marketing & Cupons',
    description: 'Campanhas segmentadas e lembretes integrados ao WhatsApp.',
  },
  {
    icon: BarChart3,
    title: 'Relatórios reais',
    description: 'Ticket médio, retenção, serviços mais vendidos e faturamento.',
  },
  {
    icon: Building2,
    title: 'Multiunidades',
    description: 'Gerencie várias unidades com isolamento de equipe e visão global.',
  },
];

export default async function HomeLandingPage() {
  const db = await readDb();
  const plans = [...db.subscription_plans]
    .filter((p) => p.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);

  const realReviews = db.reviews
    .filter((r) => r.is_published && r.comment.trim().length > 0)
    .slice(0, 3)
    .map((r) => {
      const customer = db.customers.find((c) => c.id === r.customer_id);
      const tenant = db.tenants.find((t) => t.id === r.tenant_id);
      return {
        id: r.id,
        rating: r.overall_rating,
        comment: r.comment,
        author: customer?.full_name || 'Cliente verificado',
        establishment: tenant?.name || 'Estabelecimento Kortaz',
      };
    });

  const featuresByPlanId = new Map<string, string[]>();
  for (const feat of db.subscription_features) {
    if (!feat.is_enabled) continue;
    const list = featuresByPlanId.get(feat.plan_id) || [];
    list.push(feat.label);
    featuresByPlanId.set(feat.plan_id, list);
  }

  return (
    <div id="inicio" className="min-h-screen overflow-x-hidden bg-[#090909] text-[#F5F1EB]">
      <LandingHeader />

      {/* 1. HERO FULL-BLEED ATMOSFÉRICA */}
      <section className="relative overflow-hidden border-b border-[#292521]">
        {/* Fotografia integrada ao fundo sem borda de caixa */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/assets/hero/kortaz2-hero.jpg"
            alt="Interior contemporâneo de barbearia e salão de luxo com iluminação bronze"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-55 lg:opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/92 to-[#090909]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/65" />
          <div className="kortaz-grain absolute inset-0 opacity-40" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D99A4E]/30 bg-[#151515]/85 px-3.5 py-1.5 text-xs font-medium text-[#F2B968] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D99A4E]" />
              SaaS completo para barbearias e salões
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[#F5F1EB] sm:text-6xl lg:text-[4.25rem]">
              Sua barbearia ou salão no{' '}
              <span className="text-[#D99A4E]">próximo nível</span>.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A5A09A] sm:text-lg">
              Agende, organize, fidelize e cresça com o Kortaz. Uma plataforma completa — da
              vitrine do cliente ao fechamento de caixa e comissões.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/cadastro"
                className="kortaz-pressable inline-flex items-center gap-2 rounded-xl bg-[#D99A4E] px-6 py-3.5 text-sm font-bold text-[#090909] shadow-[0_14px_36px_-12px_rgba(217,154,78,0.6)] hover:bg-[#F2B968]"
              >
                Comece grátis agora
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#produto"
                className="kortaz-pressable inline-flex items-center gap-2 rounded-xl border border-[#292521] bg-[#151515]/90 px-6 py-3.5 text-sm font-semibold text-[#F5F1EB] backdrop-blur-md hover:border-[#D99A4E]/55"
              >
                Conhecer o sistema
              </a>
            </div>
          </div>

          {/* Cartão flutuante vivo de prova de produto */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="kortaz-hairline-top w-full max-w-md rounded-2xl border border-[#292521] bg-[#151515]/85 p-5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.95)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[#292521] pb-3.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D99A4E]">
                    ECOSSISTEMA KORTAZ
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#F5F1EB]">
                    Vitrine + Área do Cliente + Painel
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16C784]/15 px-2.5 py-1 text-[10px] font-bold text-[#16C784]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16C784]" />
                  Ao vivo
                </span>
              </div>

              <div className="mt-4 space-y-2.5 text-xs">
                <Link
                  href="/s/barbearia-exclusiva"
                  className="kortaz-pressable flex items-center justify-between rounded-xl border border-[#292521] bg-[#1B1B1B]/90 px-3.5 py-2.5 hover:border-[#D99A4E]/50"
                >
                  <div>
                    <p className="font-semibold text-[#F5F1EB]">Vitrine de Agendamento</p>
                    <p className="text-[11px] text-[#A5A09A]">/s/barbearia-exclusiva</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#D99A4E]" />
                </Link>

                <Link
                  href="/cliente?slug=barbearia-exclusiva"
                  className="kortaz-pressable flex items-center justify-between rounded-xl border border-[#292521] bg-[#1B1B1B]/90 px-3.5 py-2.5 hover:border-[#D99A4E]/50"
                >
                  <div>
                    <p className="font-semibold text-[#F5F1EB]">Área do Cliente &amp; Fidelidade</p>
                    <p className="text-[11px] text-[#A5A09A]">Meus horários, pontos e cancelamento</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#D99A4E]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEGMENTOS ATENDIDOS */}
      <section className="border-b border-[#292521] bg-[#0C0C0C] py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:px-6 lg:flex-row lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A5A09A]">
            Web · PWA Instalável · App Mobile
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SEGMENTS.map((seg) => (
              <div
                key={seg.label}
                className="flex items-center gap-2 rounded-xl border border-[#292521] bg-[#151515] px-3.5 py-2 text-xs font-medium text-[#F5F1EB]"
              >
                <seg.icon className="h-3.5 w-3.5 text-[#D99A4E]" />
                <span>{seg.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. APRESENTAÇÃO INTERATIVA DO PRODUTO */}
      <section id="produto" className="border-b border-[#292521] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A4E]">
              TUDO O QUE VOCÊ PRECISA
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#F5F1EB] sm:text-4xl">
              Gestão completa em <span className="text-[#D99A4E]">um só lugar</span>.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A5A09A] sm:text-base">
              Do agendamento ao financeiro, o Kortaz conecta dono, equipe e cliente final na mesma
              plataforma. Alterne ao lado entre os 3 ambientes reais.
            </p>

            <ul className="mt-7 space-y-3">
              {PRODUCT_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm text-[#F5F1EB]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D99A4E]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#recursos"
                className="kortaz-pressable inline-flex items-center gap-2 rounded-xl border border-[#292521] bg-[#151515] px-5 py-3 text-xs font-semibold text-[#F5F1EB] hover:border-[#D99A4E]/60"
              >
                Explorar recursos
                <ArrowRight className="h-3.5 w-3.5 text-[#D99A4E]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProductShowcaseInteractive />
          </div>
        </div>
      </section>

      {/* 4. BENTO GRID ASSIMÉTRICO DE FUNCIONALIDADES */}
      <section id="recursos" className="border-b border-[#292521] bg-[#0C0C0C] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A4E]">
                ARQUITETURA DE RECURSOS
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#F5F1EB] sm:text-4xl">
                Cada módulo pensado para o ritmo real do salão e da barbearia.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#A5A09A]">
              Sem telas poluídas ou planilhas paralelas — tudo conectado ao mesmo banco multi-tenant.
            </p>
          </div>

          {/* 3 Destaques Bento Maiores */}
          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            <div className="kortaz-hover-card kortaz-hairline-top flex flex-col justify-between rounded-2xl border border-[#292521] bg-[#151515] p-6 lg:col-span-5">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#292521] bg-[#090909] text-[#D99A4E]">
                  <Calendar className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#F5F1EB]">
                  Agenda inteligente sem conflitos
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Cálculo automático por duração de serviço, bloqueios de horário, escala por
                  profissional e visualização diária, semanal ou mensal.
                </p>
              </div>
              <div className="mt-6 space-y-2 rounded-xl border border-[#292521] bg-[#111111] p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[#D99A4E]">09:30</span>
                  <span className="font-medium text-[#F5F1EB]">Corte + Barba · 45 min</span>
                  <span className="rounded bg-[#16C784]/15 px-2 py-0.5 text-[10px] font-semibold text-[#16C784]">
                    Livre
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#292521]/70 pt-2">
                  <span className="font-mono text-[#A5A09A]">10:30</span>
                  <span className="font-medium text-[#A5A09A]">Coloração · 90 min</span>
                  <span className="rounded bg-[#4299E1]/15 px-2 py-0.5 text-[10px] font-semibold text-[#4299E1]">
                    Reservado
                  </span>
                </div>
              </div>
            </div>

            <div className="kortaz-hover-card kortaz-hairline-top flex flex-col justify-between rounded-2xl border border-[#292521] bg-[#151515] p-6 lg:col-span-4">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#292521] bg-[#090909] text-[#D99A4E]">
                  <Coins className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#F5F1EB]">
                  Comissões automáticas
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Percentual por profissional ou serviço com fechamento transparente e zero
                  retrabalho no fim do mês.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-[#292521] bg-[#111111] p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#A5A09A]">Repasse calculado</span>
                  <span className="font-display text-base font-bold text-[#F2B968]">50% padrão</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#292521]">
                  <div className="h-full w-3/4 rounded-full bg-[#D99A4E]" />
                </div>
              </div>
            </div>

            <div className="kortaz-hover-card kortaz-hairline-top flex flex-col justify-between rounded-2xl border border-[#292521] bg-[#151515] p-6 lg:col-span-3">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#292521] bg-[#090909] text-[#D99A4E]">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#F5F1EB]">
                  Link 24h &amp; Área do Cliente
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Vitrine exclusiva `/s/[slug]` e consulta de pontos e horários em `/cliente`.
                </p>
              </div>
              <Link
                href="/agendar/barbearia-exclusiva"
                className="kortaz-pressable mt-6 inline-flex items-center justify-between rounded-xl border border-[#292521] bg-[#111111] px-3.5 py-2.5 text-xs font-semibold text-[#F2B968] hover:border-[#D99A4E]/50"
              >
                <span>Testar agendamento</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Módulos complementares */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECONDARY_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="kortaz-hover-card rounded-2xl border border-[#292521] bg-[#151515] p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#292521] bg-[#090909] text-[#D99A4E]">
                    <feat.icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#F5F1EB]">{feat.title}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#A5A09A]">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SEÇÃO DE PLANOS */}
      <section id="planos" className="border-b border-[#292521] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A4E]">
              PLANOS FLEXÍVEIS
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#F5F1EB] sm:text-4xl">
              Planos que cabem no <span className="text-[#D99A4E]">seu negócio</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#A5A09A]">
              Comece grátis e evolua conforme seu crescimento.
            </p>
          </div>

          <PlansSectionClient
            plans={plans}
            featuresByPlan={Object.fromEntries(featuresByPlanId.entries())}
          />
        </div>
      </section>

      {/* 6. RESULTADOS REAIS / CONFIABILIDADE */}
      <section id="sobre" className="border-b border-[#292521] bg-[#0C0C0C] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A4E]">
                RESULTADOS &amp; CONFIABILIDADE
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[#F5F1EB] sm:text-4xl">
                Resultados reais, de quem usa.
              </h2>
            </div>
            <Link
              href="/s/barbearia-exclusiva"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D99A4E] hover:text-[#F2B968]"
            >
              Explorar vitrine ao vivo
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {realReviews.length > 0 ? (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {realReviews.map((review) => (
                <div
                  key={review.id}
                  className="kortaz-hover-card rounded-2xl border border-[#292521] bg-[#151515] p-6"
                >
                  <div className="flex items-center gap-1 text-[#F2B968]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5F1EB]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-[#292521] pt-4">
                    <p className="text-xs font-bold text-[#F5F1EB]">{review.author}</p>
                    <p className="text-[11px] text-[#A5A09A]">{review.establishment}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="kortaz-hover-card rounded-2xl border border-[#292521] bg-[#151515] p-6">
                <ShieldCheck className="h-6 w-6 text-[#16C784]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F1EB]">
                  Isolamento Multi-tenant + RLS
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Dados protegidos no PostgreSQL com Row Level Security em todas as tabelas e
                  auditoria por estabelecimento.
                </p>
              </div>
              <div className="kortaz-hover-card rounded-2xl border border-[#292521] bg-[#151515] p-6">
                <CalendarCheck2 className="h-6 w-6 text-[#D99A4E]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F1EB]">
                  Zero conflito de agenda
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Motor de disponibilidade com bloqueio de horários, duração real por serviço e
                  confirmação imediata.
                </p>
              </div>
              <div className="kortaz-hover-card rounded-2xl border border-[#292521] bg-[#151515] p-6">
                <Coins className="h-6 w-6 text-[#F2B968]" />
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F1EB]">
                  Financeiro &amp; Comissões exatas
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5A09A]">
                  Cálculo automático de comissões, controle de caixa e cobrança integrada com
                  Mercado Pago.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. CTA FINAL */}
      <section className="relative overflow-hidden border-b border-[#292521] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="kortaz-hairline-top relative overflow-hidden rounded-3xl border border-[#D99A4E]/30 bg-[#151515] p-8 sm:p-14">
            <Image
              src="/assets/gallery/kortaz2-marketing.jpg"
              alt="Profissional atendendo cliente em barbearia moderna"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/90 via-[#090909]/70 to-transparent" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-[#F5F1EB] sm:text-4xl">
                  Eleve sua barbearia ou salão com o Kortaz.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A5A09A] sm:text-base">
                  Comece agora e experimente uma gestão mais simples, eficiente e lucrativa.
                </p>
              </div>
              <Link
                href="/cadastro"
                className="kortaz-pressable inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D99A4E] px-6 py-4 text-sm font-bold text-[#090909] shadow-[0_14px_36px_-12px_rgba(217,154,78,0.6)] hover:bg-[#F2B968]"
              >
                Criar minha conta grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-[#090909] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <BrandLogo />
          <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A5A09A]">
            <a href="#inicio" className="hover:text-[#F5F1EB]">
              Início
            </a>
            <a href="#recursos" className="hover:text-[#F5F1EB]">
              Recursos
            </a>
            <Link href="/precos" className="hover:text-[#F5F1EB]">
              Preços
            </Link>
            <Link href="/cliente" className="hover:text-[#D99A4E]">
              Área do Cliente
            </Link>
            <Link href="/termos" className="hover:text-[#F5F1EB]">
              Termos
            </Link>
            <Link href="/privacidade" className="hover:text-[#F5F1EB]">
              Privacidade
            </Link>
          </nav>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-[#292521] px-4 pt-6 text-xs text-[#A5A09A] sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Kortaz. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
