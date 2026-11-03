import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  getDoc,
  setDoc,
  where,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { db, storage } from "./firebase";

// ── Types ─────────────────────────────────────────────────────────────────────
export interface Project {
  id?: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  imageUrl: string;
  screenshots?: string[];       // çoklu ekran görüntüsü
  liveUrl?: string;
  appStoreUrl?: string;         // App Store linki
  playStoreUrl?: string;        // Play Store linki
  githubUrl?: string;           // GitHub linki (opsiyonel)
  featured: boolean;
  comingSoon?: boolean;         // "Çok Yakında" rozeti
  order: number;
  createdAt?: unknown;
}

export interface Service {
  id?: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  createdAt?: unknown;
}

export interface Reference {
  id?: string;
  name: string;
  company: string;
  comment: string;
  rating: number;
  avatarUrl?: string;
  order: number;
  approved?: boolean;
  createdAt?: unknown;
}


export interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl?: string;
  category: string;
  status: "draft" | "published";
  createdAt?: unknown;
  publishedAt?: unknown;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt?: unknown;
}

export interface SiteSettings {
  id?: string;
  companyName: string;
  email: string;
  phone: string;
  address: string;
  instagram?: string;
  linkedin?: string;
  twitter?: string;
  youtube?: string;
  metaTitle: string;
  metaDescription: string;
  // İstatistikler (Hero & About)
  statProjects?: string;   // örn. "50+"
  statClients?: string;    // örn. "30+"
  statYears?: string;      // örn. "5+"
  statSupport?: string;    // örn. "24/7"
  // Hakkımızda açıklamaları
  aboutText1?: string;
  aboutText2?: string;
}

export interface Package {
  id?: string;
  title: string;
  description: string;
  label: string; // e.g., "Başlangıç", "En Kapsamlı"
  features: { text: string; muted?: boolean }[];
  price?: string;
  isFeatured: boolean;
  contactText: string; // The message text for WhatsApp link
  note?: string; // e.g., "Aylık pakettir."
  order: number;
  createdAt?: unknown;
}

export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  imageUrl: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  order: number;
  createdAt?: unknown;
}

// ── Projects ──────────────────────────────────────────────────────────────────
export const getProjects = async (): Promise<Project[]> => {
  const q = query(collection(db, "projects"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
};

export const addProject = async (data: Omit<Project, "id" | "createdAt">) => {
  return addDoc(collection(db, "projects"), { ...data, createdAt: serverTimestamp() });
};

export const updateProject = async (id: string, data: Partial<Project>) => {
  return updateDoc(doc(db, "projects", id), data);
};

export const deleteProject = async (id: string) => {
  return deleteDoc(doc(db, "projects", id));
};

// ── Services ──────────────────────────────────────────────────────────────────
export const getServices = async (): Promise<Service[]> => {
  const q = query(collection(db, "services"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Service));
};

export const addService = async (data: Omit<Service, "id" | "createdAt">) => {
  return addDoc(collection(db, "services"), { ...data, createdAt: serverTimestamp() });
};

export const updateService = async (id: string, data: Partial<Service>) => {
  return updateDoc(doc(db, "services", id), data);
};

export const deleteService = async (id: string) => {
  return deleteDoc(doc(db, "services", id));
};

// ── References ────────────────────────────────────────────────────────────────
export const getReferences = async (): Promise<Reference[]> => {
  const q = query(collection(db, "references"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Reference));
};

export const addReference = async (data: Omit<Reference, "id" | "createdAt">) => {
  return addDoc(collection(db, "references"), { ...data, createdAt: serverTimestamp() });
};

export const updateReference = async (id: string, data: Partial<Reference>) => {
  return updateDoc(doc(db, "references", id), data);
};

export const deleteReference = async (id: string) => {
  return deleteDoc(doc(db, "references", id));
};

// ── Blog ──────────────────────────────────────────────────────────────────────
export const getBlogPosts = async (publishedOnly = false): Promise<BlogPost[]> => {
  const constraints = publishedOnly
    ? [where("status", "==", "published"), orderBy("publishedAt", "desc")]
    : [orderBy("createdAt", "desc")];
  const q = query(collection(db, "blog_posts"), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as BlogPost));
};

export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
  const snap = await getDoc(doc(db, "blog_posts", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as BlogPost) : null;
};

export const addBlogPost = async (data: Omit<BlogPost, "id" | "createdAt">) => {
  return addDoc(collection(db, "blog_posts"), { ...data, createdAt: serverTimestamp() });
};

export const updateBlogPost = async (id: string, data: Partial<BlogPost>) => {
  return updateDoc(doc(db, "blog_posts", id), data);
};

export const deleteBlogPost = async (id: string) => {
  return deleteDoc(doc(db, "blog_posts", id));
};

// ── Contact ───────────────────────────────────────────────────────────────────
export const getMessages = async (): Promise<ContactMessage[]> => {
  const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ContactMessage));
};

export const addMessage = async (data: Omit<ContactMessage, "id" | "createdAt" | "read">) => {
  return addDoc(collection(db, "messages"), { ...data, read: false, createdAt: serverTimestamp() });
};

export const markMessageRead = async (id: string) => {
  return updateDoc(doc(db, "messages", id), { read: true });
};

export const deleteMessage = async (id: string) => {
  return deleteDoc(doc(db, "messages", id));
};

// ── Settings ──────────────────────────────────────────────────────────────────
export const getSettings = async (): Promise<SiteSettings> => {
  const snap = await getDoc(doc(db, "site_settings", "main"));
  if (snap.exists()) return { id: snap.id, ...snap.data() } as SiteSettings;
  return {
    companyName: "Tolak Studio",
    email: "info@tolakstudio.com",
    phone: "",
    address: "Konya, Türkiye",
    metaTitle: "Tolak Studio — Yazılım & Tasarım Ajansı | Konya",
    metaDescription: "2025 yılında Abdullah Tolak tarafından kurulan Tolak Studio; mobil uygulama, web geliştirme, sosyal medya yönetimi ve dijital reklam alanlarında Türkiye geneline hizmet veren genç ve dinamik bir yazılım ajansıdır.",
    statProjects: "10+",
    statClients: "5+",
    statYears: "1+",
    statSupport: "7/24",
    aboutText1: "Tolak Studio, 2025 yılında Abdullah Tolak tarafından Konya'da genç bir girişimci ruhuyla kurulmuş, yazılım geliştirme ve dijital çözümler alanında faaliyet gösteren bir yazılım ajansıdır. Teknolojiye olan tutkumuz ve yenilikçi bakış açımızla, işletmelerin dijital dünyada güçlü bir şekilde var olmasını sağlıyoruz.",
    aboutText2: "Konya merkezli olmamıza rağmen Türkiye genelindeki müşterilerimize hizmet veriyoruz. Mobil uygulama geliştirmeden web sitesi tasarımına, sosyal medya yönetiminden dijital reklam stratejilerine kadar geniş bir yelpazede çözümler sunarak müşterilerimizin dijital hedeflerine ulaşmalarına yardımcı oluyoruz.",
  };
};

export const updateSettings = async (data: Partial<SiteSettings>) => {
  // setDoc + merge:true → doküman yoksa oluşturur, varsa günceller
  const { id: _id, ...rest } = data as SiteSettings;
  return setDoc(doc(db, "site_settings", "main"), rest, { merge: true });
};

// ── Packages ──────────────────────────────────────────────────────────────────
export const getPackages = async (): Promise<Package[]> => {
  const q = query(collection(db, "packages"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Package));
};

export const addPackage = async (data: Omit<Package, "id" | "createdAt">) => {
  return addDoc(collection(db, "packages"), { ...data, createdAt: serverTimestamp() });
};

export const updatePackage = async (id: string, data: Partial<Package>) => {
  return updateDoc(doc(db, "packages", id), data);
};

export const deletePackage = async (id: string) => {
  return deleteDoc(doc(db, "packages", id));
};

// ── Team ──────────────────────────────────────────────────────────────────────
export const getTeamMembers = async (): Promise<TeamMember[]> => {
  const q = query(collection(db, "team"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
};

export const addTeamMember = async (data: Omit<TeamMember, "id" | "createdAt">) => {
  return addDoc(collection(db, "team"), { ...data, createdAt: serverTimestamp() });
};

export const updateTeamMember = async (id: string, data: Partial<TeamMember>) => {
  return updateDoc(doc(db, "team", id), data);
};

export const deleteTeamMember = async (id: string) => {
  return deleteDoc(doc(db, "team", id));
};

// ── Storage ───────────────────────────────────────────────────────────────────
export const uploadFile = async (file: File, path: string): Promise<string> => {
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export const deleteFile = async (url: string) => {
  try {
    const fileRef = ref(storage, url);
    await deleteObject(fileRef);
  } catch {
    // silently ignore if already deleted
  }
};

// ── Realtime Listeners (canlı güncelleme) ─────────────────────────────────────
export const onProjectsChange = (callback: (projects: Project[]) => void): Unsubscribe => {
  const q = query(collection(db, "projects"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project));
    callback(data);
  });
};

export const onServicesChange = (callback: (services: Service[]) => void): Unsubscribe => {
  const q = query(collection(db, "services"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Service));
    callback(data);
  });
};

export const onReferencesChange = (callback: (refs: Reference[]) => void): Unsubscribe => {
  const q = query(collection(db, "references"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Reference));
    callback(data);
  });
};

export const onSettingsChange = (callback: (settings: SiteSettings) => void): Unsubscribe => {
  return onSnapshot(doc(db, "site_settings", "main"), (snap) => {
    if (snap.exists()) {
      callback({ id: snap.id, ...snap.data() } as SiteSettings);
    }
  });
};

export const onPackagesChange = (callback: (packages: Package[]) => void): Unsubscribe => {
  const q = query(collection(db, "packages"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Package));
    callback(data);
  });
};

export const onTeamMembersChange = (callback: (members: TeamMember[]) => void): Unsubscribe => {
  const q = query(collection(db, "team"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({ id: d.id, ...d.data() } as TeamMember));
    callback(data);
  });
};
