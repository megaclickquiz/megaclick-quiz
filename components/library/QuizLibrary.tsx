"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Plus, LayoutGrid, List, SlidersHorizontal, Settings2,
  MoreHorizontal, Pencil, Copy, Trash2, Clock3, Users, Sparkles,
  X, ArrowUpDown, BookOpen, LogOut, ChevronDown, Play, Archive,
} from "lucide-react";
import SignOutButton from "@/components/SignOutButton";
import { getAuthClient } from "@/lib/supabase/auth-client";

type Quiz = {
  id: string; title: string; description: string; status: string;
  created_at: string; updated_at: string; owner_id: string;
  shared_permission?: string;
};

const copy: Record<string, Record<string, string>> = {
  he: { title:"ספריית החידונים", subtitle:"כל הרעיונות, המשחקים והחידונים שלך — במקום אחד.", all:"כל החידונים", shared:"שותפו איתי", create:"חידון חדש", search:"חיפוש חידונים...", recent:"עודכנו לאחרונה", oldest:"הישנים ביותר", name:"לפי שם", cards:"כרטיסים", list:"רשימה", empty:"הספרייה שלך מתחילה כאן", emptyText:"צור את החידון הראשון שלך והפוך רעיון למשחק שאנשים ירצו לשחק.", createFirst:"יצירת החידון הראשון", nameLabel:"שם החידון", description:"תיאור קצר (לא חובה)", cancel:"חזרה לספרייה", createNow:"צור חידון", draft:"טיוטה", published:"פורסם", archived:"בארכיון", edit:"עריכה", duplicate:"יצירת עותק", delete:"העברה לסל המחזור", owner:"שלי", sharedBadge:"שותף איתי", setup:"צריך להשלים את הקמת ספריית החידונים", setupText:"טבלאות הספרייה עדיין לא הותקנו ב־Supabase. התקן את קובץ ה־SQL המצורף לענף העבודה, ואז רענן את הדף.", error:"לא הצלחנו לבצע את הפעולה. נסה שוב.", noResults:"לא נמצאו חידונים מתאימים.", deleting:"מוחק...", saving:"יוצר..." },
  en: { title:"Quiz library", subtitle:"All your ideas, games and quizzes — in one place.", all:"All quizzes", shared:"Shared with me", create:"New quiz", search:"Search quizzes...", recent:"Recently updated", oldest:"Oldest first", name:"Name", cards:"Cards", list:"List", empty:"Your library starts here", emptyText:"Create your first quiz and turn an idea into a game people love to play.", createFirst:"Create your first quiz", nameLabel:"Quiz name", description:"Short description (optional)", cancel:"Back to library", createNow:"Create quiz", draft:"Draft", published:"Published", archived:"Archived", edit:"Edit", duplicate:"Make a copy", delete:"Move to trash", owner:"Mine", sharedBadge:"Shared with me", setup:"Quiz library setup required", setupText:"The library tables have not been installed in Supabase yet. Run the SQL setup file from this branch, then refresh.", error:"We couldn't complete that action. Try again.", noResults:"No matching quizzes found.", deleting:"Deleting...", saving:"Creating..." },
  es: {title:"Biblioteca de cuestionarios",subtitle:"Todas tus ideas y juegos en un solo lugar.",all:"Todos",shared:"Compartidos conmigo",create:"Nuevo cuestionario",search:"Buscar cuestionarios...",recent:"Actualizados recientemente",oldest:"Más antiguos",name:"Nombre",cards:"Tarjetas",list:"Lista",empty:"Tu biblioteca empieza aquí",emptyText:"Crea tu primer cuestionario.",createFirst:"Crear el primero",nameLabel:"Nombre",description:"Descripción (opcional)",cancel:"Volver",createNow:"Crear",draft:"Borrador",published:"Publicado",archived:"Archivado",edit:"Editar",duplicate:"Hacer copia",delete:"Mover a papelera",owner:"Mío",sharedBadge:"Compartido",setup:"Falta configurar la biblioteca",setupText:"Instala el SQL de la biblioteca en Supabase y actualiza.",error:"No se pudo completar. Inténtalo de nuevo.",noResults:"No hay resultados.",deleting:"Eliminando...",saving:"Creando..."},
  fr: {title:"Bibliothèque de quiz",subtitle:"Toutes vos idées et vos jeux au même endroit.",all:"Tous les quiz",shared:"Partagés avec moi",create:"Nouveau quiz",search:"Rechercher...",recent:"Récemment modifiés",oldest:"Plus anciens",name:"Nom",cards:"Cartes",list:"Liste",empty:"Votre bibliothèque commence ici",emptyText:"Créez votre premier quiz.",createFirst:"Créer mon premier quiz",nameLabel:"Nom du quiz",description:"Description (facultative)",cancel:"Retour",createNow:"Créer",draft:"Brouillon",published:"Publié",archived:"Archivé",edit:"Modifier",duplicate:"Créer une copie",delete:"Mettre à la corbeille",owner:"À moi",sharedBadge:"Partagé",setup:"Configuration requise",setupText:"Installez le SQL de la bibliothèque dans Supabase puis actualisez.",error:"Une erreur est survenue.",noResults:"Aucun résultat.",deleting:"Suppression...",saving:"Création..."},
  de: {title:"Quiz-Bibliothek",subtitle:"Alle Ideen und Spiele an einem Ort.",all:"Alle Quizze",shared:"Mit mir geteilt",create:"Neues Quiz",search:"Quiz suchen...",recent:"Zuletzt aktualisiert",oldest:"Älteste zuerst",name:"Name",cards:"Karten",list:"Liste",empty:"Deine Bibliothek beginnt hier",emptyText:"Erstelle dein erstes Quiz.",createFirst:"Erstes Quiz erstellen",nameLabel:"Quizname",description:"Kurzbeschreibung (optional)",cancel:"Zurück",createNow:"Quiz erstellen",draft:"Entwurf",published:"Veröffentlicht",archived:"Archiviert",edit:"Bearbeiten",duplicate:"Kopie erstellen",delete:"In Papierkorb verschieben",owner:"Mein",sharedBadge:"Geteilt",setup:"Einrichtung erforderlich",setupText:"Installiere das Bibliotheks-SQL in Supabase und lade die Seite neu.",error:"Aktion fehlgeschlagen.",noResults:"Keine passenden Quizze.",deleting:"Wird gelöscht...",saving:"Wird erstellt..."},
  ar: {title:"مكتبة الاختبارات",subtitle:"كل أفكارك وألعابك في مكان واحد.",all:"كل الاختبارات",shared:"تمت مشاركتها معي",create:"اختبار جديد",search:"ابحث عن اختبار...",recent:"آخر تحديث",oldest:"الأقدم أولاً",name:"الاسم",cards:"بطاقات",list:"قائمة",empty:"مكتبتك تبدأ من هنا",emptyText:"أنشئ اختبارك الأول وحوّل فكرتك إلى لعبة.",createFirst:"إنشاء أول اختبار",nameLabel:"اسم الاختبار",description:"وصف مختصر (اختياري)",cancel:"العودة للمكتبة",createNow:"إنشاء",draft:"مسودة",published:"منشور",archived:"مؤرشف",edit:"تعديل",duplicate:"إنشاء نسخة",delete:"نقل إلى سلة المهملات",owner:"لي",sharedBadge:"مشارك",setup:"يلزم إعداد المكتبة",setupText:"ثبّت ملف SQL في Supabase ثم حدّث الصفحة.",error:"تعذر إكمال العملية.",noResults:"لا توجد نتائج.",deleting:"جارٍ الحذف...",saving:"جارٍ الإنشاء..."},
};
const common = { title:"Quiz library",subtitle:"All your ideas and games in one place.",all:"All quizzes",shared:"Shared with me",create:"New quiz",search:"Search quizzes...",recent:"Recently updated",oldest:"Oldest first",name:"Name",cards:"Cards",list:"List",empty:"Your library starts here",emptyText:"Create your first quiz.",createFirst:"Create your first quiz",nameLabel:"Quiz name",description:"Short description (optional)",cancel:"Back to library",createNow:"Create quiz",draft:"Draft",published:"Published",archived:"Archived",edit:"Edit",duplicate:"Make a copy",delete:"Move to trash",owner:"Mine",sharedBadge:"Shared with me",setup:"Library setup required",setupText:"Install the library SQL in Supabase, then refresh.",error:"Something went wrong.",noResults:"No matching quizzes.",deleting:"Deleting...",saving:"Creating..."};

export default function QuizLibrary({ language, initialOwned, initialShared, setupRequired }: {
  language:string; initialOwned:Quiz[]; initialShared:Quiz[]; setupRequired:boolean;
}) {
  const t = copy[language] ?? common;
  const router = useRouter();
  const [owned,setOwned] = useState(initialOwned);
  const [shared,setShared] = useState(initialShared);
  const [tab,setTab] = useState<"all"|"shared">("all");
  const [view,setView] = useState<"grid"|"list">("grid");
  const [sort,setSort] = useState("recent");
  const [query,setQuery] = useState("");
  const [modal,setModal] = useState(false);
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const all = useMemo(()=>[...owned,...shared.filter(q=>!owned.some(o=>o.id===q.id))], [owned,shared]);
  const source = tab==="shared" ? shared : all;
  const filtered = useMemo(()=>{
    const rows=source.filter(q=>`${q.title} ${q.description}`.toLowerCase().includes(query.toLowerCase()));
    return rows.sort((a,b)=>sort==="name"?a.title.localeCompare(b.title):sort==="oldest"?new Date(a.updated_at).getTime()-new Date(b.updated_at).getTime():new Date(b.updated_at).getTime()-new Date(a.updated_at));
  },[source,query,sort]);

  async function createQuiz() {
    if(!title.trim() || busy) return;
    setBusy(true); setError("");
    const client=getAuthClient();
    const {data:{user}}=await client.auth.getUser();
    if(!user){setError(t.error);setBusy(false);return;}
    const {data,error:insertError}=await client.from("quizzes").insert({owner_id:user.id,title:title.trim(),description:description.trim(),status:"draft"}).select("id,title,description,status,created_at,updated_at,owner_id").single();
    if(insertError || !data){setError(t.error);setBusy(false);return;}
    setOwned(current=>[data as Quiz,...current]); setModal(false); setTitle(""); setDescription(""); setBusy(false); router.refresh();
  }
  async function duplicateQuiz(quiz:Quiz) {
    const client=getAuthClient(); const {data:{user}}=await client.auth.getUser(); if(!user) return;
    const {data,error:copyError}=await client.from("quizzes").insert({owner_id:user.id,title:`${quiz.title} (copy)`,description:quiz.description,status:"draft",content:quiz.content ?? {}}).select("id,title,description,status,content,created_at,updated_at,owner_id").single();
    if(copyError||!data){setError(t.error);return;} setOwned(current=>[data as Quiz,...current]);
  }
  async function moveToTrash(quiz:Quiz) {
    if(quiz.owner_id===undefined) return;
    const {error:deleteError}=await getAuthClient().from("quizzes").update({deleted_at:new Date().toISOString()}).eq("id",quiz.id);
    if(deleteError){setError(t.error);return;} setOwned(current=>current.filter(q=>q.id!==quiz.id));
  }

  return <main className="min-h-screen bg-[#080a12] text-white">
    <div className="pointer-events-none fixed inset-0 overflow-hidden"><div className="absolute -top-48 right-[-8rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/10 blur-[130px]"/><div className="absolute bottom-0 left-[-8rem] h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[120px]"/></div>
    <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-8 lg:px-12">
      <header className="mb-12 flex items-center justify-between border-b border-white/[0.08] pb-5">
        <a href={`/${language}`} className="flex items-center gap-3 text-lg font-black tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg shadow-violet-950/40"><Sparkles size={21}/></span>MegaClick <span className="text-white/35">/ Studio</span></a>
        <div className="flex items-center gap-2"><button type="button" aria-label="Settings" className="rounded-xl border border-white/10 p-3 text-white/65 hover:bg-white/5"><Settings2 size={18}/></button><SignOutButton language={language}/></div>
      </header>
      <section className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-bold text-violet-200"><BookOpen size={13}/> CREATOR STUDIO</div><h1 className="text-4xl font-black tracking-tight sm:text-5xl">{t.title}</h1><p className="mt-3 max-w-xl text-base text-slate-400">{t.subtitle}</p></div>
        <button onClick={()=>setModal(true)} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-6 py-4 font-bold shadow-xl shadow-violet-950/40 transition hover:-translate-y-0.5 hover:brightness-110"><Plus size={19}/>{t.create}</button>
      </section>
      {setupRequired && <div role="alert" className="mb-6 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-5"><h2 className="font-bold text-amber-100">{t.setup}</h2><p className="mt-1 text-sm text-amber-100/70">{t.setupText}</p><a className="mt-3 inline-block underline" href="https://github.com/megaclickquiz/megaclick-quiz/blob/feature/quiz-library/supabase/library/CREATE_QUIZ_LIBRARY.sql" target="_blank" rel="noreferrer">Open SQL setup</a></div>}
      <section className="rounded-[28px] border border-white/[0.08] bg-white/[0.025] p-3 shadow-2xl shadow-black/20 sm:p-5">
        <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1 rounded-2xl bg-black/25 p-1"><button onClick={()=>setTab("all")} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab==="all"?"bg-white/10 text-white":"text-slate-400 hover:text-white"}`}>{t.all}<span className="ms-2 text-xs text-slate-500">{all.length}</span></button><button onClick={()=>setTab("shared")} className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${tab==="shared"?"bg-white/10 text-white":"text-slate-400 hover:text-white"}`}>{t.shared}<span className="ms-2 text-xs text-slate-500">{shared.length}</span></button></div>
          <div className="flex flex-col gap-2 sm:flex-row"><label className="relative min-w-0 flex-1 sm:w-64"><Search className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-500" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search} className="w-full rounded-xl border border-white/10 bg-black/25 py-3 pe-3 ps-10 text-sm outline-none placeholder:text-slate-600 focus:border-violet-400/60"/></label><label className="relative"><ArrowUpDown className="absolute start-3 top-1/2 -translate-y-1/2 text-slate-500" size={15}/><select value={sort} onChange={e=>setSort(e.target.value)} className="w-full appearance-none rounded-xl border border-white/10 bg-[#101321] py-3 ps-9 pe-8 text-sm text-slate-300 outline-none"><option value="recent">{t.recent}</option><option value="oldest">{t.oldest}</option><option value="name">{t.name}</option></select></label><div className="flex rounded-xl border border-white/10 bg-black/25 p-1"><button aria-label={t.cards} onClick={()=>setView("grid")} className={`rounded-lg p-2 ${view==="grid"?"bg-white/10 text-white":"text-slate-500"}`}><LayoutGrid size={17}/></button><button aria-label={t.list} onClick={()=>setView("list")} className={`rounded-lg p-2 ${view==="list"?"bg-white/10 text-white":"text-slate-500"}`}><List size={17}/></button></div></div>
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
        {filtered.length===0 ? <div className="grid min-h-[340px] place-items-center px-5 py-12 text-center"><div className="max-w-md"><div className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-3xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Sparkles size={34}/></div><h2 className="text-2xl font-extrabold">{query?t.noResults:t.empty}</h2><p className="mt-3 leading-7 text-slate-400">{query?"":t.emptyText}</p>{!query&&<button onClick={()=>setModal(true)} className="mt-6 rounded-xl bg-white px-5 py-3 font-bold text-slate-950 transition hover:bg-violet-100">{t.createFirst}</button>}</div></div> :
          <div className={view==="grid"?"grid gap-4 pt-5 sm:grid-cols-2 xl:grid-cols-3":"flex flex-col gap-3 pt-5"}>
            {filtered.map(quiz=><article key={quiz.id} className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111522]/90 p-5 transition hover:-translate-y-0.5 hover:border-violet-300/30 hover:bg-[#151a2a] ${view==="list"?"flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between":""}`}>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/40 to-transparent opacity-0 transition group-hover:opacity-100"/>
              <div className="min-w-0 flex-1"><div className="mb-4 flex items-center justify-between"><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${quiz.status==="published"?"bg-emerald-400/10 text-emerald-300":quiz.status==="archived"?"bg-slate-400/10 text-slate-400":"bg-amber-300/10 text-amber-200"}`}>{quiz.status==="published"?t.published:quiz.status==="archived"?t.archived:t.draft}</span><span className="text-xs text-slate-500">{quiz.shared_permission? t.sharedBadge:t.owner}</span></div><h3 className="truncate text-lg font-bold">{quiz.title}</h3><p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-400">{quiz.description||"—"}</p><div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><Clock3 size={13}/>{new Date(quiz.updated_at).toLocaleDateString(language)}</div></div>
              <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4 sm:mt-4 sm:justify-end sm:border-0 sm:pt-0"><button disabled title="Quiz editor is intentionally out of scope for this phase" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"><Pencil size={14}/>{t.edit}</button><div className="ms-2 flex gap-1"><button title={t.duplicate} onClick={()=>duplicateQuiz(quiz)} className="rounded-xl p-2.5 text-slate-400 hover:bg-white/10 hover:text-white"><Copy size={16}/></button>{!quiz.shared_permission&&<button title={t.delete} onClick={()=>moveToTrash(quiz)} className="rounded-xl p-2.5 text-slate-400 hover:bg-rose-500/10 hover:text-rose-300"><Trash2 size={16}/></button>}</div></div>
            </article>)}
          </div>}
      </section>
      <footer className="flex flex-col items-center justify-between gap-2 px-2 py-7 text-xs text-slate-600 sm:flex-row"><span>© {new Date().getFullYear()} MegaClick Quiz</span><span>Made for creators <Sparkles className="inline" size={12}/></span></footer>
    </div>
    {modal&&<div className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><section role="dialog" aria-modal="true" aria-labelledby="new-quiz-title" className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#121625] p-6 shadow-2xl shadow-black/60 sm:p-8"><div className="mb-6 flex items-start justify-between"><div><div className="mb-2 text-xs font-bold tracking-[.18em] text-violet-300">NEW CREATION</div><h2 id="new-quiz-title" className="text-2xl font-black">{t.create}</h2></div><button onClick={()=>setModal(false)} aria-label="Close" className="rounded-xl p-2 text-slate-400 hover:bg-white/10"><X size={19}/></button></div><label className="mb-2 block text-sm font-semibold">{t.nameLabel}</label><input autoFocus maxLength={120} value={title} onChange={e=>setTitle(e.target.value)} className="mb-5 w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 outline-none focus:border-violet-400" placeholder={t.nameLabel}/><label className="mb-2 block text-sm font-semibold">{t.description}</label><textarea maxLength={1000} rows={3} value={description} onChange={e=>setDescription(e.target.value)} className="w-full resize-none rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 outline-none focus:border-violet-400" placeholder={t.description}/>{error&&<p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}<div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><button onClick={()=>setModal(false)} className="rounded-xl border border-white/10 px-5 py-3 font-semibold text-slate-300 hover:bg-white/5">{t.cancel}</button><button disabled={!title.trim()||busy} onClick={createQuiz} className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 px-6 py-3 font-bold disabled:opacity-50">{busy?t.saving:t.createNow}</button></div></section></div>}
  </main>;
}
