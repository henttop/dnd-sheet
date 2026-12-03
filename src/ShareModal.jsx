import React, { useEffect, useState } from "react";
import { encodeShareChar } from "./share.js";
import { toast } from "./toast.jsx";

export default function ShareModal({ char, onClose }) {
  const [url, setUrl] = useState("");
  const [hadLocalAvatar, setHadLocalAvatar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState("");

  const charName = char?.data?.name?.value || "Безымянный персонаж";

  useEffect(() => {
    let cancelled = false;
    encodeShareChar(char)
      .then((res) => {
        if (cancelled) return;
        setUrl(res.url);
        setHadLocalAvatar(res.hadLocalAvatar);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(res.url).then(() => {
            if (!cancelled) setCopied(true);
          }).catch(() => {});
        }
      })
      .catch((e) => {
        if (!cancelled) setErr(e?.message || "Не удалось сформировать ссылку");
      });
    return () => { cancelled = true; };
  }, [char]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copyLink = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast("Публичная ссылка скопирована в буфер обмена", "ok");
    } catch {
      const inp = document.getElementById("share-link-input");
      if (inp) {
        inp.focus();
        inp.select();
        document.execCommand("copy");
        setCopied(true);
        toast("Публичная ссылка скопирована", "ok");
      }
    }
  };

  return (
    <div className="modal-back" onMouseDown={onClose}>
      <div className="modal share-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-title">🔗 ПОДЕЛИТЬСЯ ПЕРСОНАЖЕМ</h3>
          <button type="button" className="modal-x" onClick={onClose} title="Закрыть">×</button>
        </div>

        <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="share-char-sub">
            Персонаж: <b>{charName}</b> — откроется по ссылке в режиме просмотра (без изменения вашего списка).
          </div>

          {err ? (
            <div className="hint" style={{ color: "var(--red)" }}>{err}</div>
          ) : (
            <>
              <div className="share-input-row">
                <input
                  id="share-link-input"
                  className="f-input share-input"
                  readOnly
                  value={url || "Генерация ссылки..."}
                  onClick={(e) => e.target.select()}
                />
                <button type="button" className="f-btn primary" onClick={copyLink} disabled={!url}>
                  {copied ? "✓ Скопировано" : "Копировать"}
                </button>
              </div>
              {hadLocalAvatar ? (
                <div className="hint">
                  Локально загруженная аватарка не включается в ссылку, чтобы ссылка оставалась короткой.
                </div>
              ) : null}
            </>
          )}
        </div>

        <div className="modal-actions" style={{ marginTop: 14, display: "flex", justifyContent: "flex-end" }}>
          <button type="button" className="btn-done" onClick={onClose}>Готово</button>
        </div>
      </div>
    </div>
  );
}
