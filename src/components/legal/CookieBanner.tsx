"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

type ConsentStatus = "accepted" | "rejected";

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("ts_session_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("ts_session_id", id);
  }
  return id;
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ts_cookie_consent");
    if (!saved) setTimeout(() => setVisible(true), 1200);
  }, []);

  async function saveConsent(accepted: boolean) {
    setSaving(true);
    try {
      await addDoc(collection(db, "cookie_consents"), {
        sessionId: getSessionId(),
        accepted,
        acceptedCategories: accepted
          ? ["necessary", "analytics", "marketing"]
          : ["necessary"],
        userAgent: navigator.userAgent,
        createdAt: serverTimestamp(),
      });
    } catch {
      /* sessizce geç */
    }
    localStorage.setItem("ts_cookie_consent", accepted ? "accepted" : "rejected");
    setSaving(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <>
      <style>{`
        @keyframes tsSlideUp {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        .ts-cookie-wrap {
          animation: tsSlideUp 0.45s cubic-bezier(0.22,1,0.36,1) both;
          position: fixed;
          bottom: 0; left: 0; right: 0;
          z-index: 9999;
          padding: 1rem 1rem calc(1rem + env(safe-area-inset-bottom, 8px));
          background: linear-gradient(180deg, rgba(16,16,22,0.97), rgba(11,11,15,0.99));
          border-top: 1px solid rgba(201,168,76,0.22);
          box-shadow: 0 -12px 40px rgba(0,0,0,0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }
        .ts-cookie-accent {
          position: absolute; top: 0; left: 10%; right: 10%; height: 1.5px;
          background: linear-gradient(90deg, transparent, #C9A84C 40%, #C9A84C 60%, transparent);
        }
        .ts-cookie-inner {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .ts-cookie-text { flex: 1; }
        .ts-cookie-title {
          margin: 0 0 0.2rem;
          font-weight: 700;
          font-size: 0.9375rem;
          color: #fff;
          font-family: var(--font-jakarta, sans-serif);
        }
        .ts-cookie-desc {
          margin: 0;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.52);
          line-height: 1.55;
        }
        .ts-cookie-link { color: #C9A84C; text-decoration: none; }
        .ts-cookie-link:hover { text-decoration: underline; }
        .ts-cookie-btns {
          display: flex;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .ts-btn {
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 600;
          border-radius: 10px;
          padding: 0.6rem 1.1rem;
          border: none;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .ts-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .ts-btn-accept {
          background: linear-gradient(135deg, #F0C96A, #C9A84C);
          color: #0d0d0d;
        }
        .ts-btn-accept:hover:not(:disabled) {
          box-shadow: 0 4px 16px rgba(201,168,76,0.45);
          transform: translateY(-1px);
        }
        .ts-btn-reject {
          background: transparent;
          color: rgba(255,255,255,0.55);
          border: 1px solid rgba(255,255,255,0.15) !important;
        }
        .ts-btn-reject:hover:not(:disabled) {
          color: #fff;
          border-color: rgba(255,255,255,0.35) !important;
        }

        /* ── Mobil: dikey düzen ── */
        @media (max-width: 560px) {
          .ts-cookie-inner {
            flex-direction: column;
            align-items: stretch;
            gap: 0.875rem;
          }
          .ts-cookie-title { font-size: 0.875rem; }
          .ts-cookie-desc  { font-size: 0.775rem; }
          .ts-cookie-btns  { width: 100%; }
          .ts-btn {
            flex: 1;
            font-size: 0.8125rem;
            padding: 0.625rem 0.75rem;
          }
        }
      `}</style>

      {/* Arka plan kararması */}
      <div
        onClick={() => {}} /* kapat istersen buraya saveConsent(false) eklenebilir */
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.28)",
          backdropFilter: "blur(2px)",
          zIndex: 9998,
        }}
      />

      <div className="ts-cookie-wrap" role="dialog" aria-label="Çerez Tercihleriniz">
        <div className="ts-cookie-accent" />

        <div className="ts-cookie-inner">
          {/* Metin */}
          <div className="ts-cookie-text">
            <p className="ts-cookie-title">🍪 Çerez Tercihleriniz</p>
            <p className="ts-cookie-desc">
              Deneyiminizi geliştirmek için çerezler kullanıyoruz.{" "}
              <Link href="/gizlilik" className="ts-cookie-link">
                Gizlilik Politikası
              </Link>
            </p>
          </div>

          {/* Butonlar */}
          <div className="ts-cookie-btns">
            <button
              className="ts-btn ts-btn-reject"
              onClick={() => saveConsent(false)}
              disabled={saving}
            >
              Yalnızca Zorunlu
            </button>
            <button
              className="ts-btn ts-btn-accept"
              onClick={() => saveConsent(true)}
              disabled={saving}
            >
              {saving ? "…" : "Kabul Et"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
