import React, { useEffect, useState } from "react";
import { getUi, setUi, subscribeUi } from "./uistore.js";
import { CURSOR_COLORS } from "./CursorGlow.jsx";
import { Toggle } from "./ui.jsx";

export const UI_STYLES = [
  {
    id: "default",
    name: "Обычный",
    badge: "Стандарт",
    desc: "Фирменный сбалансированный стиль с мягкими скруглениями и объёмными плашками.",
  },
  {
    id: "strict",
    name: "Строгий",
    badge: "Тактический",
    desc: "Чёткие линии, минимальные скругления, контрастные рамки и деловая геометрия без лишнего блеска.",
  },
  {
    id: "compact",
    name: "Компактный",
    badge: "Плотный",
    desc: "Сильно уменьшенные отступы, компактная шапка и плотные строки — максимум информации на одном экране.",
  },
  {
    id: "hud",
    name: "Контурный HUD",
    badge: "Свечение",
    desc: "Выраженные светящиеся грани в цвете выбранной темы, внутренний отблеск панелей и акцентные цифры.",
  },
  {
    id: "soft",
    name: "Воздушный",
    badge: "Карточный",
    desc: "Крупные плавные скругления, увеличенное пространство между блоками и мягкие объёмные тени.",
  },
  {
    id: "paper",
    name: "Лист бумаги",
    badge: "Ч/Б",
    desc: "Классический светлый чёрно-белый стиль печатного листа персонажа D&D.",
  },
  {
    id: "noslop",
    name: "Чистый (No Slop)",
    badge: "Linear / GitHub",
    desc: "Сдержанный инженерный стиль без градиентов, свечений, пилюль и анимаций подъёма при наведении.",
  },
];

export function ThemeSettingsContent({ ui, setUi, initialTab = "style" }) {
  const [tab, setTab] = useState(initialTab);
  const [styleOpen, setStyleOpen] = useState(false);

  const activeStyle = UI_STYLES.find((s) => s.id === (ui.uiStyle || "default")) || UI_STYLES[0];

  const showStyle = tab === "style" || tab === "all";
  const showCursor = tab === "cursor" || tab === "all";
  const showPills = tab === "pills" || tab === "all";

  return (
    <div className="theme-settings-content">
      {/* Быстрое переключение категорий настроек */}
      <div className="theme-nav-tabs">
        <button
          type="button"
          className={"theme-nav-tab" + (tab === "style" ? " is-active" : "")}
          onClick={() => setTab("style")}
        >
          📐 Стиль
        </button>
        <button
          type="button"
          className={"theme-nav-tab" + (tab === "cursor" ? " is-active" : "")}
          onClick={() => setTab("cursor")}
        >
          🔮 Курсор и сетка
        </button>
        <button
          type="button"
          className={"theme-nav-tab" + (tab === "pills" ? " is-active" : "")}
          onClick={() => setTab("pills")}
        >
          ✨ Плашки и ховер
        </button>
        <button
          type="button"
          className={"theme-nav-tab" + (tab === "all" ? " is-active" : "")}
          onClick={() => setTab("all")}
        >
          📋 Все
        </button>
      </div>

      {/* Секция: Стиль интерфейса */}
      {showStyle && (
        <div className="theme-section">
          <div className="theme-item-info" style={{ marginBottom: 10 }}>
            <div className="theme-item-title">Стиль интерфейса</div>
            <div className="theme-item-desc">
              Меняет внешний вид всего листа персонажа: форму рамок, плотность сетки, типографику и атмосферу панелей.
            </div>
          </div>
          <div className="theme-style-select">
            <button
              type="button"
              className={"theme-style-card theme-style-trigger" + (styleOpen ? " is-open" : "")}
              onClick={() => setStyleOpen((v) => !v)}
              aria-expanded={styleOpen}
            >
              <div className={`theme-style-preview preview-${activeStyle.id}`} aria-hidden="true">
                <div className="tsp-bar" />
                <div className="tsp-cols">
                  <div className="tsp-box" />
                  <div className="tsp-box" />
                </div>
              </div>
              <div className="theme-style-meta">
                <div className="theme-style-head">
                  <span className="theme-style-name">{activeStyle.name}</span>
                  <span className="theme-style-badge">{activeStyle.badge}</span>
                </div>
                <div className="theme-style-desc">{activeStyle.desc}</div>
              </div>
              <span className={"theme-style-arrow" + (styleOpen ? " is-open" : "")} aria-hidden="true">▾</span>
            </button>

            {styleOpen && (
              <div className="theme-style-dropdown">
                {UI_STYLES.map((st) => {
                  const isActive = activeStyle.id === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className={"theme-style-card" + (isActive ? " is-active" : "")}
                      onClick={() => {
                        setUi({ uiStyle: st.id });
                        setStyleOpen(false);
                      }}
                    >
                      <div className={`theme-style-preview preview-${st.id}`} aria-hidden="true">
                        <div className="tsp-bar" />
                        <div className="tsp-cols">
                          <div className="tsp-box" />
                          <div className="tsp-box" />
                        </div>
                      </div>
                      <div className="theme-style-meta">
                        <div className="theme-style-head">
                          <span className="theme-style-name">{st.name}</span>
                          <span className="theme-style-badge">{st.badge}</span>
                        </div>
                        <div className="theme-style-desc">{st.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Секция: Глубокий тёмный фон (в Курсоре и во Всех) */}
      {showCursor && (
        <div className="theme-section">
          <div className="theme-item-row">
            <div className="theme-item-info">
              <div className="theme-item-title">Глубокий тёмный фон</div>
              <div className="theme-item-desc">
                Сверхтёмная обсидиановая палитра для ночной игры, снижения усталости глаз и максимального контраста.
              </div>
            </div>
            <Toggle
              checked={ui.darkerBg !== false}
              onChange={(v) => setUi({ darkerBg: v })}
            />
          </div>
        </div>
      )}

      {/* Секция: Подсветка за курсором и сетка */}
      {showCursor && (
        <div className="theme-section">
          <div className="theme-item-row">
            <div className="theme-item-info">
              <div className="theme-item-title">Подсветка за курсором</div>
              <div className="theme-item-desc">
                Мягкое магическое свечение с плавным шлейфом, следующее за указателем мыши.
              </div>
            </div>
            <Toggle
              checked={ui.cursorGlow !== false}
              onChange={(v) => setUi({ cursorGlow: v })}
            />
          </div>

          {ui.cursorGlow !== false && (
            <div className="theme-suboptions">
              <div className="theme-color-label">Цвет магического свечения:</div>
              <div className="theme-color-grid">
                {Object.values(CURSOR_COLORS).map((c) => {
                  const isActive = (ui.cursorColor || "purple") === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={"theme-color-btn" + (isActive ? " is-active" : "")}
                      onClick={() => setUi({ cursorColor: c.id })}
                    >
                      <span
                        className="theme-color-dot"
                        style={{ background: c.preview, boxShadow: `0 0 8px ${c.preview}` }}
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Размер круга подсветки */}
              <div className="theme-item-row" style={{ marginTop: 14, flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Размер круга подсветки</div>
                  <div className="theme-slider-val">{ui.cursorRadius || 240} px</div>
                </div>
                <div className="theme-item-desc">
                  Регулирует радиус области, в которой подсвечиваются точки и фон вокруг курсора.
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                  <input
                    type="range"
                    min="120"
                    max="460"
                    step="10"
                    value={ui.cursorRadius || 240}
                    onChange={(e) => setUi({ cursorRadius: Number(e.target.value) })}
                    className="theme-range-slider"
                  />
                </div>
                <div className="theme-presets-row">
                  {[
                    { label: "160 px", val: 160 },
                    { label: "240 px", val: 240 },
                    { label: "320 px", val: 320 },
                    { label: "420 px", val: 420 },
                  ].map((p) => (
                    <button
                      key={p.val}
                      type="button"
                      className={"theme-preset-btn" + ((ui.cursorRadius || 240) === p.val ? " is-active" : "")}
                      onClick={() => setUi({ cursorRadius: p.val })}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Сетка из точек */}
              <div className="theme-item-row" style={{ marginTop: 14 }}>
                <div className="theme-item-info">
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Сетка из точек (Dot Matrix)</div>
                  <div className="theme-item-desc">
                    Подсвечивает координатную точечную сетку вокруг курсора при его движении.
                  </div>
                </div>
                <Toggle
                  checked={ui.cursorDotGrid !== false}
                  onChange={(v) => setUi({ cursorDotGrid: v })}
                />
              </div>

              {ui.cursorDotGrid !== false && (
                <div className="theme-item-row" style={{ marginTop: 8, flexDirection: "column", alignItems: "stretch", gap: 8, paddingLeft: 12, borderLeft: "2px solid var(--theme-soft-border2)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div className="theme-item-title" style={{ fontSize: 12.5 }}>Расстояние между точками</div>
                    <div className="theme-slider-val">{ui.cursorDotSpacing || 28} px</div>
                  </div>
                  <div className="theme-item-desc">
                    Регулирует плотность сетки (расстояние между соседними точками на фоне).
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                    <input
                      type="range"
                      min="16"
                      max="56"
                      step="2"
                      value={ui.cursorDotSpacing || 28}
                      onChange={(e) => setUi({ cursorDotSpacing: Number(e.target.value) })}
                      className="theme-range-slider"
                    />
                  </div>
                  <div className="theme-presets-row">
                    {[
                      { label: "18 px", val: 18 },
                      { label: "28 px", val: 28 },
                      { label: "38 px", val: 38 },
                      { label: "48 px", val: 48 },
                    ].map((p) => (
                      <button
                        key={p.val}
                        type="button"
                        className={"theme-preset-btn" + ((ui.cursorDotSpacing || 28) === p.val ? " is-active" : "")}
                        onClick={() => setUi({ cursorDotSpacing: p.val })}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Волна при клике */}
              <div className="theme-item-row" style={{ marginTop: 14 }}>
                <div className="theme-item-info">
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Волна при клике</div>
                  <div className="theme-item-desc">
                    Пульсирующая магическая волна при каждом нажатии мыши.
                  </div>
                </div>
                <Toggle
                  checked={ui.cursorRipple !== false}
                  onChange={(v) => setUi({ cursorRipple: v })}
                />
              </div>

              {/* Точка на острие курсора */}
              <div className="theme-item-row" style={{ marginTop: 14 }}>
                <div className="theme-item-info">
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Точка на острие курсора</div>
                  <div className="theme-item-desc">
                    Световая отметка в точности в месте, куда указывает курсор мыши.
                  </div>
                </div>
                <Toggle
                  checked={!!ui.cursorCenterDot}
                  onChange={(v) => setUi({ cursorCenterDot: v })}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Секция: Эффекты при наведении и подсветка плашек (On Hover & Spotlight) */}
      {showPills && (
        <div className="theme-section">
          <div className="theme-item-row">
            <div className="theme-item-info">
              <div className="theme-item-title">Эффекты при наведении (On Hover)</div>
              <div className="theme-item-desc">
                Анимации, подсветка, свечение контура и смена фона плашек и карточек при наведении мыши.
              </div>
            </div>
            <Toggle
              checked={ui.pillHover !== false}
              onChange={(v) => setUi({ pillHover: v })}
            />
          </div>

          {ui.pillHover !== false && (
            <div className="theme-suboptions">
              {/* Тактильный подъём плашек */}
              <div className="theme-item-row">
                <div className="theme-item-info">
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Тактильный подъём (Hover Lift)</div>
                  <div className="theme-item-desc">
                    Физическое смещение и выдвижение плашек навстречу курсору при наведении.
                  </div>
                </div>
                <Toggle
                  checked={ui.pillHoverLift !== false}
                  onChange={(v) => setUi({ pillHoverLift: v })}
                />
              </div>

              {/* Световой луч (Spotlight) */}
              <div className="theme-item-row" style={{ marginTop: 14 }}>
                <div className="theme-item-info">
                  <div className="theme-item-title" style={{ fontSize: 13 }}>Световой спотлайт (Spotlight)</div>
                  <div className="theme-item-desc">
                    Динамический луч света, следующий за курсором по плашкам навыков, атак, вкладок и панелей.
                  </div>
                </div>
                <Toggle
                  checked={ui.pillSpotlight !== false}
                  onChange={(v) => setUi({ pillSpotlight: v })}
                />
              </div>

              {ui.pillSpotlight !== false && (
                <>
                  {/* Яркость подсветки плашек */}
                  <div className="theme-item-row" style={{ marginTop: 14, flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div className="theme-item-title" style={{ fontSize: 12.5 }}>Яркость подсветки плашек</div>
                      <div className="theme-slider-val">{ui.pillSpotlightIntensity || 70} %</div>
                    </div>
                    <div className="theme-item-desc">
                      Регулирует силу и контрастность светового блика на поверхности плашек.
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                      <input
                        type="range"
                        min="20"
                        max="100"
                        step="5"
                        value={ui.pillSpotlightIntensity || 70}
                        onChange={(e) => setUi({ pillSpotlightIntensity: Number(e.target.value) })}
                        className="theme-range-slider"
                      />
                    </div>
                    <div className="theme-presets-row">
                      {[
                        { label: "35% (мягкая)", val: 35 },
                        { label: "70% (стандарт)", val: 70 },
                        { label: "100% (яркая)", val: 100 },
                      ].map((p) => (
                        <button
                          key={p.val}
                          type="button"
                          className={"theme-preset-btn" + ((ui.pillSpotlightIntensity || 70) === p.val ? " is-active" : "")}
                          onClick={() => setUi({ pillSpotlightIntensity: p.val })}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Размер луча спотлайта на плашках */}
                  <div className="theme-item-row" style={{ marginTop: 14, flexDirection: "column", alignItems: "stretch", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div className="theme-item-title" style={{ fontSize: 12.5 }}>Размер луча на плашках</div>
                      <div className="theme-slider-val">{ui.pillSpotlightRadius || 130} px</div>
                    </div>
                    <div className="theme-item-desc">
                      Ширина светового пятна, освещающего плашку под курсором.
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                      <input
                        type="range"
                        min="70"
                        max="220"
                        step="10"
                        value={ui.pillSpotlightRadius || 130}
                        onChange={(e) => setUi({ pillSpotlightRadius: Number(e.target.value) })}
                        className="theme-range-slider"
                      />
                    </div>
                    <div className="theme-presets-row">
                      {[
                        { label: "80 px", val: 80 },
                        { label: "130 px", val: 130 },
                        { label: "180 px", val: 180 },
                      ].map((p) => (
                        <button
                          key={p.val}
                          type="button"
                          className={"theme-preset-btn" + ((ui.pillSpotlightRadius || 130) === p.val ? " is-active" : "")}
                          onClick={() => setUi({ pillSpotlightRadius: p.val })}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ThemeModal({ onClose }) {
  const [ui, setUiState] = useState(getUi());
  useEffect(() => subscribeUi(setUiState), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleReset = () => {
    if (window.confirm("Сбросить все настройки оформления к значениям по умолчанию?")) {
      setUi({
        darkerBg: true,
        uiStyle: "default",
        cursorGlow: true,
        cursorDotGrid: true,
        cursorDotSpacing: 28,
        cursorRadius: 240,
        cursorColor: "purple",
        cursorRipple: true,
        cursorCenterDot: false,
        pillHover: true,
        pillSpotlight: true,
        pillSpotlightIntensity: 70,
        pillSpotlightRadius: 130,
        pillHoverLift: true,
      });
    }
  };

  return (
    <div className="modal-back" onMouseDown={onClose}>
      <div className="modal theme-modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3 className="modal-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span>🎨</span>
            <span>ОФОРМЛЕНИЕ И ЭФФЕКТЫ</span>
          </h3>
          <button type="button" className="modal-x" onClick={onClose} title="Закрыть">×</button>
        </div>

        <div className="modal-body">
          <ThemeSettingsContent ui={ui} setUi={setUi} />
        </div>

        <div className="modal-actions theme-modal-actions">
          <button
            type="button"
            className="theme-btn-reset"
            onClick={handleReset}
            title="Сбросить все настройки оформления к значениям по умолчанию"
          >
            Сброс
          </button>
          <button type="button" className="btn-done" onClick={onClose}>
            Готово
          </button>
        </div>
      </div>
    </div>
  );
}
