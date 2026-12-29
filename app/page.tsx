"use client";

import React from "react";

type Lang = "tr" | "en";

const links = {
  github: "https://github.com/erdogndmn",
  linkedin: "https://www.linkedin.com/in/halit-erdogan-duman/",
  portfolio: "https://my-portfolio-ebon-three-67.vercel.app",
} as const;

const content = {
  tr: {
    nav: ["Hakkımda", "Projeler", "Yetenekler", "Deneyim", "İletişim", "Yapay Zekâ"],
    badge:
      "Grafik Tasarım ve Dijital Süreçler",
    name: "Halit Erdoğan Duman",
    titleLine:
      "Grafik Tasarım | Teknoloji | Otomasyon",
    heroDesc:
      "Grafik tasarım ve dijital baskı alanında çalışıyor, iş süreçlerini teknolojiyle geliştirmeye odaklanıyorum. Bilgisayar Programcılığı eğitimime devam ediyorum.",
    ctaSecondary: "LinkedIn",
    ctaTertiary: "GitHub",

    quick: {
      location: "İstanbul",
      openTo: "Yeni projelere ve profesyonel iş birliklerine açık",
    },

    sections: {
      ai: { title: "Yapay Zekâ ve Otomasyon", subtitle: "Teknolojiyi günlük işlere uygulama" },
      about: { title: "Hakkımda", subtitle: "Profesyonel profil" },
      highlights: { title: "Öne Çıkanlar", subtitle: "Güçlü yönlerim" },
      projects: { title: "Projeler", subtitle: "Dijital ve teknik çalışmalar" },
      skills: { title: "Yetenekler", subtitle: "Teknik ve profesyonel beceriler" },
      experience: { title: "İş Deneyimi", subtitle: "Çalışma geçmişim" },
      education: { title: "Eğitim", subtitle: "Akademik geçmiş" },
      language: { title: "Yabancı Dil", subtitle: "İngilizce seviyesi" },
      contact: { title: "İletişim", subtitle: "Bana ulaşın" },
    },

    aboutText:
      "Hızlı öğrenen, araştırmacı ve çözüm odaklı bir profesyonelim. Grafik tasarım, dijital üretim ve operasyonel süreçlerde edindiğim deneyimi teknolojiyle birleştirerek, yapay zekâ ve otomasyon destekli çözümlerle iş süreçlerini iyileştiriyor ve verimliliği artırıyorum. Yeniliklere açık, sorumluluk alan ve sürekli gelişimi benimseyen bir çalışma anlayışına sahibim.",

    highlights: [
      "Yeni programları ve sistemleri hızlı öğrenme",
      "Araştırarak ve uygulayarak öğrenme",
      "Müşteri ihtiyaçlarını anlama ve pratik çözümler geliştirme",
      "Grafik tasarım ve CMYK baskıya hazırlık",
      "İş akışlarını iyileştirme ve tekrarlanan işlemleri azaltma",
    ],

    aiIntro: "Yapay zekâyı görsel üretimden teknik sorun çözmeye kadar çeşitli işlerde destek aracı olarak kullanıyorum. Uygulama ve makro çalışmalarında yapay zekâ desteğiyle ilerliyor, sonuçları test edip iş akışlarıma uyarlıyorum.",
    aiSkills: [
      "Görsel oluşturma, düzenleme ve iyileştirme",
      "Araştırma ve bilgileri doğrulama",
      "Teknik sorunları inceleme ve çözüm geliştirme",
      "Yapay zekâ desteğiyle uygulama ve makro geliştirme; test etme ve düzenleme",
      "İş süreçlerini otomatikleştirme, fikir geliştirme, veri analizi ve raporlama",
    ],

    projects: [
      {
        title: "CorelDRAW Otomatik Ölçülendirme Aracı",
        description: "Seçilen tasarımların ölçülerini otomatik olarak oluşturan makro. Manuel ölçülendirme adımlarını azaltmak ve baskı öncesi hazırlığı hızlandırmak için günlük iş akışımda kullanıyorum.",
        stack: [
          "CorelDRAW",
          "Makro",
          "AI destekli geliştirme",
          "Aktif kullanım",
        ],
        live: "",
        repo: "",
      },
      {
        title: "CorelDRAW Otomatik Etiketleme Aracı",
        description: "Tasarımlara iş adı ve ölçü etiketi ekleme işlemini kolaylaştıran makro. Tekrarlanan etiketleme işlemlerini azaltmak ve dosyaları daha düzenli hazırlamak için aktif olarak kullanıyorum.",
        stack: [
          "CorelDRAW",
          "Makro",
          "AI destekli geliştirme",
          "Aktif kullanım",
        ],
        live: "",
        repo: "",
      },
    ],

    skills: {
      professional: [
        "Grafik tasarım ve dijital baskı",
        "CMYK baskıya hazırlık",
        "Operasyonel süreç ve sipariş takibi",
        "Üretim koordinasyonu",
        "Müşteri onay ve dosya yönetimi",
        "Teknik problem çözme",
        "İş süreçlerini iyileştirme",
      ],
      advanced: [
        "CorelDRAW",
      ],
      intermediate: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Microsoft Excel",
        "Microsoft Word",
        "Visual Studio Code",
      ],
      basic: [
        "AutoCAD",
        "Microsoft PowerPoint",
        "WordPress",
        "Git / GitHub",
      ],
    },

    experience: [
      {
        role: "Grafik Tasarımcı",
        company: "İnşaat ve Gergi Tavan Firması",
        date: "09/2026 – Devam Ediyor",
        bullets: [
          "CorelDRAW ile gergi tavan, duvar kâğıdı ve diğer dijital baskı görsellerinin ölçüye uygun hazırlanması",
          "Vektörel çizim, görsel iyileştirme ve CMYK baskıya hazırlık; baskı öncesi teknik kontroller",
          "Sipariş takibi, müşteri onay süreçleri ve üretim ekibiyle koordinasyon",
          "Dosya ve arşiv yönetimi, bilgisayar ve yazılım sorunlarının çözümüne destek",
          "Yapay zekâ destekli görsel iyileştirme ve günlük iş akışını kolaylaştıran CorelDRAW otomasyonlarının geliştirilmesi ve kullanımı",
        ],
      },
      {
        role: "Satış Danışmanı",
        company: "Perakende Market Zinciri",
        date: "01/2026 – 05/2026",
        bullets: [
          "Müşteri ilişkileri, satış, kasa işlemleri ve stok düzenine destek.",
        ],
      },
      {
        role: "Mağaza Sorumlusu & Kasiyer",
        company: "Yiyecek ve İçecek İşletmesi",
        date: "12/2025 – 01/2026",
        bullets: [
          "Günlük mağaza operasyonları, kasa ve POS işlemleri, stok takibi ve ekip koordinasyonu.",
        ],
      },
      {
        role: "Tasarım ve Üretim Elemanı",
        company: "Reklam ve Tasarım Firması",
        date: "08/2025 – 10/2025",
        bullets: [
          "WordPress içerik yönetimi, görsel düzenleme, temel SEO ve reklam süreçlerine destek; tasarım çalışmaları.",
        ],
      },
      {
        role: "Kurumsal Satış Temsilcisi",
        company: "Dijital Medya ve Reklam Firması",
        date: "11/2024 – 12/2024",
        bullets: [
          "Dijital hizmetlerin tanıtımı, müşteri bilgilendirmesi ve teklif takibine destek.",
        ],
      },
    ],

    education: [
      {
        school: "Anadolu Üniversitesi",
        program: "Bilgisayar Programcılığı",
        degree: "Ön Lisans",
        status: "Devam Ediyor",
      },
      {
        school: "Selçuk Üniversitesi",
        program: "İngiliz Dili ve Edebiyatı",
        degree: "Lisans Eğitimi",
        status: "Tamamlanmadı",
      },
    ],

    languageText:
      "İngilizce: B2 – Orta üstü (kendi değerlendirmem).",

    contactText:
      "Profesyonel iş birlikleri ve yeni projeler için LinkedIn üzerinden iletişime geçebilirsiniz.",

    toggleLabel: "EN",
  },

  en: {
    nav: ["About", "Projects", "Skills", "Experience", "Contact", "AI"],
    badge:
      "Graphic Design & Digital Operations",
    name: "Halit Erdoğan Duman",
    titleLine:
      "Graphic Design | Technology | Automation",
    heroDesc:
      "I work in graphic design and digital printing, focusing on improving workflows with technology. I am also pursuing an associate degree in Computer Programming.",
    ctaSecondary: "LinkedIn",
    ctaTertiary: "GitHub",

    quick: {
      location: "Istanbul",
      openTo: "Open to new projects and professional collaboration",
    },

    sections: {
      ai: { title: "AI & Automation", subtitle: "Applying technology to everyday work" },
      about: { title: "About", subtitle: "Professional profile" },
      highlights: { title: "Highlights", subtitle: "Key strengths" },
      projects: { title: "Projects", subtitle: "Digital and technical works" },
      skills: { title: "Skills", subtitle: "Technical and professional skills" },
      experience: { title: "Experience", subtitle: "Work background" },
      education: { title: "Education", subtitle: "Academic background" },
      language: { title: "Language", subtitle: "English level" },
      contact: { title: "Contact", subtitle: "Get in touch" },
    },

    aboutText:
      "I am a quick-learning, curious and solution-oriented professional. I combine my experience in graphic design, digital production and operational processes with technology, using AI-assisted solutions and automation to improve workflows and efficiency. I embrace new ideas, take responsibility and value continuous development.",

    highlights: [
      "Quick to learn new software and systems",
      "Independent research and practical learning",
      "Understanding customer needs and finding practical solutions",
      "Graphic design and CMYK print preparation",
      "Improving workflows and reducing repetitive tasks",
    ],

    aiIntro: "I use AI as a supporting tool for tasks ranging from visual production to technical troubleshooting. I develop applications and macros with AI assistance, test the results and adapt them to my workflows.",
    aiSkills: [
      "Image generation, editing and enhancement",
      "Research and information verification",
      "Technical troubleshooting and solution development",
      "AI-assisted application and macro development, testing and editing",
      "Workflow automation, ideation, data analysis and reporting",
    ],

    projects: [
      {
        title: "CorelDRAW Automated Dimensioning Tool",
        description: "A macro that automatically creates dimension annotations for selected designs. I use it in my daily workflow to reduce manual dimensioning and speed up print preparation.",
        stack: [
          "CorelDRAW",
          "Macro",
          "AI-assisted development",
          "In active use",
        ],
        live: "",
        repo: "",
      },
      {
        title: "CorelDRAW Automated Labeling Tool",
        description: "A macro that simplifies adding job names and dimensions to designs. I use it to reduce repetitive labeling and keep production files organized.",
        stack: [
          "CorelDRAW",
          "Macro",
          "AI-assisted development",
          "In active use",
        ],
        live: "",
        repo: "",
      },
    ],

    skills: {
      professional: [
        "Graphic design and digital printing",
        "CMYK print preparation",
        "Operational and order tracking",
        "Production coordination",
        "Customer approvals and file management",
        "Technical problem solving",
        "Workflow improvement",
      ],
      advanced: [
        "CorelDRAW",
      ],
      intermediate: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Microsoft Excel",
        "Microsoft Word",
        "Visual Studio Code",
      ],
      basic: [
        "AutoCAD",
        "Microsoft PowerPoint",
        "WordPress",
        "Git / GitHub",
      ],
    },

    experience: [
      {
        role: "Graphic Designer",
        company: "Construction & Stretch Ceiling Company",
        date: "09/2026 – Present",
        bullets: [
          "Preparing stretch ceiling, wallpaper and other digital print artwork to the required dimensions in CorelDRAW",
          "Vector drawing, image enhancement, CMYK print preparation and prepress technical checks",
          "Order tracking, customer approvals and coordination with the production team",
          "File and archive management; supporting computer and software troubleshooting",
          "Developing and using AI-assisted image enhancement workflows and CorelDRAW automation for daily tasks",
        ],
      },
      {
        role: "Sales Assistant",
        company: "Retail Supermarket Chain",
        date: "01/2026 – 05/2026",
        bullets: [
          "Customer relations, sales, checkout operations and stock organization.",
        ],
      },
      {
        role: "Store Supervisor & Cashier",
        company: "Food & Beverage Business",
        date: "12/2025 – 01/2026",
        bullets: [
          "Daily store operations, cash and POS systems, stock tracking and team coordination.",
        ],
      },
      {
        role: "Design & Production Assistant",
        company: "Advertising & Design Company",
        date: "08/2025 – 10/2025",
        bullets: [
          "WordPress content management, visual edits, basic SEO, advertising support and design work.",
        ],
      },
      {
        role: "Corporate Sales Representative",
        company: "Digital Media & Advertising Company",
        date: "11/2024 – 12/2024",
        bullets: [
          "Presenting digital services, informing customers and supporting quotation follow-up.",
        ],
      },
    ],

    education: [
      {
        school: "Anadolu University",
        program: "Computer Programming",
        degree: "Associate Degree",
        status: "Ongoing",
      },
      {
        school: "Selçuk University",
        program: "English Language and Literature",
        degree: "Bachelor’s Education",
        status: "Not Completed",
      },
    ],

    languageText:
      "English: B2 – Upper-intermediate (self-assessed).",

    contactText:
      "Connect with me on LinkedIn for professional collaboration and new projects.",

    toggleLabel: "TR",
  },
} as const;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1 text-sm text-zinc-200">
      {children}
    </span>
  );
}

function Card({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900/50"
    >
      <div>
        <h2 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
          <span className="h-px w-6 bg-zinc-700" />
          {title}
        </h2>

        {subtitle ? (
          <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
        ) : null}
      </div>

      <div className="mt-4 text-zinc-300">{children}</div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-sm font-medium text-zinc-200">{children}</p>;
}

export default function Page() {
  const [lang, setLang] = React.useState<Lang>("tr");
  const c = content[lang];

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-blue-900/20 blur-3xl" />
        <div className="absolute bottom-[-200px] right-[-100px] h-[420px] w-[420px] rounded-full bg-violet-900/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-zinc-900/80 bg-zinc-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <button
            onClick={() => scrollToSection("top")}
            className="text-sm font-semibold tracking-tight text-zinc-100"
          >
            HED
          </button>

          <div className="hidden items-center gap-4 text-sm text-zinc-400 md:flex">
            {[
              ["about", c.nav[0]],
              ["projects", c.nav[1]],
              ["skills", c.nav[2]],
              ["ai", c.nav[5]],
              ["experience", c.nav[3]],
              ["contact", c.nav[4]],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="transition hover:text-zinc-100"
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setLang((p) => (p === "tr" ? "en" : "tr"))}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/30 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:bg-zinc-900/60"
          >
            {c.toggleLabel}
          </button>
        </nav>
      </header>

      <div id="top" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {c.badge}
          </div>

          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {c.name}
          </h1>

          <p className="max-w-3xl text-sm text-zinc-300 sm:text-base">
            {c.titleLine}
          </p>

          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
            {c.heroDesc}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition hover:opacity-90"
            >
              {c.ctaSecondary}
            </a>

            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-900/60"
            >
              {c.ctaTertiary}
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Chip>{c.quick.location}</Chip>
            <Chip>{c.quick.openTo}</Chip>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <Card
            id="about"
            title={c.sections.about.title}
            subtitle={c.sections.about.subtitle}
          >
            <p className="leading-relaxed">{c.aboutText}</p>
          </Card>

          <Card
            title={c.sections.highlights.title}
            subtitle={c.sections.highlights.subtitle}
          >
            <ul className="space-y-2">
              {c.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="md:col-span-2">
            <Card
              id="projects"
              title={c.sections.projects.title}
              subtitle={c.sections.projects.subtitle}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {c.projects.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 transition hover:-translate-y-0.5 hover:border-zinc-700"
                  >
                    <p className="font-semibold text-zinc-100">{p.title}</p>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {p.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>


                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card
            id="skills"
            title={c.sections.skills.title}
            subtitle={c.sections.skills.subtitle}
          >
            <div className="space-y-4">
              <div>
                <SectionTitle>
                  {lang === "tr" ? "Profesyonel" : "Professional"}
                </SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {c.skills.professional.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>

              {([
                [lang === "tr" ? "İleri seviye" : "Advanced", c.skills.advanced],
                [lang === "tr" ? "Orta seviye" : "Intermediate", c.skills.intermediate],
                [lang === "tr" ? "Temel seviye" : "Basic", c.skills.basic],
              ] as const).map(([label, items]) => (
                <div key={label}>
                  <SectionTitle>{label}</SectionTitle>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => <Chip key={item}>{item}</Chip>)}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card
            id="ai"
            title={c.sections.ai.title}
            subtitle={c.sections.ai.subtitle}
          >
            <p className="leading-relaxed">{c.aiIntro}</p>
            <ul className="mt-4 space-y-2">
              {c.aiSkills.map((item) => (
                <li key={item} className="flex gap-2 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            title={c.sections.education.title}
            subtitle={c.sections.education.subtitle}
          >
            <ul className="space-y-2">
              {c.education.map((e) => (
                <li key={e.school + e.program}>
                  <span className="font-medium text-zinc-100">{e.school}</span>{" "}
                  — {e.program} ({e.degree}, {e.status})
                </li>
              ))}
            </ul>
          </Card>

          <Card
            title={c.sections.language.title}
            subtitle={c.sections.language.subtitle}
          >
            <p className="leading-relaxed">{c.languageText}</p>
          </Card>

          <div className="md:col-span-2">
            <Card
              id="experience"
              title={c.sections.experience.title}
              subtitle={c.sections.experience.subtitle}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {c.experience.map((e, index) => (
                  <div
                    key={e.role + e.company}
                    className={`rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 ${index === 0 ? "md:col-span-2" : ""}`}
                  >
                    <p className="font-semibold text-zinc-100">{e.role}</p>
                    <p className="text-sm text-zinc-400">
                      {e.company} • {e.date}
                    </p>

                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card
              id="contact"
              title={c.sections.contact.title}
              subtitle={c.sections.contact.subtitle}
            >
              <p className="leading-relaxed">{c.contactText}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/30 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-900/60"
                >
                  LinkedIn
                </a>

                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/30 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:bg-zinc-900/60"
                >
                  GitHub
                </a>
              </div>
            </Card>
          </div>
        </section>

        <footer className="mt-16 text-sm text-zinc-500">
          © {new Date().getFullYear()} {c.name}
        </footer>
      </div>
    </main>
  );
}
