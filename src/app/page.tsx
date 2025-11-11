"use client";

import { useEffect, useMemo, useState } from "react";

type ClientProfile = {
  id: string;
  name: string;
  dogName: string;
  plan: "Básico" | "Avançado" | "Premium";
  nextSession: string;
  status: "Ativo" | "Em pausa";
};

type MediaItem = {
  id: string;
  title: string;
  type: "foto" | "vídeo";
  url: string;
  notes?: string;
  createdAt: string;
};

type Notification = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
};

type PaymentReceipt = {
  id: string;
  clientName: string;
  dogName: string;
  amount: number;
  status: "Pago" | "Pendente";
  reference: string;
  issuedAt: string;
};

const PASSWORD = "adalbertoDogs@2024";

const neonButtonBase =
  "rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slateBg";

const CTA_BUTTONS = [
  {
    id: "share-photo",
    label: "Compartilhar Foto",
    glow: "shadow-glow bg-gradient-to-r from-neonBlue to-blue-500 hover:scale-105"
  },
  {
    id: "share-video",
    label: "Enviar Vídeo",
    glow: "shadow-[0_0_25px_rgba(255,122,31,0.4)] bg-gradient-to-r from-neonOrange to-amber-400 hover:scale-105"
  },
  {
    id: "notify",
    label: "Notificar Cliente",
    glow: "shadow-[0_0_25px_rgba(31,117,255,0.35)] bg-slate-900 border border-neonBlue hover:scale-105"
  },
  {
    id: "new-session",
    label: "Registrar Treino",
    glow: "shadow-[0_0_20px_rgba(255,122,31,0.35)] bg-slate-900 border border-neonOrange hover:scale-105"
  }
];

const demoClients: ClientProfile[] = [
  {
    id: "c1",
    name: "Carla Mendes",
    dogName: "Thor",
    plan: "Premium",
    nextSession: "25/04/2024",
    status: "Ativo"
  },
  {
    id: "c2",
    name: "Eduardo Silva",
    dogName: "Luna",
    plan: "Avançado",
    nextSession: "28/04/2024",
    status: "Ativo"
  }
];

const demoMedia: MediaItem[] = [
  {
    id: "m1",
    title: "Treino de obediência - Thor",
    type: "vídeo",
    url: "https://videos.adalbertoalves.com/thor-2404",
    notes: "Aplicação do comando senta + fica com alta resposta.",
    createdAt: "2024-04-18T15:30:00"
  },
  {
    id: "m2",
    title: "Desafio na praça - Luna",
    type: "foto",
    url: "https://fotos.adalbertoalves.com/luna-desafio",
    notes: "Exposição ao ambiente urbano com ótimo controle.",
    createdAt: "2024-04-17T10:05:00"
  }
];

const demoNotifications: Notification[] = [
  {
    id: "n1",
    title: "Nova sessão agendada",
    message: "Thor tem sessão extra marcada para 30/04 às 17h.",
    createdAt: "2024-04-18T10:02:00"
  },
  {
    id: "n2",
    title: "Envie reforço positivo",
    message: "Lembre-se de registrar o reforço positivo para Luna após o treino de amanhã.",
    createdAt: "2024-04-17T22:15:00"
  }
];

const demoReceipts: PaymentReceipt[] = [
  {
    id: "p1",
    clientName: "Carla Mendes",
    dogName: "Thor",
    amount: 420,
    status: "Pago",
    reference: "TREINO-420-APR24",
    issuedAt: "2024-04-10T12:45:00"
  }
];

function formatDate(dateISO: string) {
  return new Date(dateISO).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

export default function Home() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [clients, setClients] = useState<ClientProfile[]>(demoClients);
  const [media, setMedia] = useState<MediaItem[]>(demoMedia);
  const [notifications, setNotifications] = useState<Notification[]>(demoNotifications);
  const [receipts, setReceipts] = useState<PaymentReceipt[]>(demoReceipts);
  const [filter, setFilter] = useState<"todos" | "foto" | "vídeo">("todos");

  const filteredMedia = useMemo(() => {
    if (filter === "todos") return media;
    return media.filter((item) => item.type === filter);
  }, [media, filter]);

  useEffect(() => {
    const savedAuth = window.sessionStorage.getItem("adalberto-auth");
    const storedClients = window.localStorage.getItem("adalberto-clients");
    const storedMedia = window.localStorage.getItem("adalberto-media");
    const storedNotifications = window.localStorage.getItem("adalberto-notifications");
    const storedReceipts = window.localStorage.getItem("adalberto-receipts");

    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }

    if (storedClients) setClients(JSON.parse(storedClients));
    if (storedMedia) setMedia(JSON.parse(storedMedia));
    if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
    if (storedReceipts) setReceipts(JSON.parse(storedReceipts));
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      window.localStorage.setItem("adalberto-clients", JSON.stringify(clients));
      window.localStorage.setItem("adalberto-media", JSON.stringify(media));
      window.localStorage.setItem("adalberto-notifications", JSON.stringify(notifications));
      window.localStorage.setItem("adalberto-receipts", JSON.stringify(receipts));
    }
  }, [clients, media, notifications, receipts, isAuthenticated]);

  const handleLogin = () => {
    if (password.trim() === PASSWORD) {
      setIsAuthenticated(true);
      window.sessionStorage.setItem("adalberto-auth", "true");
      setLoginError("");
    } else {
      setLoginError("Senha incorreta. Tente novamente.");
    }
  };

  const addClient = (client: Omit<ClientProfile, "id">) => {
    const newClient: ClientProfile = { ...client, id: crypto.randomUUID() };
    setClients((prev) => [newClient, ...prev]);
    setNotifications((prev) => [
      {
        id: crypto.randomUUID(),
        title: "Novo cliente cadastrado",
        message: `${client.name} e ${client.dogName} agora estão no programa ${client.plan}.`,
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
  };

  const addMedia = (item: Omit<MediaItem, "id" | "createdAt">) => {
    const newItem: MediaItem = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setMedia((prev) => [newItem, ...prev]);
  };

  const addReceipt = (receipt: Omit<PaymentReceipt, "id" | "issuedAt" | "status"> & { status?: PaymentReceipt["status"] }) => {
    const newReceipt: PaymentReceipt = {
      ...receipt,
      status: receipt.status ?? "Pago",
      id: crypto.randomUUID(),
      issuedAt: new Date().toISOString()
    };
    setReceipts((prev) => [newReceipt, ...prev]);
  };

  const addNotification = (notification: Omit<Notification, "id" | "createdAt">) => {
    const newNotification: Notification = {
      ...notification,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };
    setNotifications((prev) => [newNotification, ...prev]);
  };

  if (!isAuthenticated) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/70 p-10 backdrop-blur-xl shadow-[0_0_35px_rgba(31,117,255,0.25)]">
          <header className="flex items-center gap-4 border-b border-white/10 pb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-neonBlue bg-slate-800/70 text-2xl font-bold text-neonBlue shadow-inner shadow-neonBlue/30">
              AA
            </div>
            <div>
              <p className="text-lg uppercase tracking-[0.4em] text-neonOrange">Acesso Restrito</p>
              <h1 className="text-3xl font-bold text-white">Adalberto Alves</h1>
              <h2 className="text-sm uppercase text-white/70">Personal Dog Training</h2>
            </div>
          </header>

          <section className="mt-8 space-y-6 text-white/80">
            <p className="text-sm leading-relaxed">
              Entre com a senha fornecida por Adalberto Alves para visualizar treinos, fotos, vídeos, notificações e comprovantes de pagamento do seu cão.
            </p>

            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wide text-white/60">Senha de acesso</label>
              <input
                type="password"
                className="w-full rounded-xl border border-white/10 bg-slate-800/70 px-4 py-3 text-white outline-none ring-neonBlue/40 transition focus:border-neonBlue focus:ring-4"
                placeholder="Digite a senha"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleLogin();
                  }
                }}
              />
            </div>

            {loginError ? <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{loginError}</p> : null}

            <button className={`${neonButtonBase} shadow-[0_0_30px_rgba(31,117,255,0.45)] bg-gradient-to-r from-neonBlue to-blue-500`} onClick={handleLogin}>
              Entrar no painel
            </button>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-10 pb-16">
      <section className="rounded-b-[60px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 shadow-[0_0_60px_rgba(31,117,255,0.35)] lg:p-12">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-6">
            <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border-4 border-neonBlue bg-slate-800/80 shadow-[0_0_35px_rgba(31,117,255,0.5)]">
              <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/20 via-transparent to-neonOrange/30" />
              <span className="relative text-4xl font-black uppercase text-white">AA</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.75em] text-neonOrange">Adestrador Profissional</p>
              <h1 className="text-4xl font-bold text-white">Adalberto Alves</h1>
              <h2 className="text-lg uppercase text-white/70">Personal Dog Training</h2>
            </div>
          </div>

          <div className="grid w-full max-w-xl grid-cols-2 gap-4">
            {CTA_BUTTONS.map((button) => (
              <button
                key={button.id}
                className={`${neonButtonBase} ${button.glow}`}
                onClick={() => {
                  if (button.id === "share-photo") {
                    addMedia({
                      title: "Nova foto compartilhada",
                      type: "foto",
                      url: "https://adalbertoalves.com/fotos/nova",
                      notes: "Compartilhamento rápido realizado pelo painel."
                    });
                    addNotification({
                      title: "Foto enviada",
                      message: "Uma nova foto foi adicionada à galeria para todos os clientes autorizados."
                    });
                  }

                  if (button.id === "share-video") {
                    addMedia({
                      title: "Vídeo compartilhado com clientes",
                      type: "vídeo",
                      url: "https://adalbertoalves.com/videos/nova-sessao",
                      notes: "Vídeo automático com highlights do dia."
                    });
                    addNotification({
                      title: "Vídeo disponível",
                      message: "Um novo vídeo já está pronto para visualização."
                    });
                  }

                  if (button.id === "notify") {
                    addNotification({
                      title: "Notificação rápida",
                      message: "Clientes foram avisados sobre atividades recentes e novidades do treinamento."
                    });
                  }

                  if (button.id === "new-session") {
                    addNotification({
                      title: "Sessão registrada",
                      message: "A última sessão foi adicionada ao histórico e clientes podem verificar no app."
                    });
                  }
                }}
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_0_30px_rgba(31,117,255,0.25)] lg:col-span-2">
            <header className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Galeria de fotos e vídeos</h3>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 p-1">
                {(["todos", "foto", "vídeo"] as const).map((option) => (
                  <button
                    key={option}
                    className={`rounded-full px-3 py-1 text-xs uppercase transition ${filter === option ? "bg-neonBlue text-white shadow-glow" : "text-white/60 hover:text-white"}`}
                    onClick={() => setFilter(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </header>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {filteredMedia.map((item) => (
                <article key={item.id} className="group rounded-2xl border border-white/10 bg-slate-900/80 p-4 transition hover:shadow-[0_0_25px_rgba(31,117,255,0.25)]">
                  <header className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-xs uppercase ${item.type === "vídeo" ? "bg-neonOrange/20 text-neonOrange" : "bg-neonBlue/20 text-neonBlue"}`}>
                      {item.type}
                    </span>
                    <time className="text-xs text-white/60">{formatDate(item.createdAt)}</time>
                  </header>
                  <h4 className="mt-3 text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm text-white/70">{item.notes}</p>
                  <a className="mt-4 inline-flex items-center text-sm font-semibold text-neonBlue" href={item.url} target="_blank" rel="noreferrer">
                    Visualizar
                    <span className="ml-2 inline-block text-lg">↗</span>
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4">
              <h4 className="text-sm font-semibold uppercase text-white/70">Adicionar rápido</h4>
              <QuickMediaForm onSubmit={addMedia} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-xl font-semibold text-white">Comprovante rápido</h3>
              <p className="mt-2 text-sm text-white/70">Envie um comprovante de pagamento simplificado para clientes.</p>
              <QuickReceiptForm onSubmit={addReceipt} />
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-xl font-semibold text-white">Notificação expressa</h3>
              <p className="mt-2 text-sm text-white/70">Escreva uma mensagem rápida para informar clientes sobre novidades.</p>
              <QuickNotificationForm onSubmit={addNotification} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-[0_0_30px_rgba(255,122,31,0.25)]">
            <header className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">Gerenciamento de clientes</h3>
                <p className="text-sm text-white/60">Cadastre novos clientes, planos e status de sessões.</p>
              </div>
              <span className="rounded-full border border-neonOrange/60 px-3 py-1 text-xs uppercase text-neonOrange">{clients.length} clientes ativos</span>
            </header>
            <ClientForm onSubmit={addClient} />
            <div className="mt-6 space-y-4">
              {clients.map((client) => (
                <article key={client.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{client.name}</h4>
                      <p className="text-sm text-white/60">Tutor de {client.dogName}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs uppercase">
                      <span className="rounded-full border border-neonBlue/60 px-3 py-1 text-neonBlue">{client.plan}</span>
                      <span className={`rounded-full border px-3 py-1 ${client.status === "Ativo" ? "border-emerald-400 text-emerald-300" : "border-yellow-400 text-yellow-200"}`}>
                        {client.status}
                      </span>
                    </div>
                  </header>
                  <footer className="mt-3 flex items-center justify-between text-sm text-white/60">
                    <span>Próxima sessão: {client.nextSession}</span>
                    <button
                      className="text-neonBlue hover:text-white"
                      onClick={() =>
                        setClients((prev) =>
                          prev.map((item) =>
                            item.id === client.id
                              ? { ...item, status: item.status === "Ativo" ? "Em pausa" : "Ativo" }
                              : item
                          )
                        )
                      }
                    >
                      Alternar status
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <h3 className="text-xl font-semibold text-white">Notificações</h3>
            <div className="mt-4 space-y-4">
              {notifications.map((notification) => (
                <article key={notification.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <header className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-white">{notification.title}</h4>
                    <time className="text-xs text-white/60">{formatDate(notification.createdAt)}</time>
                  </header>
                  <p className="mt-2 text-sm text-white/70">{notification.message}</p>
                  <button
                    className="mt-3 text-xs uppercase text-neonBlue hover:text-white"
                    onClick={() =>
                      setNotifications((prev) => prev.filter((item) => item.id !== notification.id))
                    }
                  >
                    Marcar como lida
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <h4 className="text-sm font-semibold uppercase text-white/70">Histórico de comprovantes</h4>
              <div className="mt-4 space-y-3">
                {receipts.map((receipt) => (
                  <article key={receipt.id} className="rounded-xl border border-white/10 bg-slate-900/90 p-3">
                    <header className="flex items-center justify-between text-sm text-white">
                      <span>{receipt.clientName}</span>
                      <span>{formatDate(receipt.issuedAt)}</span>
                    </header>
                    <div className="mt-2 flex items-center justify-between text-xs text-white/70">
                      <span>
                        Cão: <strong className="text-white">{receipt.dogName}</strong>
                      </span>
                      <span>
                        Valor:{" "}
                        <strong className="text-neonOrange">
                          {receipt.amount.toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL"
                          })}
                        </strong>
                      </span>
                    </div>
                    <footer className="mt-2 flex items-center justify-between text-xs uppercase tracking-wide">
                      <span className="rounded-full border border-neonBlue/50 px-2 py-1 text-neonBlue">{receipt.reference}</span>
                      <span className={`rounded-full px-2 py-1 ${receipt.status === "Pago" ? "bg-emerald-500/20 text-emerald-200" : "bg-yellow-500/20 text-yellow-100"}`}>
                        {receipt.status}
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function QuickMediaForm({
  onSubmit
}: {
  onSubmit: (item: Omit<MediaItem, "id" | "createdAt">) => void;
}) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"foto" | "vídeo">("foto");
  const [url, setUrl] = useState("");
  const [notes, setNotes] = useState("");

  const reset = () => {
    setTitle("");
    setUrl("");
    setNotes("");
    setType("foto");
  };

  return (
    <form
      className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ title, type, url, notes });
        reset();
      }}
    >
      <label className="space-y-1 text-xs uppercase tracking-wide text-white/60">
        Título
        <input
          required
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
          placeholder="Ex: Treino do Max"
        />
      </label>
      <label className="space-y-1 text-xs uppercase tracking-wide text-white/60">
        Link
        <input
          required
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
          placeholder="https://"
        />
      </label>
      <label className="space-y-1 text-xs uppercase tracking-wide text-white/60">
        Tipo
        <select
          value={type}
          onChange={(event) => setType(event.target.value as "foto" | "vídeo")}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
        >
          <option value="foto">Foto</option>
          <option value="vídeo">Vídeo</option>
        </select>
      </label>
      <label className="space-y-1 text-xs uppercase tracking-wide text-white/60 md:col-span-2">
        Observações
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={2}
          className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
          placeholder="Detalhes sobre a sessão, comportamento e conquistas."
        />
      </label>
      <div className="md:col-span-2 flex justify-end">
        <button type="submit" className={`${neonButtonBase} bg-gradient-to-r from-neonOrange to-orange-500 shadow-[0_0_25px_rgba(255,122,31,0.35)]`}>
          Enviar mídia
        </button>
      </div>
    </form>
  );
}

function QuickReceiptForm({
  onSubmit
}: {
  onSubmit: (receipt: Omit<PaymentReceipt, "id" | "issuedAt" | "status"> & { status?: PaymentReceipt["status"] }) => void;
}) {
  const [clientName, setClientName] = useState("");
  const [dogName, setDogName] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [status, setStatus] = useState<PaymentReceipt["status"]>("Pago");

  const reset = () => {
    setClientName("");
    setDogName("");
    setAmount("");
    setReference("");
    setStatus("Pago");
  };

  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({
          clientName,
          dogName,
          amount: Number(amount),
          reference,
          status
        });
        reset();
      }}
    >
      <input
        required
        value={clientName}
        onChange={(event) => setClientName(event.target.value)}
        placeholder="Nome do cliente"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <input
        required
        value={dogName}
        onChange={(event) => setDogName(event.target.value)}
        placeholder="Nome do cão"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <input
        required
        value={amount}
        onChange={(event) => setAmount(event.target.value.replace(/[^\d.,]/g, ""))}
        placeholder="Valor (R$)"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
      />
      <input
        required
        value={reference}
        onChange={(event) => setReference(event.target.value)}
        placeholder="Referência"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <select
        value={status}
        onChange={(event) => setStatus(event.target.value as PaymentReceipt["status"])}
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
      >
        <option value="Pago">Pago</option>
        <option value="Pendente">Pendente</option>
      </select>
      <button type="submit" className={`${neonButtonBase} w-full bg-gradient-to-r from-neonBlue to-blue-500 shadow-[0_0_25px_rgba(31,117,255,0.35)]`}>
        Gerar comprovante
      </button>
    </form>
  );
}

function QuickNotificationForm({ onSubmit }: { onSubmit: (notification: Omit<Notification, "id" | "createdAt">) => void }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  const reset = () => {
    setTitle("");
    setMessage("");
  };

  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ title, message });
        reset();
      }}
    >
      <input
        required
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Título da notificação"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <textarea
        required
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        rows={3}
        placeholder="Mensagem para o cliente"
        className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
      />
      <button type="submit" className={`${neonButtonBase} w-full bg-gradient-to-r from-neonOrange to-orange-500 shadow-[0_0_25px_rgba(255,122,31,0.35)]`}>
        Enviar notificação
      </button>
    </form>
  );
}

function ClientForm({ onSubmit }: { onSubmit: (client: Omit<ClientProfile, "id">) => void }) {
  const [name, setName] = useState("");
  const [dogName, setDogName] = useState("");
  const [plan, setPlan] = useState<ClientProfile["plan"]>("Básico");
  const [status, setStatus] = useState<ClientProfile["status"]>("Ativo");
  const [nextSessionInput, setNextSessionInput] = useState("");

  const reset = () => {
    setName("");
    setDogName("");
    setPlan("Básico");
    setStatus("Ativo");
    setNextSessionInput("");
  };

  return (
    <form
      className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({
          name,
          dogName,
          plan,
          status,
          nextSession: nextSessionInput
            ? (() => {
                const [year, month, day] = nextSessionInput.split("-");
                return `${day}/${month}/${year}`;
              })()
            : "Sem data definida"
        });
        reset();
      }}
    >
      <input
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Nome do cliente"
        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <input
        required
        value={dogName}
        onChange={(event) => setDogName(event.target.value)}
        placeholder="Nome do cão"
        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      />
      <select
        value={plan}
        onChange={(event) => setPlan(event.target.value as ClientProfile["plan"])}
        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
      >
        <option value="Básico">Plano Básico</option>
        <option value="Avançado">Plano Avançado</option>
        <option value="Premium">Plano Premium</option>
      </select>
      <select
        value={status}
        onChange={(event) => setStatus(event.target.value as ClientProfile["status"])}
        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none transition focus:border-neonBlue focus:ring-4 focus:ring-neonBlue/40"
      >
        <option value="Ativo">Cliente Ativo</option>
        <option value="Em pausa">Em Pausa</option>
      </select>
      <input
        type="date"
        value={nextSessionInput}
        onChange={(event) => setNextSessionInput(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-white outline-none transition focus:border-neonOrange focus:ring-4 focus:ring-neonOrange/40"
      />
      <div className="md:col-span-2 flex justify-end">
        <button type="submit" className={`${neonButtonBase} bg-gradient-to-r from-neonBlue to-neonOrange shadow-[0_0_25px_rgba(31,117,255,0.35)]`}>
          Salvar cliente
        </button>
      </div>
    </form>
  );
}
