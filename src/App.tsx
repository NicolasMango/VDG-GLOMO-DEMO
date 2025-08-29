import React, { useEffect, useMemo, useState } from "react";

// BBVA color palette (approx)
const COLORS = {
  brand: "#051B3D", // dark navy
  brandDarker: "#04142E",
  accent: "#2B74FF",
  light: "#9ADAE8",
  surface: "#0D274F",
  card: "#101F38",
  text: "#E8F1FF",
  muted: "#99A8C7",
  success: "#35D0A2",
};

function useFormat() {
  const peso = (n: number) =>
    n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2 });
  const usd = (n: number) =>
    n.toLocaleString("es-AR", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  return { peso, usd };
}

type Route =
  | "splash"
  | "welcome" // "app iniciar sesion"
  | "login" // "app inicio login"
  | "loading" // "app loading login"
  | "dashboard" // "app dashboard tarjetas"
  | "card" // "app pantalla tarjeta"
  | "pay"; // "app boton pagar"

export default function App() {
  const [route, setRoute] = useState<Route>("splash");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCard, setSelectedCard] = useState<"visa" | "mc" | null>(null);
  const { peso, usd } = useFormat();

  // Simula una transacción de arranque y va a la pantalla "app iniciar sesion"
  useEffect(() => {
    if (route === "splash") {
      const t = setTimeout(() => setRoute("welcome"), 1300);
      return () => clearTimeout(t);
    }
  }, [route]);

  // Simula el loading de login por 3s
  useEffect(() => {
    if (route === "loading") {
      const t = setTimeout(() => setRoute("dashboard"), 3000);
      return () => clearTimeout(t);
    }
  }, [route]);

  const cards = useMemo(() => (
    [
      { id: "visa" as const, brand: "Visa Signature", last4: "4133", totalArs: 0, totalUsd: 0 },
      { id: "mc" as const, brand: "Mastercard Black", last4: "6544", totalArs: 133_924.75, totalUsd: 11.32 },
    ]
  ), []);

  return (
    <div className="w-full min-h-screen flex items-center justify-center" style={{ background: COLORS.brand }}>
      <div className="w-[390px] h-[844px] relative rounded-[28px] overflow-hidden shadow-2xl border border-white/10" style={{ background: COLORS.brandDarker }}>
        <TopStatusBar />
        {/* Header brand */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between" style={{ background: "transparent" }}>
          <div className="text-2xl font-black tracking-wide" style={{ color: "#ffffff" }}>BBVA</div>
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#0E2A58", color: COLORS.text }}>
            <MenuIcon />
          </div>
        </div>

        {/* Rutas */}
        {route === "splash" && <Splash />} 
        {route === "welcome" && (
          <Welcome onStart={() => setRoute("login")} />
        )}
        {route === "login" && (
          <Login 
            value={password}
            show={showPassword}
            onChange={setPassword}
            onToggleShow={() => setShowPassword((s) => !s)}
            onSubmit={() => setRoute("loading")} 
          />
        )}
        {route === "loading" && <LoadingLogin />}
        {route === "dashboard" && (
          <Dashboard
            cards={cards}
            onOpenCard={(id) => {
              setSelectedCard(id);
              setRoute("card");
            }}
            formatter={{ peso, usd }}
          />
        )}
        {route === "card" && selectedCard && (
          <CardDetail
            card={cards.find((c) => c.id === selectedCard)!}
            formatter={{ peso, usd }}
            onBack={() => setRoute("dashboard")}
            onPay={() => setRoute("pay")}
          />
        )}
        {route === "pay" && selectedCard && (
          <PayCard
            card={cards.find((c) => c.id === selectedCard)!}
            formatter={{ peso, usd }}
            onBack={() => setRoute("card")}
          />
        )}
      </div>
    </div>
  );
}

function Splash() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6" style={{ background: COLORS.brand }}>
      <div className="text-[52px] font-extrabold tracking-wider text-white">BBVA</div>
      <div className="px-4 py-2 rounded-full text-xs font-semibold" style={{ background: "#12326A", color: "#C9E3FF" }}>
        Iniciando… conectando con BBVA
      </div>
      <ProgressBar />
    </div>
  );
}

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="absolute inset-0 overflow-y-auto">
      <div className="px-5 pt-2 pb-6">
        <div className="mt-3 p-6 rounded-2xl" style={{ background: COLORS.card, color: COLORS.text }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-4xl font-extrabold leading-tight">Hola Nicolas<br/>Alejandro</div>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold" style={{ background: "#7EDBE9", color: COLORS.brand }}>NA</div>
          </div>
          <button onClick={onStart} className="mt-6 w-full py-4 rounded-xl text-lg font-semibold transition active:scale-[0.99]" style={{ background: "white", color: COLORS.brand }}>
            Iniciar sesión
          </button>
          <div className="mt-3 text-[#90B4FF] font-semibold">Cambiar de usuario</div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <QuickAction icon={<LockIcon />} label="Clave Token" />
          <QuickAction icon={<QrIcon />} label={<span> Pagar con<br/>MODO </span>} />
          <QuickAction icon={<PinIcon />} label="Sucursales" />
        </div>

        <PromoCard />
      </div>

      <BottomNav current="inicio" />
    </div>
  );
}

function Login({ value, show, onChange, onToggleShow, onSubmit }: { value: string; show: boolean; onChange: (v: string) => void; onToggleShow: () => void; onSubmit: () => void; }) {
  return (
    <div className="absolute inset-0 px-5 pt-12" style={{ color: COLORS.text }}>
      <div className="text-center text-xl font-semibold">Iniciar sesión</div>
      <div className="mt-12 flex items-center justify-between">
        <div className="text-4xl font-extrabold leading-tight">Hola, Nicolas<br/>Alejandro</div>
        <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold" style={{ background: "#7EDBE9", color: COLORS.brand }}>NA</div>
      </div>

      <div className="mt-6">
        <label className="block text-sm mb-2 text-[#9FB0D1]">Clave</label>
        <div className="flex items-center gap-2 rounded-xl px-4" style={{ background: "#0C2246", border: "1px solid #3B4E7C" }}>
          <input
            type={show ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Clave"
            className="w-full py-4 bg-transparent outline-none text-[17px] tracking-wide placeholder:text-[#5B6B8A]"
          />
          <button aria-label="Mostrar/ocultar" onClick={onToggleShow} className="p-2 rounded-full hover:bg-white/5">
            <EyeIcon filled={show} />
          </button>
        </div>
        <div className="mt-4 text-[#7CA3FF] font-semibold">¿Olvidaste o bloqueaste tu clave digital?</div>
      </div>

      <div className="absolute left-0 right-0 bottom-0 p-5">
        <button
          onClick={() => onSubmit()}
          disabled={!value}
          className="w-full py-4 rounded-xl text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-[0.99]"
          style={{ background: "white", color: COLORS.brand }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

function LoadingLogin() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-8" style={{ color: COLORS.text }}>
      <Spinner />
      <div className="text-base text-[#AFC4E8]">Validando credenciales…</div>
    </div>
  );
}

function Dashboard({ cards, onOpenCard, formatter }: { cards: { id: "visa" | "mc"; brand: string; last4: string; totalArs: number; totalUsd: number; }[]; onOpenCard: (id: "visa" | "mc") => void; formatter: ReturnType<typeof useFormat>; }) {
  const { peso, usd } = formatter;
  return (
    <div className="absolute inset-0 overflow-y-auto" style={{ color: COLORS.text }}>
      <div className="px-5 pt-6 pb-24">
        <div className="text-center text-xl font-semibold mb-4">Hola Nicolas Alejandro</div>

        <section className="space-y-3">
          {cards.map((c) => (
            <div
              key={c.id}
              className="rounded-2xl p-4"
              style={{
                background:
                  c.id === "visa" || c.id === "mc"
                    ? "linear-gradient(135deg, #181818 60%, #444 100%)"
                    : COLORS.card,
                boxShadow: c.id === "visa" || c.id === "mc" ? "0 2px 16px 0 #0006" : undefined
              }}
            >
              <div className="text-[#9FB0D1] text-sm">TARJETAS</div>
              <button onClick={() => onOpenCard(c.id)} className="w-full text-left mt-3">
                <div className="text-[21px] font-semibold text-[#6FA8FF] hover:underline">{c.brand}</div>
                <div className="mt-1 text-3xl font-bold">{peso(c.totalArs)}</div>
                <div className="text-[#9FB0D1]">Total a pagar</div>
                <div className="mt-2 text-lg font-semibold">{usd(c.totalUsd)}</div>
                <div className="text-[#9FB0D1]">Total a pagar</div>
                <div className="mt-1 text-[#9FB0D1]">•{c.last4}</div>
              </button>
            </div>
          ))}
        </section>

        <div className="mt-6 flex items-center justify-between text-[#9FB0D1] font-semibold">
          <div>Millas y promociones</div>
          <button className="text-[#6FA8FF]">Ver más</button>
        </div>
      </div>

      <BottomNav current="inicio" />
    </div>
  );
}

function CardDetail({ card, formatter, onBack, onPay }: { card: { id: "visa" | "mc"; brand: string; last4: string; totalArs: number; totalUsd: number; }; formatter: ReturnType<typeof useFormat>; onBack: () => void; onPay: () => void; }) {
  const { peso } = formatter;
  const disponible = 22_016_533.87;
  const limite = 15_500_000;

  return (
    <div className="absolute inset-0" style={{ color: COLORS.text }}>
      {/* App Bar */}
      <div className="px-5 py-3 flex items-center gap-3" style={{ background: COLORS.brandDarker }}>
        <button onClick={onBack} className="p-2 rounded-full hover:bg-white/5" aria-label="Volver">
          <BackIcon />
        </button>
        <div className="text-lg font-semibold">{card.brand} •{card.last4}</div>
        <div className="ml-auto flex items-center gap-4">
          <div className="text-[#6FA8FF] font-semibold">Pausar</div>
          <div className="text-[#6FA8FF] font-semibold">Ver datos</div>
        </div>
      </div>

      {/* Card mock */}
      <div className="px-5 mt-2">
        <div
          className="h-40 rounded-2xl p-4 flex items-end"
          style={{
            background:
              card.id === "visa" || card.id === "mc"
                ? "linear-gradient(135deg, #181818 60%, #444 100%)"
                : "linear-gradient(135deg,#1B1B1B,#2E2E2E)",
            boxShadow: "0 2px 16px 0 #0006"
          }}
        >
          <div className="text-white/80 tracking-widest text-lg">{card.last4 ? `**** **** **** ${card.last4}` : "5165 8501 0353 6544"}</div>
        </div>
      </div>

      {/* Info */}
      <div className="mx-5 mt-4 rounded-2xl p-5 space-y-3" style={{ background: COLORS.card }}>
        <div className="text-2xl font-bold">{peso(180_006.81)}<span className="block text-sm text-[#9FB0D1] font-normal">Consumo en pesos</span></div>
        <div className="text-2xl font-bold">US$ 0,00<span className="block text-sm text-[#9FB0D1] font-normal">Consumo en dólares</span></div>
        <div className="text-2xl font-bold">{peso(disponible)}<span className="block text-sm text-[#9FB0D1] font-normal">Disponible en 1 pago</span></div>
      </div>

      <div className="px-5 mt-4">
        <div className="text-[#9FB0D1]">Límite total</div>
        <div className="text-2xl font-bold">{peso(limite)}</div>
      </div>

      {/* Bottom actions */}
      <div className="absolute left-0 right-0 bottom-0 px-5 pb-5 pt-3" style={{ background: `linear-gradient(0deg, ${COLORS.brandDarker}, transparent)` }}>
        <div className="grid grid-cols-4 gap-2 text-sm">
          <ActionPill onClick={onPay}> Pagar tarjeta </ActionPill>
          <ActionPill outline> Consultar límites </ActionPill>
          <ActionPill outline> Financiar saldos </ActionPill>
          <ActionPill outline> Más </ActionPill>
        </div>
      </div>
    </div>
  );
}

function PayCard({ card, formatter, onBack }: { card: { id: "visa" | "mc"; brand: string; last4: string; totalArs: number; totalUsd: number; }; formatter: ReturnType<typeof useFormat>; onBack: () => void; }) {
  const { peso, usd } = formatter;
  const cerrar = new Date(2025, 7, 21); // 21 ago 2025
  const vencer = new Date(2025, 7, 31 + 1); // 01 sep 2025
  const fecha = (d: Date) => d.toLocaleDateString("es-AR", { day: "2-digit", month: "short", year: "numeric" });

  const [option, setOption] = useState<"ars" | "usd" | "both" | null>(null);

  return (
    <div className="absolute inset-0" style={{ color: COLORS.text }}>
      {/* App Bar */}
      <div className="px-5 py-3 flex items-center gap-3" style={{ background: COLORS.brandDarker }}>
        <button onClick={onBack} className="p-2 rounded-full hover:bg-white/5" aria-label="Volver">
          <BackIcon />
        </button>
        <div className="text-lg font-semibold">Pagar tarjeta</div>
      </div>

      <div className="px-5 pt-5 space-y-5">
        <div className="rounded-2xl p-5" style={{ background: COLORS.card }}>
          <div className="text-sm text-[#9FB0D1]">TARJETA A PAGAR</div>
          <div className="mt-1 text-lg font-semibold">{card.brand} •{card.last4}</div>
          <div className="mt-2 grid grid-cols-2 gap-6">
            <div>
              <div className="text-3xl font-bold">{peso(card.totalArs)}</div>
              <div className="text-[#9FB0D1]">Total en pesos</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{usd(card.totalUsd)}</div>
              <div className="text-[#9FB0D1]">Total en dólares</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-6 text-[15px]">
            <div>
              <div className="text-[#9FB0D1]">Fecha de cierre</div>
              <div className="font-semibold">{fecha(cerrar)}</div>
            </div>
            <div>
              <div className="text-[#9FB0D1]">Fecha de vencimiento</div>
              <div className="font-semibold">{fecha(vencer)}</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-5 space-y-4" style={{ background: COLORS.card }}>
          <div className="text-lg font-semibold">IMPORTE A PAGAR</div>
          <Radio label="En pesos" checked={option === "ars"} onChange={() => setOption("ars")} />
          <Radio label="En dólares" checked={option === "usd"} onChange={() => setOption("usd")} />
          <Radio label="En pesos y dólares" checked={option === "both"} onChange={() => setOption("both")} />
        </div>
          <LoanSuggestionCard />
      </div>

      <div className="absolute left-0 right-0 bottom-0 p-5">
        <button
          disabled={!option}
          className="w-full py-4 rounded-xl text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition"
          style={{ background: "white", color: COLORS.brand }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

/* ---------------- UI SUB-COMPONENTS ---------------- */

function TopStatusBar() {
  return (
    <div className="px-3 pt-2 flex items-center justify-between text-[13px]" style={{ color: "#A4B5D8" }}>
      <div>19:53</div>
      <div className="flex items-center gap-2">
        <span>📶</span>
        <span>📡</span>
        <span>🔋21%</span>
      </div>
    </div>
  );
}

function QuickAction({ icon, label }: { icon: React.ReactNode; label: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-4 text-center" style={{ background: COLORS.card, color: COLORS.text }}>
      <div className="mx-auto w-12 h-12 rounded-full flex items-center justify-center text-lg" style={{ background: "#0E2A58" }}>
        {icon}
      </div>
      <div className="mt-2 text-sm font-semibold text-[#9FB0D1] leading-tight">{label}</div>
    </div>
  );
}

function PromoCard() {
  return (
    <div className="mt-6 rounded-2xl p-6" style={{ background: COLORS.card, color: COLORS.text }}>
      <div className="text-2xl font-bold">Comprá dólares sin restricciones</div>
      <div className="text-[#9FB0D1] mt-1">BBVA te acompaña con las mejores opciones.</div>
    </div>
  );
}

function BottomNav({ current }: { current: "inicio" | "servicios" | "contratar" | "mensajes" | "ayuda" }) {
  const tabs: { key: typeof current; label: string; badge?: number }[] = [
    { key: "inicio", label: "Inicio" },
    { key: "servicios", label: "Servicios" },
    { key: "contratar", label: "Contratar" },
    { key: "mensajes", label: "Mensajes", badge: 125 },
    { key: "ayuda", label: "Ayuda" },
  ];
  return (
    <div className="absolute left-0 right-0 bottom-0 px-5 pb-3 pt-2 flex items-center justify-between" style={{ background: COLORS.brandDarker, color: COLORS.text }}>
      {tabs.map((t) => (
        <div key={t.key} className="relative text-center text-[12px]">
          <div className={`w-9 h-9 mx-auto rounded-full flex items-center justify-center ${current === t.key ? "bg-white text-black" : "bg-white/10"}`}>{t.label[0]}</div>
          <div className={`mt-1 ${current === t.key ? "text-white" : "text-[#9FB0D1]"}`}>{t.label}</div>
          {t.badge && (
            <div className="absolute -top-2 -right-1 text-[10px] px-2 py-0.5 rounded-full bg-red-500 text-white">{t.badge}</div>
          )}
        </div>
      ))}
    </div>
  );
}
function LoanSuggestionCard() {
  return (
    <div
      className="rounded-3xl p-6 md:p-7 shadow-xl border"
      style={{
        background:
          "radial-gradient(120% 120% at 0% 0%, #0e2a7a 0%, #071a54 60%, #06153f 100%)",
        borderColor: "rgba(255,255,255,.08)",
        color: "#E8F1FF",
      }}
    >
      <h3 className="text-2xl md:text-[26px] font-extrabold leading-tight">
        No te estreses mas con tus tarjetas
      </h3>

      <p className="mt-4 text-[15px] leading-6 opacity-90">
        Te sugerimos sacar un{" "}
        <strong>préstamo renovador</strong> para{" "}
        <strong>ordenar </strong> tus finanzas y
        bajar el costo total.
      </p>

      <button
        className="mt-0 w-full rounded-3xl px-6 py-5 font-semibold tracking-wide"
        style={{
          color: "#9ADAE8",
          border: "1.5px solid #9ADAE8",
          background:
            "linear-gradient(180deg, rgba(154,218,232,0.05), rgba(154,218,232,0.0))",
        }}
        onClick={() => alert("Simular préstamo renovador")}
      >
        SOLICITA TU PRÉSTAMO
      </button>
    </div>
  );
}
function ActionPill({ children, outline, onClick }: { children: React.ReactNode; outline?: boolean; onClick?: () => void }) {
  return (
    <div
      className={`px-3 py-2 rounded-full text-center cursor-pointer transition active:scale-[0.98] ${outline ? "border border-white/20 text-[#CFE0FF]" : "bg-white text-black"}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

function Radio({ label, checked, onChange }: { label: string; checked?: boolean; onChange?: () => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <span className={`w-5 h-5 rounded-full inline-flex items-center justify-center ${checked ? "bg-white" : "border border-white/50"}`}>
        {checked && <span className="w-2.5 h-2.5 rounded-full bg-black" />}
      </span>
      <span className="text-[15px]">{label}</span>
      <input type="radio" className="hidden" checked={!!checked} onChange={onChange} />
    </label>
  );
}

function ProgressBar() {
  return (
    <div className="w-64 h-2 rounded-full overflow-hidden" style={{ background: "#0E2A58" }}>
      <div className="h-full animate-[load_1.3s_ease_infinite]" style={{ background: "white", width: "45%" }} />
      <style>{`@keyframes load { 0%{transform:translateX(-100%)} 100%{transform:translateX(220%)} }`}</style>
    </div>
  );
}

function Spinner() {
  return (
    <div className="w-14 h-14 border-4 rounded-full animate-spin" style={{ borderColor: "#2B74FF", borderTopColor: "transparent" }} />
  );
}

/* ------------ Icons (simple inline) ------------- */
function MenuIcon() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>); }
function LockIcon() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 10V7a4 4 0 118 0v3" stroke="currentColor" strokeWidth="2"/></svg>); }
function QrIcon() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 6v-6h6" stroke="currentColor" strokeWidth="2"/></svg>); }
function PinIcon() { return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s7-4.5 7-11A7 7 0 105 11c0 6.5 7 11 7 11z" stroke="currentColor" strokeWidth="2"/></svg>); }
function EyeIcon({ filled=false }: { filled?: boolean }) { return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="3" {...(filled?{fill:"currentColor"}:{})} /></svg>); }
function BackIcon() { return (<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>); }
