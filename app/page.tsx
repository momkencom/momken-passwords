"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterVaultItems, removeVaultItem, updateVaultItem } from "@/lib/vault.js";
import { generatePassword } from "@/lib/password-generator.js";

type Category = "all" | "logins" | "passkeys" | "codes" | "wifi" | "notes";
type Panel = "vault" | "security" | "devices" | "settings";
type Item = { id: string; title: string; username: string; domain: string; category: Exclude<Category, "all">; updated: string; icon: string };

const seed: Item[] = [
  { id: "github", title: "GitHub", username: "developer@momken.com", domain: "github.com", category: "logins", updated: "قبل ساعتين", icon: "GH" },
  { id: "google", title: "Google", username: "hello@momken.com", domain: "accounts.google.com", category: "passkeys", updated: "أمس", icon: "G" },
  { id: "wifi", title: "شبكة المنزل", username: "Home Network", domain: "Wi-Fi", category: "wifi", updated: "قبل 3 أيام", icon: "⌁" },
  { id: "mail", title: "البريد المهني", username: "team@momken.com", domain: "mail.momken.com", category: "logins", updated: "قبل أسبوع", icon: "M" },
  { id: "otp", title: "رمز التحقق", username: "Workspace", domain: "Authenticator", category: "codes", updated: "قبل أسبوع", icon: "••" },
];

const copy = {
  ar: { vault:"الخزنة",all:"الكل",logins:"كلمات المرور",passkeys:"مفاتيح المرور",codes:"رموز التحقق",wifi:"شبكات Wi-Fi",notes:"ملاحظات آمنة",security:"مركز الأمان",settings:"الإعدادات",devices:"الأجهزة",search:"ابحث في الخزنة",add:"إضافة عنصر",empty:"لا توجد عناصر مطابقة",emptyHint:"جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.",details:"تفاصيل العنصر",username:"اسم المستخدم",website:"الموقع أو النطاق",updated:"آخر تحديث",copy:"نسخ اسم المستخدم",copied:"تم النسخ",addTitle:"إضافة عنصر تجريبي",title:"اسم العنصر",category:"التصنيف",cancel:"إلغاء",save:"إضافة للخزنة التجريبية",demo:"معاينة ببيانات محلية",demoHint:"واجهة تجريبية فقط؛ لا تحفظ كلمات مرور حقيقية ولا تتصل بخادم.",secure:"خصوصيتك أولويتنا",secureHint:"تظل بيانات المعاينة داخل الصفحة فقط.",language:"English",theme:"تبديل المظهر",noSelection:"اختر عنصراً لعرض تفاصيله",count:"عناصر محفوظة",required:"أدخل اسم العنصر واسم المستخدم.",coming:"هذه الميزة ضمن مرحلة لاحقة.",clipboardError:"تعذر النسخ من هذا المتصفح",securityCenter:"مركز الأمان",securityPreview:"مراجعة حالة الحماية والميزات الأمنية المتاحة.",devicesTitle:"الأجهزة",devicesPreview:"إدارة الأجهزة التي تصل إلى خزنتك بعد تفعيل الحساب والمزامنة.",currentDevice:"معاينة هذا المتصفح",notRegistered:"لم يتم تسجيل أجهزة في هذه المعاينة.",settingsTitle:"الإعدادات",settingsPreview:"تحكم في المظهر المحلي ولغة الواجهة.",appearance:"المظهر",darkMode:"داكن",lightMode:"فاتح",languageSetting:"لغة الواجهة",backToVault:"العودة إلى الخزنة",notEnabled:"غير مفعّل في المعاينة",noScan:"لا تُفحص كلمات مرور حقيقية هنا؛ لا توجد بيانات اعتماد محفوظة.",deviceInfo:"تسجيل الأجهزة والمزامنة غير متاحين في النسخة التجريبية.",passwordGenerator:"مولّد كلمات المرور",generatorTitle:"إنشاء كلمة مرور قوية",length:"الطول",lowercase:"أحرف صغيرة",uppercase:"أحرف كبيرة",numbers:"أرقام",symbols:"رموز",generate:"إنشاء جديد",copyPassword:"نسخ كلمة المرور",generatedWarning:"تُنشأ الكلمة على هذا الجهاز فقط ولا تُحفظ في الخزنة.",edit:"تعديل",delete:"حذف",update:"حفظ التعديلات",editTitle:"تعديل عنصر تجريبي",deleteConfirm:"هل تريد حذف هذا العنصر التجريبي؟",deleted:"تم حذف العنصر." },
  en: { vault:"Vault",all:"All items",logins:"Passwords",passkeys:"Passkeys",codes:"Verification codes",wifi:"Wi-Fi",notes:"Secure notes",security:"Security center",settings:"Settings",devices:"Devices",search:"Search your vault",add:"Add item",empty:"No matching items",emptyHint:"Try another search or choose a different category.",details:"Item details",username:"Username",website:"Website or domain",updated:"Last updated",copy:"Copy username",copied:"Copied",addTitle:"Add demo item",title:"Item name",category:"Category",cancel:"Cancel",save:"Add to demo vault",demo:"Local demo preview",demoHint:"Demo interface only; it does not store real passwords or connect to a server.",secure:"Your privacy comes first",secureHint:"Preview data stays in this page only.",language:"العربية",theme:"Toggle appearance",noSelection:"Select an item to see its details",count:"saved items",required:"Enter an item name and username.",coming:"This feature is planned for a later phase.",clipboardError:"Clipboard access is unavailable",securityCenter:"Security center",securityPreview:"Review protection status and available security capabilities.",devicesTitle:"Devices",devicesPreview:"Manage devices that access your vault after account and sync are enabled.",currentDevice:"This browser preview",notRegistered:"No devices are registered in this preview.",settingsTitle:"Settings",settingsPreview:"Control the local appearance and interface language.",appearance:"Appearance",darkMode:"Dark",lightMode:"Light",languageSetting:"Interface language",backToVault:"Back to vault",notEnabled:"Not enabled in preview",noScan:"No real passwords are scanned here; no credentials are stored.",deviceInfo:"Device enrollment and sync are unavailable in this demo.",passwordGenerator:"Password generator",generatorTitle:"Generate a strong password",length:"Length",lowercase:"Lowercase",uppercase:"Uppercase",numbers:"Numbers",symbols:"Symbols",generate:"Generate new",copyPassword:"Copy password",generatedWarning:"Generated locally on this device and not saved to the vault.",edit:"Edit",delete:"Delete",update:"Save changes",editTitle:"Edit demo item",deleteConfirm:"Delete this demo item?",deleted:"Item deleted." },
} as const;

const categories: Category[] = ["all","logins","passkeys","codes","wifi","notes"];
const glyph: Record<Category,string> = {all:"▦",logins:"▤",passkeys:"⌘",codes:"◷",wifi:"⌁",notes:"▧"};

export default function VaultPage() {
  const [locale,setLocale] = useState<"ar"|"en">("ar");
  const generatorDialogRef = useRef<HTMLDialogElement>(null);
  const generatorLauncherRef = useRef<HTMLButtonElement>(null);
  const itemDialogRef = useRef<HTMLDialogElement>(null);
  const itemLauncherRef = useRef<HTMLButtonElement>(null);
  const [activePanel,setActivePanel] = useState<Panel>("vault");
  const [dark,setDark] = useState(true);
  const [category,setCategory] = useState<Category>("all");
  const [query,setQuery] = useState("");
  const [items,setItems] = useState(seed);
  const [selectedId,setSelectedId] = useState("github");
  const [adding,setAdding] = useState(false);
  const [editingId,setEditingId] = useState<string|null>(null);
  const [generatorOpen,setGeneratorOpen] = useState(false);
  const [passwordLength,setPasswordLength] = useState(20);
  const [generatorOptions,setGeneratorOptions] = useState({lowercase:true,uppercase:true,numbers:true,symbols:true});
  const [generatedPassword,setGeneratedPassword] = useState("");
  const [title,setTitle] = useState("");
  const [username,setUsername] = useState("");
  const [domain,setDomain] = useState("");
  const [newCategory,setNewCategory] = useState<Exclude<Category,"all">>("logins");
  const [notice,setNotice] = useState("");
  const t = copy[locale];
  const rtl = locale === "ar";
  const shown = useMemo(() => filterVaultItems(items,category,query) as Item[],[items,category,query]);
  const selected = shown.find(item => item.id === selectedId) ?? shown[0];

  useEffect(() => {
    const dialog = generatorDialogRef.current;
    if (!dialog) return;
    if (generatorOpen && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>("[data-dialog-autofocus]")?.focus();
    }
    if (!generatorOpen && dialog.open) dialog.close();
  }, [generatorOpen]);

  useEffect(() => {
    const dialog = itemDialogRef.current;
    if (!dialog) return;
    if (adding && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>("[data-dialog-autofocus]")?.focus();
    }
    if (!adding && dialog.open) dialog.close();
  }, [adding]);

  function openAdd() {
    setEditingId(null); setTitle(""); setUsername(""); setDomain(""); setNewCategory("logins"); setAdding(true);
  }

  function openEdit() {
    if (!selected) return;
    setEditingId(selected.id); setTitle(selected.title); setUsername(selected.username); setDomain(selected.domain); setNewCategory(selected.category); setAdding(true);
  }

  function deleteSelected() {
    if (!selected || !window.confirm(t.deleteConfirm)) return;
    setItems(current => removeVaultItem(current,selected.id));
    setSelectedId(""); setNotice(t.deleted);
  }

  function addItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !username.trim()) { setNotice(t.required); return; }
    const changes = { title:title.trim(), username:username.trim(), domain:domain.trim() || "—", category:newCategory, updated:rtl?"الآن":"Just now", icon:title.trim().slice(0,2).toUpperCase() };
    if (editingId) {
      setItems(current => updateVaultItem(current,editingId,changes));
      setSelectedId(editingId);
    } else {
      const item: Item = { id:crypto.randomUUID(), ...changes };
      setItems(current => [item,...current]); setSelectedId(item.id);
    }
    setCategory("all"); setQuery(""); setTitle(""); setUsername(""); setDomain(""); setEditingId(null); setAdding(false); setNotice("");
  }

  function closeGenerator() { setGeneratorOpen(false); setGeneratedPassword(""); }

  function createGeneratedPassword() {
    try {
      setGeneratedPassword(generatePassword({length:passwordLength,...generatorOptions}));
      setNotice("");
    } catch {
      setGeneratedPassword("");
      setNotice(locale==="ar"?"اختر مجموعة أحرف واحدة على الأقل":"Select at least one character group");
    }
  }

  async function copyGeneratedPassword() {
    if (!generatedPassword) return;
    try { await navigator.clipboard.writeText(generatedPassword); setNotice(t.copied); }
    catch { setNotice(t.clipboardError); }
  }

  async function copyUsername() {
    if (!selected) return;
    try { await navigator.clipboard.writeText(selected.username); setNotice(t.copied); window.setTimeout(()=>setNotice(""),1800); }
    catch { setNotice(t.clipboardError); }
  }

  return <main className={`app-shell ${dark?"theme-dark":"theme-light"}`} dir={rtl?"rtl":"ltr"} lang={locale}>
    <a className="skip-link" href="#main-content">{rtl?"تجاوز إلى المحتوى":"Skip to content"}</a>
    <aside className="sidebar">
      <a className="brand" href="#" aria-label="Momken Passwords"><span className="brand-mark">m</span><span><strong>momken</strong><small>passwords</small></span></a>
      <div className="sidebar-label">{t.vault}</div>
      <nav className="category-nav" aria-label={t.vault}>{categories.map(key=><button key={key} className={`nav-item ${category===key&&activePanel==="vault"?"active":""}`} onClick={()=>{setCategory(key);setActivePanel("vault");}} aria-current={activePanel==="vault"&&category===key?"page":undefined}><span className="nav-icon" aria-hidden="true">{glyph[key]}</span><span>{t[key]}</span>{key==="all"&&<span className="nav-count">{items.length}</span>}</button>)}</nav>
      <div className="sidebar-divider"/>
      <div className="utility-nav">
        <button className={`nav-item muted-nav ${activePanel==="security"?"active":""}`} onClick={()=>setActivePanel("security")} aria-current={activePanel==="security"?"page":undefined}><span className="nav-icon" aria-hidden="true">◈</span>{t.security}</button>
        <button className={`nav-item muted-nav ${activePanel==="devices"?"active":""}`} onClick={()=>setActivePanel("devices")} aria-current={activePanel==="devices"?"page":undefined}><span className="nav-icon" aria-hidden="true">▣</span>{t.devices}</button>
        <button className={`nav-item muted-nav ${activePanel==="settings"?"active":""}`} onClick={()=>setActivePanel("settings")} aria-current={activePanel==="settings"?"page":undefined}><span className="nav-icon" aria-hidden="true">⚙</span>{t.settings}</button>
      </div>
      <div className="sidebar-spacer"/>
      <div className="privacy-card"><span className="privacy-icon">✳</span><strong>{t.secure}</strong><p>{t.secureHint}</p></div>
      <div className="profile-row"><span className="avatar">M</span><span><strong>Momken demo</strong><small>{t.demo}</small></span><span className="online-dot"/></div>
    </aside>
    <section className="workspace">
      <header className="topbar"><div className="breadcrumb"><span>{t.vault}</span><span className="crumb-separator">/</span><strong>{activePanel==="vault"?t[category]:t[activePanel]}</strong></div><div className="top-actions"><button className="icon-button" onClick={()=>setLocale(rtl?"en":"ar")} aria-label={t.language} title={t.language}>文</button><button className="icon-button" onClick={()=>setDark(value=>!value)} aria-label={t.theme} title={t.theme}>{dark?"☼":"☾"}</button><span className="top-avatar">M</span></div></header>
      <div className="content-area" id="main-content" tabIndex={-1}>
        <div className="page-heading"><div><div className="eyebrow">{t.demo}</div><h1>{activePanel==="vault"?t[category]:t[activePanel]}</h1><p>{items.length} {t.count}</p></div><div className="heading-actions">{activePanel==="vault"&&<><button ref={generatorLauncherRef} className="secondary-button" onClick={()=>{setGeneratorOpen(true);createGeneratedPassword();}}><span>✳</span>{t.passwordGenerator}</button><button ref={itemLauncherRef} className="primary-button" onClick={openAdd}><span>＋</span>{t.add}</button></>}{activePanel!=="vault"&&<button className="secondary-button" onClick={()=>setActivePanel("vault")}>{t.backToVault}</button>}</div></div>
        {activePanel==="security"&&<section className="management-panel"><article className="management-card management-intro"><span className="management-icon">◈</span><div><span className="eyebrow">{t.demo}</span><h2>{t.securityCenter}</h2><p>{t.securityPreview}</p></div></article><div className="management-grid"><article className="management-card"><strong>{rtl?"تشفير الخزنة":"Vault encryption"}</strong><span className="status-pending">{t.notEnabled}</span><p>{rtl?"لن يتم تفعيل التشفير قبل مراجعة البروتوكول الأمني المستقلة.":"Encryption stays gated until the protocol receives independent security review."}</p></article><article className="management-card"><strong>{rtl?"فحص كلمات المرور":"Password health"}</strong><span className="status-pending">{t.notEnabled}</span><p>{t.noScan}</p></article><article className="management-card"><strong>{rtl?"المصادقة ومفاتيح المرور":"Authentication and passkeys"}</strong><span className="status-pending">{t.notEnabled}</span><p>{rtl?"لم يتم ربط حساب أو خدمة مصادقة في هذه المرحلة.":"No account or authentication service is connected in this phase."}</p></article></div></section>}
        {activePanel==="devices"&&<section className="management-panel"><article className="management-card management-intro"><span className="management-icon">▣</span><div><span className="eyebrow">{t.demo}</span><h2>{t.devicesTitle}</h2><p>{t.devicesPreview}</p></div></article><article className="management-card device-preview"><span className="device-icon">▱</span><div><strong>{t.currentDevice}</strong><p>{t.notRegistered}</p><span className="status-pending">{t.notEnabled}</span></div></article><p className="management-note">{t.deviceInfo}</p></section>}
        {activePanel==="settings"&&<section className="management-panel"><article className="management-card management-intro"><span className="management-icon">⚙</span><div><span className="eyebrow">{t.demo}</span><h2>{t.settingsTitle}</h2><p>{t.settingsPreview}</p></div></article><div className="management-grid"><article className="management-card setting-row"><div><strong>{t.appearance}</strong><p>{rtl?"اختر المظهر المناسب لك.":"Choose your preferred appearance."}</p></div><div className="setting-actions"><button className={dark?"selected-setting":""} onClick={()=>setDark(true)}>{t.darkMode}</button><button className={!dark?"selected-setting":""} onClick={()=>setDark(false)}>{t.lightMode}</button></div></article><article className="management-card setting-row"><div><strong>{t.languageSetting}</strong><p>{rtl?"العربية أو الإنجليزية.":"Arabic or English."}</p></div><button className="secondary-button" onClick={()=>setLocale(rtl?"en":"ar")}>{t.language}</button></article></div></section>}
        {activePanel==="vault"&&<div className="vault-layout">
          <section className="list-panel" aria-label={t.vault}>
            <label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={event=>setQuery(event.target.value)} placeholder={t.search} aria-label={t.search}/>{query&&<button type="button" onClick={()=>setQuery("")} aria-label={rtl?"مسح البحث":"Clear search"}>×</button>}</label>
            <div className="list-meta"><span>{shown.length} {rtl?"نتيجة":"results"}</span><span>↕</span></div>
            <div className="credential-list">{shown.map(item=><button key={item.id} className={`credential-row ${selected?.id===item.id?"selected":""}`} onClick={()=>setSelectedId(item.id)} aria-pressed={selected?.id===item.id}><span className={`item-icon icon-${item.category}`}>{item.icon}</span><span className="credential-copy"><strong>{item.title}</strong><small dir="auto">{item.username}</small></span><span className="row-chevron" aria-hidden="true">{rtl?"‹":"›"}</span></button>)}{shown.length===0&&<div className="empty-state"><span>⌕</span><strong>{t.empty}</strong><p>{t.emptyHint}</p></div>}</div>
          </section>
          <section className="detail-panel" aria-live="polite">{selected?<><div className="detail-topline"><span>{t.details}</span><span className="secure-pill"><i/>{rtl?"عنصر تجريبي":"Demo item"}</span></div><div className="detail-hero"><span className={`detail-icon icon-${selected.category}`}>{selected.icon}</span><h2>{selected.title}</h2><p dir="auto">{selected.domain}</p></div><div className="detail-fields"><div className="field-row"><div><small>{t.username}</small><strong dir="auto">{selected.username}</strong></div><button className="copy-button" onClick={copyUsername} aria-label={t.copy}>▢</button></div><div className="field-row"><div><small>{t.website}</small><strong dir="auto">{selected.domain}</strong></div></div><div className="field-row"><div><small>{t.updated}</small><strong>{selected.updated}</strong></div></div></div><div className="detail-actions"><button className="secondary-button" onClick={openEdit}>{t.edit}</button><button className="danger-button" onClick={deleteSelected}>{t.delete}</button></div><div className="detail-footer"><span className="lock-symbol">♧</span><span>{t.demoHint}</span></div></>:<div className="empty-detail"><span>◌</span><strong>{t.noSelection}</strong></div>}</section>
        </div>}
        {notice&&<div className="toast" role="status">{notice}</div>}
      </div>
    </section>
    <dialog ref={generatorDialogRef} className="add-modal generator-modal" aria-labelledby="generator-heading" onCancel={closeGenerator} onClose={()=>generatorLauncherRef.current?.focus()} onClick={event=>{if(event.target===event.currentTarget)closeGenerator();}}><div className="modal-heading"><div><span className="eyebrow">{t.passwordGenerator}</span><h2 id="generator-heading">{t.generatorTitle}</h2></div><button className="icon-button" onClick={closeGenerator} aria-label={t.cancel}>×</button></div><div className="generator-output"><input data-dialog-autofocus aria-label={t.generatedWarning} readOnly value={generatedPassword}/><button type="button" className="copy-button" onClick={copyGeneratedPassword} aria-label={t.copyPassword}>▢</button></div><label className="generator-length">{t.length}<strong>{passwordLength}</strong><input type="range" min="8" max="64" value={passwordLength} onChange={event=>setPasswordLength(Number(event.target.value))}/></label><div className="generator-options">{(["lowercase","uppercase","numbers","symbols"] as const).map(key=><label className="generator-option" key={key}><input type="checkbox" checked={generatorOptions[key]} onChange={event=>setGeneratorOptions(current=>({...current,[key]:event.target.checked}))}/><span>{t[key]}</span></label>)}</div><p className="modal-note">{t.generatedWarning}</p><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setGeneratorOpen(false)}>{t.cancel}</button><button type="button" className="primary-button" onClick={createGeneratedPassword}>{t.generate}</button></div></dialog>
    <dialog ref={itemDialogRef} className="add-modal" aria-labelledby="add-heading" onCancel={()=>setAdding(false)} onClose={()=>itemLauncherRef.current?.focus()} onClick={event=>{if(event.target===event.currentTarget)setAdding(false);}}><div className="modal-heading"><div><span className="eyebrow">{t.demo}</span><h2 id="add-heading">{editingId?t.editTitle:t.addTitle}</h2></div><button className="icon-button" onClick={()=>setAdding(false)} aria-label={t.cancel}>×</button></div><form onSubmit={addItem}><label>{t.title}<input data-dialog-autofocus value={title} onChange={event=>setTitle(event.target.value)} required/></label><label>{t.username}<input value={username} onChange={event=>setUsername(event.target.value)} required dir="auto"/></label><label>{t.website}<input value={domain} onChange={event=>setDomain(event.target.value)} dir="auto"/></label><label>{t.category}<select value={newCategory} onChange={event=>setNewCategory(event.target.value as Exclude<Category,"all">)}>{categories.filter((key):key is Exclude<Category,"all">=>key!=="all").map(key=><option key={key} value={key}>{t[key]}</option>)}</select></label><p className="modal-note">{t.demoHint}</p><div className="modal-actions"><button type="button" className="secondary-button" onClick={()=>setAdding(false)}>{t.cancel}</button><button type="submit" className="primary-button">{editingId?t.update:t.save}</button></div></form></dialog>
  </main>;
}
