import React, { useState, useEffect } from "react";
import List from "./List.jsx";
import Sheet from "./Sheet.jsx";
import { DiceTower, RollHost } from "./ui.jsx";
import { Toaster, toast } from "./toast.jsx";
import { setSpellIndex } from "./helpers.js";
import { SPELL_BY_ID, addCharacter } from "./store.js";
import { getUi, subscribeUi } from "./uistore.js";
import CursorGlow from "./CursorGlow.jsx";
import ThemeModal from "./ThemeModal.jsx";
import { getShareTokenFromLocation, decodeShareToken, clearShareHash } from "./share.js";

setSpellIndex(SPELL_BY_ID);

export default function App() {
  const [idx, setIdx] = useState(null);
  const [fresh, setFresh] = useState(false);
  const [sharedChar, setSharedChar] = useState(null);
  const [loadingShare, setLoadingShare] = useState(() => Boolean(getShareTokenFromLocation()));
  const [ui, setUiState] = useState(getUi());
  const [showTheme, setShowTheme] = useState(false);

  useEffect(() => subscribeUi(setUiState), []);

  useEffect(() => {
    const loadFromHash = () => {
      const token = getShareTokenFromLocation();
      if (!token) {
        setLoadingShare(false);
        return;
      }
      setLoadingShare(true);
      decodeShareToken(token)
        .then((charObj) => {
          setSharedChar(charObj);
          setIdx(null);
          setFresh(false);
          setLoadingShare(false);
        })
        .catch((err) => {
          setLoadingShare(false);
          toast("Не удалось открыть ссылку: " + (err?.message || "ошибка"), "err");
          clearShareHash();
        });
    };
    loadFromHash();
    window.addEventListener("hashchange", loadFromHash);
    return () => window.removeEventListener("hashchange", loadFromHash);
  }, []);

  useEffect(() => {
    if (ui.darkerBg !== false) {
      document.body.classList.add("darker-bg");
    } else {
      document.body.classList.remove("darker-bg");
    }
  }, [ui.darkerBg]);

  useEffect(() => {
    window.__openThemeModal = () => setShowTheme(true);
    return () => {
      window.__openThemeModal = null;
    };
  }, []);

  return (
    <>
      <CursorGlow />
      <div className="app-main">
        {loadingShare ? (
          <div style={{ padding: 40, textAlign: "center", color: "var(--dim)" }}>Загрузка персонажа…</div>
        ) : sharedChar != null ? (
          <Sheet
            sharedChar={sharedChar}
            readOnly
            back={() => { clearShareHash(); setSharedChar(null); }}
            onSaveCopy={(copy) => {
              const newIdx = addCharacter(copy);
              clearShareHash();
              setSharedChar(null);
              setIdx(newIdx);
              toast("Персонаж сохранён в ваш список", "ok");
            }}
          />
        ) : idx != null ? (
          <Sheet idx={idx} fresh={fresh} onFreshDone={() => setFresh(false)} back={() => { setIdx(null); setFresh(false); }} />
        ) : (
          <List open={(i, isNew) => { setIdx(i); setFresh(!!isNew); }} />
        )}
      </div>
      <DiceTower />
      <RollHost />
      <Toaster />
      {showTheme ? <ThemeModal onClose={() => setShowTheme(false)} /> : null}
    </>
  );
}
