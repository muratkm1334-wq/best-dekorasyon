import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export type Project = {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  cover: string;
  before: string;
  after: string;
  description: string;
  featured?: boolean;
};

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
};

export type SiteContent = {
  heroTitle: string;
  heroSub: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const seed: { projects: Project[]; services: Service[]; testimonials: Testimonial[]; content: SiteContent } = {
  projects: [
    { id: "p1", title: "Bodrum Yalıkavak Villa", category: "Villa", location: "Bodrum, Türkiye", year: "2024", cover: img("photo-1600585154340-be6161a56a0c"), before: img("photo-1503387762-592deb58ef4e"), after: img("photo-1600585154340-be6161a56a0c"), description: "850 m² lüks deniz manzaralı villa — anahtar teslim, akıllı ev sistemleri dahil.", featured: true },
    { id: "p2", title: "Levent Penthouse", category: "Konut", location: "İstanbul", year: "2024", cover: img("photo-1616486338812-3dadae4b4ace"), before: img("photo-1505691938895-1758d7feb511"), after: img("photo-1616486338812-3dadae4b4ace"), description: "320 m² penthouse — komple iç mimari ve dekorasyon yenilemesi.", featured: true },
    { id: "p3", title: "Maslak Corporate Office", category: "Ofis", location: "İstanbul", year: "2023", cover: img("photo-1497366216548-37526070297c"), before: img("photo-1497366754035-f200968a6e72"), after: img("photo-1497366216548-37526070297c"), description: "1.200 m² A+ ofis dekorasyonu, akustik ve aydınlatma çözümleri." },
    { id: "p4", title: "Nişantaşı Boutique Store", category: "Ticari", location: "İstanbul", year: "2023", cover: img("photo-1441986300917-64674bd600d8"), before: img("photo-1555529669-e69e7aa0ba9a"), after: img("photo-1441986300917-64674bd600d8"), description: "Lüks butik mağaza tasarımı ve uygulaması." },
    { id: "p5", title: "Çeşme Beach House", category: "Villa", location: "Çeşme", year: "2023", cover: img("photo-1564013799919-ab600027ffc6"), before: img("photo-1512917774080-9991f1c4c750"), after: img("photo-1564013799919-ab600027ffc6"), description: "Modern kıyı evi — minimalist iç mekan ve havuz dekorasyonu.", featured: true },
    { id: "p6", title: "Etiler Apartment", category: "Konut", location: "İstanbul", year: "2024", cover: img("photo-1560448204-e02f11c3d0e2"), before: img("photo-1493809842364-78817add7ffb"), after: img("photo-1560448204-e02f11c3d0e2"), description: "180 m² daire — komple tadilat, mutfak ve banyo yenileme." },
  ],
  services: [
    { id: "s1", icon: "🏗", title: "Komple Tadilat", description: "A'dan Z'ye dairenizi yeniden hayata geçiriyoruz." },
    { id: "s2", icon: "✦", title: "İç Mimari", description: "Özgün tasarımlar, lüks malzemeler." },
    { id: "s3", icon: "◆", title: "Mutfak & Banyo", description: "Modern, ergonomik ve dayanıklı." },
    { id: "s4", icon: "▲", title: "Villa İnşaatı", description: "Anahtar teslim villa projeleri." },
    { id: "s5", icon: "◇", title: "Ofis & Mağaza", description: "Markanıza özel kurumsal dekorasyon." },
    { id: "s6", icon: "❖", title: "Akıllı Ev", description: "Entegre teknoloji çözümleri." },
  ],
  testimonials: [
    { id: "t1", name: "Aylin K.", role: "Villa Sahibi, Bodrum", text: "Hayalimdeki villayı tam olarak hayata geçirdiler.", rating: 5 },
    { id: "t2", name: "Murat Ö.", role: "Restoran Sahibi", text: "Mekanımızı sıfırdan baştan kurdular. Müşterilerden sürekli iltifat alıyorum.", rating: 5 },
    { id: "t3", name: "Selin D.", role: "Mimar", text: "İşbirliği yaptığım en profesyonel uygulama ekibi.", rating: 5 },
    { id: "t4", name: "Erdem A.", role: "Daire Sahibi", text: "Tadilat sürecini stressiz yaşadım. Sözlerini tuttular.", rating: 5 },
  ],
  content: { heroTitle: "BEST Dekorasyon & İnşaat", heroSub: "Lüks segmentte 20 yıllık tecrübe.", phone: "+90 532 624 61 83", whatsapp: "905326246183", email: "info@bestdekorasyon.com", address: "Bağdat Caddesi No:142, Kadıköy / İstanbul" },
};

async function fetchProjects(): Promise<Project[]> {
  const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
  if (error || !data || data.length === 0) return seed.projects;
  return data.map((r: any) => ({ id: r.id, title: r.title, category: r.category, location: r.location, year: r.year, cover: r.cover, before: r.before, after: r.after, description: r.description, featured: r.featured }));
}

async function fetchServices(): Promise<Service[]> {
  const { data, error } = await supabase.from("services").select("*").order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return seed.services;
  return data.map((r: any) => ({ id: r.id, icon: r.icon, title: r.title, description: r.description }));
}

async function fetchTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase.from("testimonials").select("*").eq("approved", true);
  if (error || !data || data.length === 0) return seed.testimonials;
  return data.map((r: any) => ({ id: r.id, name: r.name, role: r.role, text: r.text, rating: r.rating }));
}

async function fetchContent(): Promise<SiteContent> {
  const { data, error } = await supabase.from("site_content").select("*").eq("id", "default").single();
  if (error || !data) return seed.content;
  return { heroTitle: data.hero_title, heroSub: data.hero_sub, phone: data.phone, whatsapp: data.whatsapp, email: data.email, address: data.address };
}

async function seedDB() {
  if (seed.projects.length > 0) {
    const { data: existing } = await supabase.from("projects").select("id");
    if (!existing || existing.length === 0) {
      await supabase.from("projects").insert(seed.projects.map(p => ({ ...p, created_at: new Date().toISOString() })));
    }
  }
}

export const dataStore = {
  async uploadImage(file: File): Promise<string> {
    const ext = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;
    const { error } = await supabase.storage.from("project-images").upload(fileName, file, { cacheControl: "3600" });
    if (error) throw error;
    const { data } = supabase.storage.from("project-images").getPublicUrl(fileName);
    return data.publicUrl;
  },
  async setProjects(projects: Project[]) {
    await supabase.from("projects").delete().neq("id", "___");
    await supabase.from("projects").insert(projects.map(p => ({ ...p, created_at: new Date().toISOString() })));
  },
  async setServices(services: Service[]) {
    await supabase.from("services").delete().neq("id", "___");
    await supabase.from("services").insert(services.map((s, i) => ({ ...s, sort_order: i, created_at: new Date().toISOString() })));
  },
  async setTestimonials(testimonials: Testimonial[]) {
    await supabase.from("testimonials").delete().neq("id", "___");
    await supabase.from("testimonials").insert(testimonials.map(t => ({ ...t, approved: true, created_at: new Date().toISOString() })));
  },
  async setContent(content: SiteContent) {
    await supabase.from("site_content").upsert({ id: "default", hero_title: content.heroTitle, hero_sub: content.heroSub, phone: content.phone, whatsapp: content.whatsapp, email: content.email, address: content.address });
  },
  async reset() {
    await supabase.from("projects").delete().neq("id", "___");
    await supabase.from("services").delete().neq("id", "___");
    await supabase.from("testimonials").delete().neq("id", "___");
    await seedDB();
  },
};

export function useDB() {
  const [db, setDB] = useState<{ projects: Project[]; services: Service[]; testimonials: Testimonial[]; content: SiteContent }>({ projects: [], services: [], testimonials: [], content: seed.content });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const [projects, services, testimonials, content] = await Promise.all([fetchProjects(), fetchServices(), fetchTestimonials(), fetchContent()]);
      if (active) {
        setDB({ projects, services, testimonials, content });
        setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  return { ...db, loading };
}

export const authStore = {
  async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return false;
    return true;
  },
  async logout() {
    await supabase.auth.signOut();
  },
  async getSession() {
    const { data } = await supabase.auth.getSession();
    return data.session;
  },
};

export function useAuth() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    authStore.getSession().then(s => setAuthed(!!s));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return authed;
}
