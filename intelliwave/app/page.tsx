import Link from "next/link";

export default function Home() {
  const currentYear = new Date().getFullYear();
  const services = [
    {
      title: "Chatbots sur mesure",
      description:
        "Assistants conversationnels formés sur vos données, capables de comprendre le contexte métier et de répondre en temps réel.",
      pillar: "Expérience client augmentée",
    },
    {
      title: "Automatisations n8n",
      description:
        "Workflows visuels qui orchestrent vos outils SaaS, CRM et bases de connaissances pour exécuter des actions sans friction.",
      pillar: "Efficacité opérationnelle",
    },
    {
      title: "Gouvernance & monitoring",
      description:
        "Suivi des performances, garde-fous et dashboards pour garder la main sur vos IA et automatisations.",
      pillar: "Fiabilité & conformité",
    },
  ];

  const process = [
    {
      title: "1. Analyse immersive",
      body:
        "Cartographie de vos scénarios métiers, identification des points de friction et des opportunités d&apos;automatisation.",
    },
    {
      title: "2. Atelier blueprint",
      body: "Conception du flux conversationnel, règles métier, sources de vérité et architecture n8n rapide à déployer.",
    },
    {
      title: "3. Production pilotée",
      body:
        "Développement, fine-tuning et intégration progressive avec vos équipes dans un cycle d&apos;amélioration continue.",
    },
    {
      title: "4. Suivi proactif",
      body:
        "Monitoring des KPIs, optimisation permanente et nouveaux scénarios pour étendre l&apos;impact sans multiplier la charge.",
    },
  ];

  const faqs = [
    {
      q: "Combien de temps faut-il pour lancer un chatbot opérationnel ?",
      a: "Nos MVP conversationnels sont généralement en production en 3 à 4 semaines, avec un socle n8n déjà prêt à évoluer.",
    },
    {
      q: "Travaillez-vous avec nos données internes ?",
      a: "Oui, nous connectons n8n à vos bases (Notion, Airtable, CRM, data warehouse) et mettons en place les garde-fous nécessaires.",
    },
    {
      q: "Pouvez-vous reprendre un projet existant ?",
      a:
        "Absolument. Nous réalisons un audit rapide, sécurisons vos workflows et proposons un plan de montée en puissance de l&apos;expérience.",
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-[-10%] mx-auto h-[500px] w-[500px] rounded-full bg-gradient-to-br from-iw-blue/40 via-transparent to-transparent blur-3xl" />
        <div className="absolute left-[-20%] top-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-iw-purple/30 via-transparent to-transparent blur-3xl" />
        <div className="absolute right-[-15%] top-1/2 h-[420px] w-[420px] rounded-full bg-gradient-to-bl from-rose-500/25 via-transparent to-transparent blur-3xl" />
      </div>
      <header className="relative">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 pt-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-white/5 shadow-glow ring-1 ring-white/10">
              <svg
                className="size-6 text-iw-blue"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 8.5C4 5.46243 6.46243 3 9.5 3H14.5C17.5376 3 20 5.46243 20 8.5V15.5C20 18.5376 17.5376 21 14.5 21H9.5C6.46243 21 4 18.5376 4 15.5V8.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M8.75 12C8.75 10.2051 10.2051 8.75 12 8.75C13.7949 8.75 15.25 10.2051 15.25 12C15.25 13.7949 13.7949 15.25 12 15.25"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <path
                  d="M12 6V7"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-white/60">
                Intelliwave
              </p>
              <p className="text-sm text-white/50">
                Agence d&apos;automatisation AI & n8n
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
            <a href="#process" className="hover:text-white transition">
              Méthode
            </a>
            <a href="#cas-client" className="hover:text-white transition">
              Cas client
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
            <a
              href="mailto:bonjour@intelliwave.ai"
              className="rounded-full bg-white text-slate-900 px-4 py-2 text-sm font-semibold shadow-lg shadow-iw-purple/20"
            >
              Discutons
            </a>
          </div>
        </nav>
        <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 pb-24 pt-20 text-center md:pt-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/60 backdrop-blur">
            Automatisation pilotée par l&apos;intelligence
          </span>
          <h1 className="text-balance text-4xl font-semibold leading-tight md:text-6xl">
            Des chatbots sur mesure qui ouvrent un nouveau canal de croissance
            pour vos équipes.
          </h1>
          <p className="max-w-2xl text-pretty text-base text-white/70 md:text-lg">
            Intelliwave combine la puissance de l&apos;IA générative et la
            souplesse de n8n pour automatiser vos conversations clients, vos
            processus internes et vos données en un écosystème unifié.
          </p>
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-iw-blue to-iw-purple px-8 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Planifier un diagnostic express
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path
                  d="M12 5L19 12L12 19"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white"
            >
              Explorer nos offres
            </Link>
          </div>
          <div className="grid w-full gap-6 rounded-3xl border border-white/5 bg-white/5 p-8 text-left shadow-2xl shadow-black/30 backdrop-blur-lg md:grid-cols-3">
            <div>
              <p className="text-4xl font-semibold text-white">-35%</p>
              <p className="mt-2 text-sm text-white/60">
                de temps de traitement moyen sur les tickets support automatisés
                par nos bots spécialisés.
              </p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-white">+42%</p>
              <p className="mt-2 text-sm text-white/60">
                de conversion moyenne sur les leads qualifiés grâce à nos
                scénarios hybrides humain + IA.
              </p>
            </div>
            <div>
              <p className="text-4xl font-semibold text-white">24/7</p>
              <p className="mt-2 text-sm text-white/60">
                Disponibilité conversationnelle multi-canal avec escalade
                instantanée vers vos équipes.
              </p>
            </div>
          </div>
        </section>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24">
        <section id="services" className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-iw-blue">
              Nos expertises
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Une boîte à outils complète pour automatiser l&apos;expérience
              client et les opérations.
            </h2>
            <p className="text-base text-white/70 md:max-w-2xl">
              De la conception stratégique à la mise en production, nous vous
              accompagnons pour bâtir des systèmes conversationnels qui
              comprennent vos clients, déclenchent les bonnes actions et se
              connectent à votre stack.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg transition hover:border-white/20 hover:bg-white/10"
              >
                <div className="absolute right-4 top-4 text-sm uppercase tracking-[0.2em] text-white/30">
                  {service.pillar}
                </div>
                <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-iw-purple/30 to-iw-blue/30 text-iw-blue">
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.5 4H8.5C6.01472 4 4 6.01472 4 8.5V15.5C4 17.9853 6.01472 20 8.5 20H15.5C17.9853 20 20 17.9853 20 15.5V8.5C20 6.01472 17.9853 4 15.5 4Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="M12 8V12L14.5 14.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {service.description}
                </p>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-white/40">
                  Intelliwave
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/5 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-10 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-14">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                Automatisations orchestrées
              </span>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Votre stack n8n orchestrée avec précision
              </h2>
              <p className="text-base text-white/70">
                Nous bâtissons des workflows scalables qui orchestrent vos
                outils SaaS, déclenchent les actions clés après chaque
                conversation et gardent une trace claire des décisions prises par
                l&apos;IA.
              </p>
              <ul className="grid gap-3 text-sm text-white/70 md:grid-cols-2">
                <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  ⚡ Synchronisation CRM / helpdesk en temps réel
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  🧠 RAG et accès sécurisé à vos bases de connaissances
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  🤝 Handover fluide vers vos équipes expertes
                </li>
                <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  📊 Tableaux de bord décisionnels & alertes proactives
                </li>
              </ul>
            </div>
            <div className="relative rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-iw-purple/30">
              <div className="absolute -top-10 right-10 hidden size-20 items-center justify-center rounded-full bg-gradient-to-r from-iw-blue to-iw-purple text-lg font-bold text-white shadow-lg shadow-iw-blue/40 md:flex">
                n8n
              </div>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-white/30">
                  Stack de référence
                </p>
                <div className="space-y-3">
                  {[
                    "n8n orchestrator",
                    "OpenAI / Anthropic / Mistral",
                    "Supabase & Vector DB",
                    "Slack, Teams, WhatsApp, Webchat",
                    "HubSpot, Pipedrive, Salesforce",
                  ].map((tool) => (
                    <div
                      key={tool}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
                    >
                      <span>{tool}</span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs tracking-widest text-white/60">
                        Connecté
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="space-y-10">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-iw-blue">
              Notre méthode
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Une approche incrémentale qui sécurise chaque étape du déploiement.
            </h2>
            <p className="text-base text-white/70 md:max-w-3xl">
              Nous alignons business, data et opérations pour délivrer des
              résultats tangibles rapidement, tout en construisant une base
              robuste capable de scaler avec votre organisation.
            </p>
          </div>
          <ol className="grid gap-6 md:grid-cols-2">
            {process.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-white/20"
              >
                <div className="absolute -top-5 left-6 flex size-10 items-center justify-center rounded-2xl bg-gradient-to-r from-iw-purple to-iw-blue text-sm font-semibold shadow-lg shadow-iw-blue/40">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-sm text-white/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="cas-client"
          className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-black/30 backdrop-blur md:grid-cols-[1.2fr_1fr] md:p-12"
        >
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
              Cas client
            </span>
            <h2 className="text-3xl font-semibold">
              Éditeur SaaS B2B — 75% des tickets support résolus automatiquement
            </h2>
            <p className="text-base text-white/70">
              Nous avons connecté leur base de connaissances Notion, leur CRM
              HubSpot et leur outil de ticketing à un chatbot mu par l&apos;IA.
              n8n orchestre les escalades, les mises à jour de deal et
              l&apos;enrichissement des contacts.
            </p>
            <ul className="grid gap-3 text-sm text-white/80">
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
                <span className="text-lg text-iw-blue">▲</span>
                +22% de CSAT sur le trimestre de lancement
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
                <span className="text-lg text-iw-blue">⏱</span>
                4 minutes de réponse moyenne versus 1h12 auparavant
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
                <span className="text-lg text-iw-blue">📉</span>
                60 heures économisées chaque mois côté support
              </li>
            </ul>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h3 className="text-xl font-semibold">Stack connectée</h3>
            <div className="grid gap-3 text-sm text-white/70">
              {[
                "Chatbot web & Slack",
                "Notion + Base vectorielle",
                "HubSpot CRM & deals",
                "n8n orchestrator",
                "Alertes Slack et email",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span>{item}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-iw-blue">
                    Intelliwave
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
              « Intelliwave a transformé notre support. Nous avons accéléré nos
              cycles de vente sans alourdir nos équipes. »
              <p className="mt-3 text-xs text-emerald-200/80">
                — Clara M., VP Customer Experience
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1fr_1.1fr] md:p-14">
          <div className="space-y-6">
            <span className="text-sm uppercase tracking-[0.3em] text-iw-blue">
              Témoignages
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Des équipes produit, support et sales alignées autour d&apos;un
              même copilote.
            </h2>
            <p className="text-base text-white/70">
              Nous formons vos collaborateurs, documentons la prise en main et
              restons à vos côtés pour garantir la résilience de vos
              automatisations.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                quote:
                  "L’équipe Intelliwave a conçu un bot qui comprend nos règles métier complexes. Résultat : nos commerciaux reçoivent des leads ultra qualifiés.",
                author: "Alexandre • Directeur Commercial",
              },
              {
                quote:
                  "Le monitoring proposé nous permet d’éviter les dérives. Chaque conversation clé est auditée et reliée à nos indicateurs.",
                author: "Sonia • Head of Customer Care",
              },
              {
                quote:
                  "Ils ont connecté n8n à nos micro-services sans bouleverser notre architecture. On gagne en efficacité sans perdre en contrôle.",
                author: "Julien • CTO",
              },
              {
                quote:
                  "L’équipe maîtrise autant la stratégie que la mise en production. On avance vite et bien, avec un ROI mesurable.",
                author: "Mélanie • Operations Manager",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.author}
                className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-sm text-white/80 shadow-lg shadow-black/30"
              >
                <p className="leading-relaxed">“{testimonial.quote}”</p>
                <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                  {testimonial.author}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          id="faq"
          className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl md:grid-cols-[1fr_1fr] md:p-14"
        >
          <div className="space-y-6">
            <span className="text-sm uppercase tracking-[0.3em] text-iw-blue">
              FAQ
            </span>
            <h2 className="text-3xl font-semibold md:text-4xl">
              Les questions que l&apos;on nous pose le plus.
            </h2>
            <p className="text-base text-white/70">
              Chaque projet est unique. Nous avons néanmoins synthétisé les
              réponses aux interrogations les plus courantes pour accélérer la
              prise de décision.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-5 text-sm text-white/80 transition hover:border-white/20"
              >
                <summary className="cursor-pointer list-none text-base font-semibold text-white">
                  <div className="flex items-center justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="text-xl text-iw-blue transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="relative border-t border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-iw-blue/40 to-iw-purple/30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                Parlons-en
              </span>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Prêts à déployer votre prochain copilote conversationnel ?
              </h2>
              <p className="text-base text-white/70">
                Nous proposons un diagnostic offert de 30 minutes pour explorer
                vos cas d&apos;usage, prioriser les quick wins et définir une
                trajectoire claire.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur">
              <form
                action="https://formsubmit.co/bonjour@intelliwave.ai"
                method="POST"
                className="space-y-4"
              >
                <input type="hidden" name="_captcha" value="false" />
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/40">
                    Prénom & Nom
                  </label>
                  <input
                    name="name"
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-iw-blue focus:outline-none focus:ring-2 focus:ring-iw-blue/30"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/40">
                    Email professionnel
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-iw-blue focus:outline-none focus:ring-2 focus:ring-iw-blue/30"
                    placeholder="vous@entreprise.com"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-white/40">
                    Besoin principal
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-iw-blue focus:outline-none focus:ring-2 focus:ring-iw-blue/30"
                    placeholder="Décrivez votre projet, vos objectifs ou vos outils actuels."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-iw-blue to-iw-purple px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-iw-blue/30 transition hover:scale-[1.01]"
                >
                  Envoyer ma demande
                </button>
              </form>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 text-xs text-white/40 md:flex-row">
            <p>© {currentYear} Intelliwave. Tous droits réservés.</p>
            <div className="flex items-center gap-6">
              <a
                className="transition hover:text-white/70"
                href="mailto:bonjour@intelliwave.ai"
              >
                bonjour@intelliwave.ai
              </a>
              <a
                className="transition hover:text-white/70"
                href="https://cal.com/intelliwave/diagnostic"
                target="_blank"
                rel="noreferrer"
              >
                cal.com/intelliwave
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
