"use client";
import { useEffect, useState } from "react";
import { getMessages, markMessageRead, deleteMessage, type ContactMessage } from "@/lib/data";
import { Trash2, MailOpen, Mail, Clock, X } from "lucide-react";

export default function AdminMesajlarPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = async () => { setLoading(true); const d = await getMessages().catch(() => []); setMessages(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const handleOpen = async (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.read && msg.id) {
      await markMessageRead(msg.id).catch(() => {});
      setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, read: true } : m));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    await deleteMessage(id).catch(() => {});
    setSelected(null);
    await load();
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, fontFamily: "var(--font-jakarta)" }}>Mesajlar</h1>
          {unreadCount > 0 && (
            <span style={{ padding: "3px 10px", background: "#ef4444", color: "#fff", borderRadius: "50px", fontSize: "0.75rem", fontWeight: 700 }}>
              {unreadCount} yeni
            </span>
          )}
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>İletişim formundan gelen mesajlar</p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted)" }}>Yükleniyor...</div>
      ) : messages.length === 0 ? (
        <div className="admin-card" style={{ textAlign: "center", padding: "3rem" }}>
          <Mail size={48} style={{ margin: "0 auto 1rem", opacity: 0.3, color: "var(--text-muted)" }} />
          <p style={{ color: "var(--text-muted)" }}>Henüz mesaj yok.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1.5fr" : "1fr", gap: "1.5rem" }}>
          {/* List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleOpen(msg)}
                className="admin-card"
                style={{
                  cursor: "pointer",
                  transition: "all 0.2s",
                  borderColor: selected?.id === msg.id ? "rgba(201,168,76,0.4)" : "var(--border-subtle)",
                  background: selected?.id === msg.id ? "rgba(201,168,76,0.04)" : "var(--bg-card)",
                  borderLeft: !msg.read ? "3px solid var(--gold)" : "3px solid transparent",
                }}
                onMouseEnter={(e) => { if (selected?.id !== msg.id) (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.2)"; }}
                onMouseLeave={(e) => { if (selected?.id !== msg.id) (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    {msg.read
                      ? <MailOpen size={15} style={{ color: "var(--text-muted)" }} />
                      : <Mail size={15} style={{ color: "var(--gold)" }} />}
                    <span style={{ fontWeight: msg.read ? 500 : 700, fontFamily: "var(--font-jakarta)", fontSize: "0.9rem" }}>{msg.name}</span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(msg.id!); }}
                    style={{ width: 26, height: 26, borderRadius: "6px", background: "rgba(239,68,68,0.08)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444", flexShrink: 0 }}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <div style={{ fontSize: "0.8125rem", color: "var(--gold)", marginBottom: "4px" }}>{msg.subject}</div>
                <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{msg.message}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "0.5rem", color: "var(--text-muted)", fontSize: "0.75rem" }}>
                  <Clock size={11} />
                  {msg.email}
                </div>
              </div>
            ))}
          </div>

          {/* Detail */}
          {selected && (
            <div className="admin-card" style={{ position: "sticky", top: "2rem", height: "fit-content" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
                <div>
                  <h2 style={{ fontFamily: "var(--font-jakarta)", fontWeight: 700, marginBottom: "4px" }}>{selected.name}</h2>
                  <div style={{ fontSize: "0.875rem", color: "var(--gold)" }}>{selected.email}</div>
                  {selected.phone && <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>{selected.phone}</div>}
                </div>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}><X size={18} /></button>
              </div>
              <div style={{ padding: "0.75rem 1rem", background: "var(--bg-tertiary)", borderRadius: "10px", marginBottom: "1rem" }}>
                <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginBottom: "4px" }}>Konu</div>
                <div style={{ fontWeight: 600 }}>{selected.subject}</div>
              </div>
              <div style={{ padding: "1rem", background: "var(--bg-tertiary)", borderRadius: "10px", marginBottom: "1.25rem" }}>
                <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)", marginBottom: "0.5rem" }}>Mesaj</div>
                <p style={{ color: "var(--text-primary)", lineHeight: 1.7, fontSize: "0.9375rem" }}>{selected.message}</p>
              </div>
              <a
                href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                className="btn-primary"
                style={{ display: "inline-flex", justifyContent: "center", width: "100%" }}
              >
                <Mail size={16} /> Yanıtla
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
