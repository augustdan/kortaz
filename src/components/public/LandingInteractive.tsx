'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CalendarCheck2,
  Check,
  Clock,
  LayoutDashboard,
  Menu,
  Scissors,
  Smartphone,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import type { SubscriptionPlan } from '@/lib/types/domain';
import { formatCurrencyBRL } from '@/lib/utils';

export function LandingHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#292521]/80 bg-[#090909]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav className="hidden items-center gap-8 text-sm font-medium text-[#A5A09A] md:flex">
          <a href="#inicio" className="transition-colors hover:text-[#F5F1EB]">
            Início
          </a>
          <a href="#recursos" className="transition-colors hover:text-[#F5F1EB]">
            Recursos
          </a>
          <a href="#planos" className="transition-colors hover:text-[#F5F1EB]">
            Preços
          </a>
          <Link href="/cliente" className="transition-colors hover:text-[#D99A4E]">
            Área do Cliente
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="kortaz-pressable rounded-xl border border-[#292521] bg-[#151515] px-4 py-2 text-xs font-semibold text-[#F5F1EB] hover:border-[#D99A4E]/60"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="kortaz-pressable inline-flex items-center gap-1.5 rounded-xl bg-[#D99A4E] px-4 py-2 text-xs font-bold text-[#090909] hover:bg-[#F2B968]"
          >
            Criar conta grátis
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Abrir menu"
          aria-expanded={mobileOpen}
          className="kortaz-pressable flex h-10 w-10 items-center justify-center rounded-xl border border-[#292521] bg-[#151515] text-[#F5F1EB] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-[#292521] bg-[#0C0C0C] transition-[max-height,opacity,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          mobileOpen ? 'max-h-96 opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-1 pointer-events-none border-t-0'
        }`}
      >
        <div className="px-4 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#A5A09A]">
            <a href="#inicio" onClick={() => setMobileOpen(false)} className="py-1.5 hover:text-[#F5F1EB]">
              Início
            </a>
            <a href="#recursos" onClick={() => setMobileOpen(false)} className="py-1.5 hover:text-[#F5F1EB]">
              Recursos
            </a>
            <a href="#planos" onClick={() => setMobileOpen(false)} className="py-1.5 hover:text-[#F5F1EB]">
              Preços
            </a>
            <Link href="/cliente" onClick={() => setMobileOpen(false)} className="py-1.5 text-[#D99A4E]">
              Área do Cliente
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#292521] pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="kortaz-pressable rounded-xl border border-[#292521] bg-[#151515] py-2.5 text-center text-xs font-semibold text-[#F5F1EB]"
            >
              Entrar
            </Link>
            <Link
              href="/cadastro"
              onClick={() => setMobileOpen(false)}
              className="kortaz-pressable rounded-xl bg-[#D99A4E] py-2.5 text-center text-xs font-bold text-[#090909]"
            >
              Criar conta grátis
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

type ShowcaseTab = 'dashboard' | 'showcase' | 'mobile';

export function ProductShowcaseInteractive() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('dashboard');

  const tabs: { id: ShowcaseTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Painel Gestor', icon: LayoutDashboard },
    { id: 'showcase', label: 'Vitrine Pública', icon: Store },
    { id: 'mobile', label: 'Cliente & App', icon: Smartphone },
  ];

  return (
    <div className="relative">
      {/* Seletor de pilares do produto */}
      <div className="mb-4 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#292521] bg-[#111111] p-1.5">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`kortaz-pressable inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                active
                  ? 'bg-[#D99A4E] text-[#090909]'
                  : 'text-[#A5A09A] hover:bg-[#151515] hover:text-[#F5F1EB]'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Frame do Browser / Produto */}
      <div className="kortaz-hairline-top overflow-hidden rounded-2xl border border-[#292521] bg-[#111111] p-4 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.95)] sm:p-5">
        <div className="flex items-center justify-between border-b border-[#292521] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF5350]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F2B968]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#16C784]/80" />
          </div>
          <span className="font-mono text-[11px] text-[#A5A09A]">
            {activeTab === 'dashboard'
              ? 'kortaz-app.vercel.app/app'
              : activeTab === 'showcase'
                ? 'kortaz-app.vercel.app/s/barbearia-exclusiva'
                : 'kortaz-app.vercel.app/cliente'}
          </span>
        </div>

        <div
          key={activeTab}
          className="mt-4 animate-[fadeIn_220ms_cubic-bezier(0.23,1,0.32,1)]"
        >
          {activeTab === 'dashboard' && (
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="hidden rounded-xl border border-[#292521] bg-[#0C0C0C] p-3 sm:col-span-3 sm:block">
                <div className="text-xs font-extrabold tracking-wider text-[#F5F1EB]">
                  KOR<span className="text-[#D99A4E]">TAZ</span>
                </div>
                <div className="mt-4 space-y-1.5 text-[11px]">
                  <div className="rounded-lg bg-[#D99A4E]/15 px-2.5 py-1.5 font-semibold text-[#F2B968]">
                    Início
                  </div>
                  <div className="px-2.5 py-1 text-[#A5A09A]">Agenda</div>
                  <div className="px-2.5 py-1 text-[#A5A09A]">Agendamentos</div>
                  <div className="px-2.5 py-1 text-[#A5A09A]">Clientes</div>
                  <div className="px-2.5 py-1 text-[#A5A09A]">Financeiro</div>
                  <div className="px-2.5 py-1 text-[#A5A09A]">Comissões</div>
                </div>
              </div>

              <div className="space-y-3 sm:col-span-9">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-xl border border-[#292521] bg-[#151515] p-3">
                    <p className="text-[10px] text-[#A5A09A]">Agendamentos hoje</p>
                    <p className="mt-1 font-display text-lg font-bold text-[#F5F1EB]">24</p>
                  </div>
                  <div className="rounded-xl border border-[#292521] bg-[#151515] p-3">
                    <p className="text-[10px] text-[#A5A09A]">Faturamento hoje</p>
                    <p className="mt-1 font-display text-lg font-bold text-[#16C784]">
                      {formatCurrencyBRL(3847.5)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#292521] bg-[#151515] p-3">
                    <p className="text-[10px] text-[#A5A09A]">Clientes</p>
                    <p className="mt-1 font-display text-lg font-bold text-[#F2B968]">842</p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#292521] bg-[#151515] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F5F1EB]">Agenda de Hoje</span>
                    <span className="text-[11px] font-medium text-[#D99A4E]">Tempo real</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-lg bg-[#1B1B1B] px-3 py-2 text-xs">
                      <div>
                        <p className="font-semibold text-[#F5F1EB]">09:00 · Matheus Ferreira</p>
                        <p className="text-[10px] text-[#A5A09A]">Corte Degradê + Barba</p>
                      </div>
                      <span className="rounded-full bg-[#16C784]/15 px-2 py-0.5 text-[10px] font-semibold text-[#16C784]">
                        Confirmado
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-[#1B1B1B] px-3 py-2 text-xs">
                      <div>
                        <p className="font-semibold text-[#F5F1EB]">10:00 · Ana Souza</p>
                        <p className="text-[10px] text-[#A5A09A]">Escova &amp; Hidratação</p>
                      </div>
                      <span className="rounded-full bg-[#4299E1]/15 px-2 py-0.5 text-[10px] font-semibold text-[#4299E1]">
                        Em atendimento
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'showcase' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#292521] bg-[#151515] p-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D99A4E]/35 bg-[#090909]">
                    <Scissors className="h-4 w-4 text-[#D99A4E]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#F5F1EB]">BARBEARIA EXCLUSIVA</p>
                    <p className="text-[10px] text-[#A5A09A]">Masculino · Salão Feminino · Multiunidades</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#D99A4E] px-3 py-1 text-[10px] font-bold text-[#090909]">
                  Agendamento 24h
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#D99A4E]/45 bg-[#1B1B1B] p-3.5">
                  <p className="text-xs font-bold text-[#F5F1EB]">Corte Signature + Barba</p>
                  <p className="mt-1 text-[11px] text-[#A5A09A]">45 min · Acabamento na navalha</p>
                  <p className="mt-2 font-display text-sm font-bold text-[#F2B968]">R$ 95,00</p>
                </div>
                <div className="rounded-xl border border-[#292521] bg-[#151515] p-3.5">
                  <p className="text-xs font-bold text-[#F5F1EB]">Escova &amp; Nutrição Capilar</p>
                  <p className="mt-1 text-[11px] text-[#A5A09A]">60 min · Salão &amp; Estética</p>
                  <p className="mt-2 font-display text-sm font-bold text-[#F2B968]">R$ 130,00</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mobile' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#292521] bg-[#151515] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#D99A4E]">
                    Fidelidade do Cliente
                  </span>
                  <Award className="h-4 w-4 text-[#F2B968]" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold text-[#F2B968]">340 pts</p>
                <p className="mt-1 text-[11px] text-[#A5A09A]">
                  Selos acumulados, cashback e histórico acessíveis pelo WhatsApp em /cliente.
                </p>
              </div>
              <div className="rounded-xl border border-[#292521] bg-[#151515] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#16C784]">
                    PWA + App Expo
                  </span>
                  <Clock className="h-4 w-4 text-[#16C784]" />
                </div>
                <p className="mt-2 font-display text-sm font-bold text-[#F5F1EB]">
                  Próximo horário: Hoje, 15:30
                </p>
                <p className="mt-1 text-[11px] text-[#A5A09A]">
                  Instalável no iOS/Android e pronto para lojas com cancelamento em 1 toque.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Smartphone floating badge */}
      <div className="mt-4 rounded-2xl border border-[#D99A4E]/35 bg-[#151515]/95 p-4 shadow-2xl backdrop-blur-md sm:absolute sm:-bottom-6 sm:-right-4 sm:mt-0 sm:w-56">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#D99A4E]">
            Web · PWA · App
          </span>
          <CalendarCheck2 className="h-3.5 w-3.5 text-[#16C784]" />
        </div>
        <p className="mt-2 font-display text-sm font-bold text-[#F5F1EB]">Link exclusivo 24h</p>
        <p className="mt-1 text-[11px] text-[#A5A09A]">
          Seu cliente agenda, acompanha pontos e remarca direto pelo celular.
        </p>
      </div>
    </div>
  );
}

export function PlansSectionClient({
  plans,
  featuresByPlan = {},
}: {
  plans: SubscriptionPlan[];
  featuresByPlan?: Record<string, string[]>;
}) {
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {plans.map((plan) => {
        const isPro = plan.code.toLowerCase() === 'pro' || plan.is_popular;
        const displayPrice = plan.price_monthly;

        const limitsSummary: string[] = [
          plan.max_branches >= 999
            ? 'Unidades ilimitadas'
            : `Até ${plan.max_branches} ${plan.max_branches === 1 ? 'unidade' : 'unidades'}`,
          plan.max_barbers === null || plan.max_barbers >= 999
            ? 'Profissionais ilimitados'
            : `Até ${plan.max_barbers} profissionais`,
          plan.max_monthly_appointments === null || plan.max_monthly_appointments >= 99999
            ? 'Agendamentos ilimitados'
            : `Até ${plan.max_monthly_appointments} agendamentos/mês`,
        ];

        const extraFeatures = (featuresByPlan[plan.id] || []).slice(0, 4);
        const allBullets = [...limitsSummary, ...extraFeatures];

        return (
          <div
            key={plan.id}
            className={`kortaz-hover-card relative flex flex-col justify-between rounded-2xl border p-6 ${
              isPro
                ? 'kortaz-hairline-top border-[#D99A4E]/70 bg-[#1B1B1B] shadow-[0_24px_56px_-24px_rgba(217,154,78,0.35)]'
                : 'border-[#292521] bg-[#151515]'
            }`}
          >
            {isPro && (
              <div className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-[#D99A4E] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#090909]">
                <Sparkles className="h-3 w-3" />
                Recomendado
              </div>
            )}

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D99A4E]">
                {plan.code.toUpperCase()}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F1EB]">{plan.name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A5A09A]">{plan.tagline}</p>

              <div className="mt-6 flex items-baseline gap-1.5 border-b border-[#292521] pb-6">
                <span className="font-display text-4xl font-extrabold text-[#F5F1EB]">
                  {plan.is_custom_pricing
                    ? 'Sob consulta'
                    : displayPrice === 0
                      ? 'Grátis'
                      : formatCurrencyBRL(displayPrice)}
                </span>
                {!plan.is_custom_pricing && displayPrice > 0 && (
                  <span className="text-xs text-[#A5A09A]">/mês</span>
                )}
              </div>

              <ul className="mt-6 space-y-3 text-xs text-[#F5F1EB]/90">
                {allBullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16C784]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href={`/cadastro?plan=${plan.code}`}
                className={`kortaz-pressable flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold ${
                  isPro
                    ? 'bg-[#D99A4E] text-[#090909] hover:bg-[#F2B968]'
                    : 'border border-[#292521] bg-[#090909] text-[#F5F1EB] hover:border-[#D99A4E]/60'
                }`}
              >
                {displayPrice === 0 && !plan.is_custom_pricing ? 'Começar grátis' : 'Contratar plano'}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
