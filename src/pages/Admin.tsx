import { useState } from "react";
import { Lock, LogOut, Plus, Trash2, Save, Image as ImageIcon, Star, Layout, Wrench, Briefcase, MessageSquare } from "lucide-react";
import { authStore, useAuth, useDB, dataStore, type Project, type Service, type Testimonial, type SiteContent } from "../store/dataStore";
import { Logo } from "../components/Logo";

export function Admin() {
  const authed = useAuth();
  if (!authed) return <Login />;
  return <Dashboard />;
}

function Login() {
  const [email, setEmail] = useState("admin@bestdekorasyon.com");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const ok = await authStore.login(email, password);
    if (!ok) setErr("Hatalı e-posta veya şifre");
    setLoading(false);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-black via-zinc-950 to-black p-5">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <form
        onSubmit={handleLogin}
        className="relative w-full max-w-md rounded-2xl border border-[#d4af37]/30 bg-zinc-950/90 p-8 shadow-2xl backdrop-blur"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={56} />
          <h2 className="mt-6 font-serif text-2xl text-white">Yönetim Paneli</h2>
          <p className="mt-1 text-sm text-zinc-400">Lütfen giriş yapın</p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3">
            <Lock size={14} className="text-zinc-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="E-posta"
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3">
            <Lock size={14} className="text-zinc-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Şifre"
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </div>
          {err && <p className="text-sm text-red-400">{err}</p>}
          <button
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-[#d4af37] to-[#b8941f] py-3 text-sm font-semibold text-black disabled:opacity-50"
          >
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
          <p className="text-center text-xs text-zinc-500">Supabase Auth ile giriş yapın</p>
        </div>
      </form>
    </div>
  );
}

type Tab = "projects" | "services" | "testimonials" | "content";

function Dashboard() {
  const [tab, setTab] = useState<Tab>("projects");
  const db = useDB();

  const tabs: { id: Tab; label: string; Icon: any }[] = [
    { id: "projects", label: "Projeler", Icon: Briefcase },
    { id: "services", label: "Hizmetler", Icon: Wrench },
    { id: "testimonials", label: "Yorumlar", Icon: MessageSquare },
    { id: "content", label: "Site İçeriği", Icon: Layout },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-black/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="flex items-center gap-3">
            <a href="/" className="text-xs text-zinc-400 hover:text-white">← Site</a>
            <button
              onClick={() => authStore.logout()}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:text-white"
            >
              <LogOut size={13} /> Çıkış
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <nav className="sticky top-24 space-y-1">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  tab === id
                    ? "bg-[#d4af37]/10 text-[#d4af37]"
                    : "text-zinc-300 hover:bg-white/5"
                }`}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
            <button
              onClick={async () => {
                if (confirm("Tüm verileri sıfırlayıp seed verisine dönmek istediğinize emin misiniz?")) await dataStore.reset();
              }}
              className="mt-4 w-full rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-xs font-medium text-red-400 hover:bg-red-500/10"
            >
              Verileri Sıfırla
            </button>
          </nav>
        </aside>

        <main>
          {tab === "projects" && <ProjectsAdmin projects={db.projects} />}
          {tab === "services" && <ServicesAdmin services={db.services} />}
          {tab === "testimonials" && <TestimonialsAdmin items={db.testimonials} />}
          {tab === "content" && <ContentAdmin content={db.content} />}
        </main>
      </div>
    </div>
  );
}

/* ----------------- Projects ----------------- */
function ProjectsAdmin({ projects }: { projects: Project[] }) {
  const [editing, setEditing] = useState<Project | null>(null);

  const save = async (p: Project) => {
    const exists = projects.find((x) => x.id === p.id);
    const next = exists ? projects.map((x) => (x.id === p.id ? p : x)) : [p, ...projects];
    await dataStore.setProjects(next);
    setEditing(null);
  };
  const remove = async (id: string) => {
    if (confirm("Silinsin mi?")) await dataStore.setProjects(projects.filter((x) => x.id !== id));
  };

  return (
    <Section
      title="Projeler"
      action={
        <button
          onClick={() =>
            setEditing({
              id: "p" + Date.now(),
              title: "",
              category: "Konut",
              location: "",
              year: String(new Date().getFullYear()),
              cover: "",
              before: "",
              after: "",
              description: "",
              featured: false,
            })
          }
          className="btn-gold"
        >
          <Plus size={14} /> Yeni Proje
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900/40">
            <div className="aspect-video overflow-hidden bg-zinc-800">
              {p.cover ? <img src={p.cover} className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-zinc-600"><ImageIcon size={28} /></div>}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#d4af37]">{p.category}</span>
                {p.featured && <Star size={12} fill="#d4af37" className="text-[#d4af37]" />}
              </div>
              <h4 className="mt-1 truncate font-serif text-lg">{p.title || "Başlıksız"}</h4>
              <p className="text-xs text-zinc-500">{p.location} • {p.year}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => setEditing(p)} className="flex-1 rounded-md bg-white/5 py-2 text-xs hover:bg-white/10">Düzenle</button>
                <button onClick={() => remove(p.id)} className="rounded-md bg-red-500/10 px-3 text-red-400 hover:bg-red-500/20"><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && <ProjectEditor project={editing} onClose={() => setEditing(null)} onSave={save} />}
    </Section>
  );
}

function ProjectEditor({ project, onClose, onSave }: { project: Project; onClose: () => void; onSave: (p: Project) => void }) {
  const [p, setP] = useState(project);
  const [uploading, setUploading] = useState<string | null>(null);
  const handleFile = async (key: "cover" | "before" | "after", file: File) => {
    setUploading(key);
    try {
      const url = await dataStore.uploadImage(file);
      setP((cur) => ({ ...cur, [key]: url }));
    } catch (err) {
      alert("Görsel yüklenirken hata oluştu");
    }
    setUploading(null);
  };
  return (
    <Modal onClose={onClose} title="Proje Düzenle">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Başlık" value={p.title} onChange={(v) => setP({ ...p, title: v })} />
        <SelectField label="Kategori" value={p.category} options={["Konut", "Villa", "Ofis", "Ticari"]} onChange={(v) => setP({ ...p, category: v })} />
        <Field label="Konum" value={p.location} onChange={(v) => setP({ ...p, location: v })} />
        <Field label="Yıl" value={p.year} onChange={(v) => setP({ ...p, year: v })} />
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">Açıklama</label>
          <textarea value={p.description} onChange={(e) => setP({ ...p, description: e.target.value })} rows={3} className="input" />
        </div>
        <ImgField label="Kapak Görseli" url={p.cover} onUrl={(v) => setP({ ...p, cover: v })} onFile={(f) => handleFile("cover", f)} uploading={uploading === "cover"} />
        <div />
        <ImgField label="Önce" url={p.before} onUrl={(v) => setP({ ...p, before: v })} onFile={(f) => handleFile("before", f)} uploading={uploading === "before"} />
        <ImgField label="Sonra" url={p.after} onUrl={(v) => setP({ ...p, after: v })} onFile={(f) => handleFile("after", f)} uploading={uploading === "after"} />
        <label className="flex items-center gap-2 sm:col-span-2">
          <input type="checkbox" checked={!!p.featured} onChange={(e) => setP({ ...p, featured: e.target.checked })} />
          <span className="text-sm">Öne çıkan proje (Ana sayfada göster)</span>
        </label>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button onClick={onClose} className="btn-ghost">İptal</button>
        <button onClick={() => onSave(p)} className="btn-gold"><Save size={14} /> Kaydet</button>
      </div>
    </Modal>
  );
}

/* ----------------- Services ----------------- */
function ServicesAdmin({ services }: { services: Service[] }) {
  const [editing, setEditing] = useState<Service | null>(null);
  const save = async (s: Service) => {
    const exists = services.find((x) => x.id === s.id);
    const next = exists ? services.map((x) => (x.id === s.id ? s : x)) : [...services, s];
    await dataStore.setServices(next);
    setEditing(null);
  };
  const remove = async (id: string) => {
    if (confirm("Silinsin mi?")) await dataStore.setServices(services.filter((x) => x.id !== id));
  };
  return (
    <Section
      title="Hizmetler"
      action={
        <button onClick={() => setEditing({ id: "s" + Date.now(), icon: "✦", title: "", description: "" })} className="btn-gold">
          <Plus size={14} /> Yeni Hizmet
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div key={s.id} className="rounded-xl border border-white/10 bg-zinc-900/40 p-5">
            <div className="font-serif text-3xl text-[#d4af37]">{s.icon}</div>
            <h4 className="mt-2 font-serif text-lg">{s.title}</h4>
            <p className="mt-1 text-sm text-zinc-400">{s.description}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setEditing(s)} className="flex-1 rounded-md bg-white/5 py-2 text-xs hover:bg-white/10">Düzenle</button>
              <button onClick={() => remove(s.id)} className="rounded-md bg-red-500/10 px-3 text-red-400 hover:bg-red-500/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title="Hizmet Düzenle">
          <div className="grid gap-4">
            <Field label="İkon (emoji veya sembol)" value={editing.icon} onChange={(v) => setEditing({ ...editing, icon: v })} />
            <Field label="Başlık" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">Açıklama</label>
              <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="input" />
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setEditing(null)} className="btn-ghost">İptal</button>
            <button onClick={() => save(editing)} className="btn-gold"><Save size={14} /> Kaydet</button>
          </div>
        </Modal>
      )}
    </Section>
  );
}

/* ----------------- Testimonials ----------------- */
function TestimonialsAdmin({ items }: { items: Testimonial[] }) {
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const save = async (t: Testimonial) => {
    const exists = items.find((x) => x.id === t.id);
    const next = exists ? items.map((x) => (x.id === t.id ? t : x)) : [...items, t];
    await dataStore.setTestimonials(next);
    setEditing(null);
  };
  const remove = async (id: string) => {
    if (confirm("Silinsin mi?")) await dataStore.setTestimonials(items.filter((x) => x.id !== id));
  };
  return (
    <Section
      title="Müşteri Yorumları"
      action={
        <button onClick={() => setEditing({ id: "t" + Date.now(), name: "", role: "", text: "", rating: 5 })} className="btn-gold">
          <Plus size={14} /> Yeni Yorum
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <div key={t.id} className="rounded-xl border border-white/10 bg-zinc-900/40 p-5">
            <div className="flex gap-0.5 text-[#d4af37]">
              {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
            </div>
            <p className="mt-2 text-sm text-zinc-300">"{t.text}"</p>
            <div className="mt-3 border-t border-white/5 pt-2 text-sm">
              <div className="font-serif">{t.name}</div>
              <div className="text-xs text-zinc-500">{t.role}</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => setEditing(t)} className="flex-1 rounded-md bg-white/5 py-2 text-xs hover:bg-white/10">Düzenle</button>
              <button onClick={() => remove(t.id)} className="rounded-md bg-red-500/10 px-3 text-red-400 hover:bg-red-500/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <Modal onClose={() => setEditing(null)} title="Yorum Düzenle">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="İsim" value={editing.name} onChange={(v) => setEditing({ ...editing, name: v })} />
            <Field label="Ünvan" value={editing.role} onChange={(v) => setEditing({ ...editing, role: v })} />
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">Yorum</label>
              <textarea value={editing.text} onChange={(e) => setEditing({ ...editing, text: e.target.value })} rows={3} className="input" />
            </div>
            <Field label="Puan (1-5)" value={String(editing.rating)} onChange={(v) => setEditing({ ...editing, rating: Math.max(1, Math.min(5, +v || 5)) })} />
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setEditing(null)} className="btn-ghost">İptal</button>
            <button onClick={() => save(editing)} className="btn-gold"><Save size={14} /> Kaydet</button>
          </div>
        </Modal>
      )}
    </Section>
  );
}

/* ----------------- Site Content ----------------- */
function ContentAdmin({ content }: { content: SiteContent }) {
  const [c, setC] = useState(content);
  return (
    <Section title="Site İçeriği & İletişim Bilgileri">
      <div className="grid gap-4 rounded-xl border border-white/10 bg-zinc-900/40 p-6 sm:grid-cols-2">
        <Field label="Hero Başlık" value={c.heroTitle} onChange={(v) => setC({ ...c, heroTitle: v })} />
        <Field label="Hero Alt Başlık" value={c.heroSub} onChange={(v) => setC({ ...c, heroSub: v })} />
        <Field label="Telefon" value={c.phone} onChange={(v) => setC({ ...c, phone: v })} />
        <Field label="WhatsApp (uluslararası, +'sız)" value={c.whatsapp} onChange={(v) => setC({ ...c, whatsapp: v })} />
        <Field label="E-posta" value={c.email} onChange={(v) => setC({ ...c, email: v })} />
        <Field label="Adres" value={c.address} onChange={(v) => setC({ ...c, address: v })} />
      </div>
      <div className="mt-4 flex justify-end">
        <button onClick={async () => { await dataStore.setContent(c); alert("Kaydedildi"); }} className="btn-gold">
          <Save size={14} /> Kaydet
        </button>
      </div>
    </Section>
  );
}

/* ----------------- UI helpers ----------------- */
function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-serif text-2xl">{title}</h2>
        {action}
      </div>
      <style>{`
        .btn-gold { display:inline-flex; align-items:center; gap:6px; background:linear-gradient(90deg,#d4af37,#b8941f); color:#000; padding:8px 16px; border-radius:8px; font-size:12px; font-weight:600; }
        .btn-ghost { background:rgba(255,255,255,0.06); color:#fff; padding:8px 16px; border-radius:8px; font-size:12px; font-weight:500; }
        .input { width:100%; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:8px; padding:10px 12px; font-size:13px; color:#fff; outline:none; }
        .input:focus { border-color: rgba(212,175,55,0.6); }
      `}</style>
      {children}
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="input" />
    </div>
  );
}

function SelectField({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="input">
        {options.map((o) => <option key={o} value={o} className="bg-zinc-900">{o}</option>)}
      </select>
    </div>
  );
}

function ImgField({ label, url, onUrl, onFile, uploading }: { label: string; url: string; onUrl: (v: string) => void; onFile: (f: File) => void; uploading?: boolean }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</label>
      <div className="flex gap-2">
        <input value={url} onChange={(e) => onUrl(e.target.value)} placeholder="URL veya yükle..." className="input flex-1" />
        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-xs hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed">
          <ImageIcon size={12} /> {uploading ? "Yükleniyor..." : "Yükle"}
          <input type="file" accept="image/*" hidden disabled={uploading} onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
        </label>
      </div>
      {url && <img src={url} className="mt-2 h-24 w-full rounded-md object-cover" />}
    </div>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-4 backdrop-blur" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="my-8 w-full max-w-2xl rounded-2xl border border-white/10 bg-zinc-950 p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-serif text-xl">{title}</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
