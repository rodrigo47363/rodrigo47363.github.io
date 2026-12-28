import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Bot,
  Boxes,
  ChevronDown,
  ChevronUp,
  Code2,
  Cog,
  Cpu,
  Download,
  Factory,
  GripVertical,
  Plus,
  Trash2,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { CatalogOffering, Subject } from "./api";
import {
  getStaticCatalog,
  getStaticStudyPlans,
  getStaticSubjects,
  STATIC_CATALOG_NOTICE,
  STATIC_CATALOG_TERM,
} from "./staticCatalog";
import type { StudyPlan } from "./studyPlans";
import { Link } from "react-router-dom";

const DAY_NAMES = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];
const MAX_RESULTS = 15;
const MAX_TARGET = 10;
const DEFAULT_START = "07:00";
const DEFAULT_END = "22:00";

type Step = 1 | 2 | 3 | 4 | 5;
type Candidate = { offerings: CatalogOffering[]; sortKey: string };
type ExcludedOfferings = Record<string, number[]>;
type ManualMeeting = {
  id: string;
  subject: string;
  teacher: string;
  day: number;
  start: string;
  end: string;
};
const MANUAL_SCHEDULE_KEY = "horariostec:manual-schedule";

function readManualSchedule(): ManualMeeting[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(MANUAL_SCHEDULE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is ManualMeeting =>
      item &&
      typeof item.id === "string" &&
      typeof item.subject === "string" &&
      typeof item.teacher === "string" &&
      Number.isInteger(item.day) &&
      item.day >= 0 &&
      item.day < DAY_NAMES.length &&
      typeof item.start === "string" &&
      typeof item.end === "string" &&
      /^([01]\d|2[0-3]):[0-5]\d$/.test(item.start) &&
      /^([01]\d|2[0-3]):[0-5]\d$/.test(item.end) &&
      minutes(item.start) < minutes(item.end),
    );
  } catch {
    return [];
  }
}

function persistManualSchedule(meetings: ManualMeeting[]) {
  try {
    localStorage.setItem(MANUAL_SCHEDULE_KEY, JSON.stringify(meetings));
    return true;
  } catch {
    return false;
  }
}

function exclusionKey(subjectId: number, teacherId: number) {
  return `${subjectId}:${teacherId}`;
}

function minutes(value: string) {
  const [hours, mins] = value.split(":").map(Number);
  return hours * 60 + mins;
}

function timeLabel(value: string) {
  return value.slice(0, 5);
}

function overlaps(aStart: number, aEnd: number, bStart: number, bEnd: number) {
  return aStart < bEnd && bStart < aEnd;
}

function rankList<T>(
  items: T[],
  order: T[],
  key: (item: T) => string | number,
) {
  const positions = new Map(
    order.map((item, index) => [String(key(item)), index]),
  );
  return [...items].sort(
    (a, b) =>
      (positions.get(String(key(a))) ?? 999) -
      (positions.get(String(key(b))) ?? 999),
  );
}

function ManualSchedule({
  reviewSummary,
  onBack,
}: {
  reviewSummary?: { teacher_profile_count: number; comment_count: number };
  onBack?: () => void;
}) {
  const [meetings, setMeetings] = useState(readManualSchedule);
  const [subject, setSubject] = useState("");
  const [teacher, setTeacher] = useState("");
  const [day, setDay] = useState("0");
  const [start, setStart] = useState("08:00");
  const [end, setEnd] = useState("09:00");
  const [message, setMessage] = useState("");

  const addMeeting = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!subject.trim()) {
      setMessage("Escribe el nombre de la materia.");
      return;
    }
    if (minutes(start) >= minutes(end)) {
      setMessage("La hora de fin debe ser posterior a la hora de inicio.");
      return;
    }
    const dayNumber = Number(day);
    const conflict = meetings.find(
      (meeting) =>
        meeting.day === dayNumber &&
        overlaps(minutes(start), minutes(end), minutes(meeting.start), minutes(meeting.end)),
    );
    if (conflict) {
      setMessage(`Ese horario se cruza con ${conflict.subject} el ${DAY_NAMES[dayNumber].toLowerCase()}.`);
      return;
    }
    const next = [
      ...meetings,
      {
        id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        subject: subject.trim(),
        teacher: teacher.trim(),
        day: dayNumber,
        start,
        end,
      },
    ].sort((a, b) => a.day - b.day || minutes(a.start) - minutes(b.start));
    setMeetings(next);
    setMessage(
      persistManualSchedule(next)
        ? "Materia agregada y guardada en este navegador."
        : "Materia agregada. El navegador no permitió guardarla para otra sesión.",
    );
    setSubject("");
    setTeacher("");
  };

  const removeMeeting = (id: string) => {
    const next = meetings.filter((meeting) => meeting.id !== id);
    setMeetings(next);
    setMessage(persistManualSchedule(next) ? "Materia eliminada." : "Materia eliminada de esta sesión.");
  };

  return (
    <section className="container page manual-schedule-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">ARMAR HORARIO</div>
          <h1>Organiza tu horario</h1>
          <p>
            Agrega las materias y horas que ya confirmaste en tu inscripción;
            la web no completará datos por su cuenta.
          </p>
        </div>
        {onBack && (
          <button type="button" className="back-link" onClick={onBack}>
            ← Volver al generador local
          </button>
        )}
      </div>
      <div className="catalog-info-panel">
        <strong>Consulta la oferta vigente en HazTuHorario</strong>
        <span>
          El generador público de HazTuHorario muestra grupos, docentes, horas y salones del periodo que tiene publicado. HorariosTec aún no importa ese catálogo automáticamente; copia aquí los datos que confirmes.
          {reviewSummary
            ? ` HorariosTec también conserva ${reviewSummary.teacher_profile_count} perfiles y ${reviewSummary.comment_count.toLocaleString("es-MX")} comentarios históricos.`
            : ""}
        </span>
        <div className="catalog-fallback-links">
          <a href="https://haztuhorario.com/filtros" target="_blank" rel="noopener noreferrer">Abrir generador de horarios ↗</a>
          <Link to="/docentes">Ver perfiles de docentes</Link>
          <a href={`${import.meta.env.BASE_URL}reviews.html`}>Consultar reseñas</a>
        </div>
      </div>
      <form className="manual-meeting-form" onSubmit={addMeeting}>
        <label>
          Materia
          <input value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={100} required placeholder="Nombre confirmado de la materia" />
        </label>
        <label>
          Docente (opcional)
          <input value={teacher} onChange={(event) => setTeacher(event.target.value)} maxLength={100} placeholder="Nombre del docente" />
        </label>
        <label>
          Día
          <select value={day} onChange={(event) => setDay(event.target.value)}>
            {DAY_NAMES.map((name, index) => <option key={name} value={index}>{name}</option>)}
          </select>
        </label>
        <label>
          Inicio
          <input type="time" min="07:00" max="22:00" step="900" value={start} onChange={(event) => setStart(event.target.value)} required />
        </label>
        <label>
          Fin
          <input type="time" min="07:00" max="22:00" step="900" value={end} onChange={(event) => setEnd(event.target.value)} required />
        </label>
        <button className="button button-dark" type="submit"><Plus size={17} /> Agregar materia</button>
      </form>
      {message && <p className="manual-schedule-message" role="status">{message}</p>}
      <div className="manual-week-grid" aria-label="Horario semanal">
        {DAY_NAMES.map((name, index) => {
          const dayMeetings = meetings.filter((meeting) => meeting.day === index);
          return (
            <section className="manual-day-column" key={name}>
              <h2>{name}</h2>
              {dayMeetings.length ? dayMeetings.map((meeting) => (
                <article className="manual-meeting-card" key={meeting.id}>
                  <strong>{meeting.subject}</strong>
                  <time>{meeting.start}–{meeting.end}</time>
                  {meeting.teacher && <span>{meeting.teacher}</span>}
                  <button type="button" aria-label={`Quitar ${meeting.subject} del ${name}`} onClick={() => removeMeeting(meeting.id)}><Trash2 size={15} /> Quitar</button>
                </article>
              )) : <p className="manual-day-empty">Sin materias</p>}
            </section>
          );
        })}
      </div>
      <p className="manual-schedule-note">Este horario se guarda en este navegador y solo contiene la información que tú agregues.</p>
    </section>
  );
}

function CareerIcon({ slug }: { slug: string }) {
  const icons: Record<string, LucideIcon> = {
    sistemas: Code2,
    mecatronica: Bot,
    mecanica: Cog,
    industrial: Factory,
    electrica: Zap,
    electronica: Cpu,
    gestion: BriefcaseBusiness,
    materiales: Boxes,
    posgrado: Boxes,
  };
  const Icon = icons[slug] ?? Boxes;
  return (
    <>
      <span className="career-pattern" aria-hidden="true">
        <Icon className="career-icon" strokeWidth={1.15} />
      </span>
      <span className="career-mark">
        <Icon className="career-icon" strokeWidth={1.6} />
      </span>
    </>
  );
}

type PlanFilter = "all" | "escolarizado" | "distancia" | "posgrado";

function CareerSelection({
  plans,
  onSelect,
  onManual,
}: {
  plans: StudyPlan[];
  onSelect: (plan: StudyPlan) => void;
  onManual: () => void;
}) {
  const [filter, setFilter] = useState<PlanFilter>("all");

  const filteredPlans = useMemo(() => {
    if (filter === "escolarizado") {
      return plans.filter((p) => p.degree === "Pregrado" && p.modality === "Escolarizado");
    }
    if (filter === "distancia") {
      return plans.filter((p) => p.degree === "Pregrado" && p.modality === "A Distancia");
    }
    if (filter === "posgrado") {
      return plans.filter((p) => p.degree === "Posgrado");
    }
    return plans;
  }, [plans, filter]);

  const groupedCareers = useMemo(() => {
    const groups = new Map<string, { key: string; careerName: string; careerSlug: string; degree: StudyPlan["degree"]; modality: StudyPlan["modality"]; plans: StudyPlan[] }>();
    for (const plan of filteredPlans) {
      const key = `${plan.degree}:${plan.modality}:${plan.careerName}`;
      let group = groups.get(key);
      if (!group) {
        group = {
          key,
          careerName: plan.careerName,
          careerSlug: plan.careerSlug,
          degree: plan.degree,
          modality: plan.modality,
          plans: [],
        };
        groups.set(key, group);
      }
      group.plans.push(plan);
    }
    return Array.from(groups.values());
  }, [filteredPlans]);

  const counts = useMemo(() => ({
    all: plans.length,
    escolarizado: plans.filter((p) => p.degree === "Pregrado" && p.modality === "Escolarizado").length,
    distancia: plans.filter((p) => p.degree === "Pregrado" && p.modality === "A Distancia").length,
    posgrado: plans.filter((p) => p.degree === "Posgrado").length,
  }), [plans]);

  return (
    <div className="container page schedule-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">ARMAR HORARIO · OFERTA EDUCATIVA</div>
          <h1>Elige tu carrera y plan de estudios</h1>
          <p>
            Incluye planes vigentes, nuevos y anteriores (retículas de especialidad,
            modalidad a distancia y posgrados) para estudiantes actuales y ex-alumnos.
          </p>
        </div>
        <span className="heading-rule" />
      </div>
      <div className="catalog-info-panel" role="note">
        <strong>{STATIC_CATALOG_TERM}</strong>
        <span>{STATIC_CATALOG_NOTICE}</span>
        <div className="catalog-fallback-links">
          <a href="https://haztuhorario.com/filtros" target="_blank" rel="noopener noreferrer">Consultar oferta en HazTuHorario ↗</a>
          <button type="button" className="back-link" onClick={onManual}>Capturar mi horario confirmado</button>
        </div>
      </div>

      <div className="plan-filter-tabs" role="tablist" aria-label="Filtrar por modalidad o nivel">
        {(
          [
            ["all", `Todos (${counts.all})`],
            ["escolarizado", `Escolarizado (${counts.escolarizado})`],
            ["distancia", `A Distancia (${counts.distancia})`],
            ["posgrado", `Posgrados (${counts.posgrado})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className={`plan-filter-tab${filter === id ? " active" : ""}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="career-grid plan-career-grid">
        {groupedCareers.map((group) => (
          <div
            className={`career-card career-${group.careerSlug} schedule-career-card plan-group-card`}
            key={group.key}
          >
            <CareerIcon slug={group.careerSlug} />
            <div className="career-card-content plan-group-content">
              <div className="plan-group-header">
                <span className="plan-modality-tag">
                  {group.degree === "Posgrado" ? "Posgrado" : group.modality}
                </span>
                <strong>{group.careerName}</strong>
                <small>
                  {group.plans.length === 1
                    ? "1 plan de estudios disponible"
                    : `${group.plans.length} planes / retículas disponibles`}
                </small>
              </div>
              <div className="plan-option-list">
                {group.plans.map((plan) => (
                  <button
                    type="button"
                    key={plan.id}
                    className="plan-option-btn"
                    onClick={() => onSelect(plan)}
                  >
                    <span className="plan-option-main">
                      <span className="plan-option-title">
                        <b>{plan.moduleCode}</b>
                        <span
                          className={`plan-badge${
                            plan.statusLabel.includes("NUEVA")
                              ? " plan-badge-new"
                              : plan.isLegacy
                                ? " plan-badge-legacy"
                                : ""
                          }`}
                        >
                          {plan.statusLabel}
                        </span>
                      </span>
                      <span className="plan-option-specialty">{plan.specialty}</span>
                      <span className="plan-option-meta">{plan.subjects.length} materias</span>
                    </span>
                    <span className="plan-option-arrow" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepHeader({
  step,
  plan,
  siblingPlans,
  onSelectPlan,
  onBack,
  onStep,
}: {
  step: Step;
  plan: StudyPlan;
  siblingPlans: StudyPlan[];
  onSelectPlan: (plan: StudyPlan) => void;
  onBack: () => void;
  onStep: (step: Step) => void;
}) {
  const labels = [
    "Carrera",
    "Materias",
    "Disponibilidad",
    "Prioridades",
    "Resultados",
  ];
  return (
    <>
      <div className="schedule-topline">
        <button
          type="button"
          className="back-link schedule-back"
          onClick={onBack}
        >
          ← Cambiar carrera / plan
        </button>
        <div className="plan-header-info">
          <span>
            {plan.careerName} · <strong>{plan.moduleCode}</strong> ({plan.modality})
          </span>
          {siblingPlans.length > 1 && (
            <select
              aria-label="Cambiar versión de plan de estudios"
              className="plan-header-select"
              value={plan.id}
              onChange={(e) => {
                const next = siblingPlans.find((p) => p.id === e.target.value);
                if (next) onSelectPlan(next);
              }}
            >
              {siblingPlans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.moduleCode} — {p.specialty} ({p.statusLabel})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
      <div className="schedule-steps" aria-label="Progreso">
        <div className="schedule-step-count">0{step} / 05</div>
        {labels.map((label, index) => {
          const target = (index + 1) as Step;
          return (
            <button
              type="button"
              className={
                target === step
                  ? "schedule-step active"
                  : target < step
                    ? "schedule-step done"
                    : "schedule-step"
              }
              key={label}
              disabled={target > step}
              onClick={() => onStep(target)}
              aria-current={target === step ? "step" : undefined}
            >
              <i>{index + 1}</i>
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function SubjectSelection({
  subjects,
  selected,
  setSelected,
  target,
  setTarget,
  strict,
  setStrict,
  onBack,
  onNext,
}: {
  subjects: Subject[];
  selected: number[];
  setSelected: (ids: number[]) => void;
  target: number;
  setTarget: (value: number) => void;
  strict: boolean;
  setStrict: (value: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const grouped = useMemo(
    () =>
      subjects.reduce<Record<number, Subject[]>>((groups, subject) => {
        (groups[subject.semester] ??= []).push(subject);
        return groups;
      }, {}),
    [subjects],
  );
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth <= 680;
    return Object.fromEntries(
      Object.keys(grouped).map((semester) => [semester, isMobile]),
    );
  });
  const toggle = (id: number) => {
    const next = selected.includes(id)
      ? selected.filter((item) => item !== id)
      : [...selected, id];
    setSelected(next);
  };
  const strictInvalid = strict && selected.length < target;
  return (
    <div className="container page schedule-page">
      <div className="schedule-heading">
        <div>
          <div className="eyebrow">PASO 02 / RETÍCULA</div>
          <h1>¿Qué quieres cursar?</h1>
          <p>
            Selecciona más materias de las que planeas meter para que podamos
            comparar combinaciones.
          </p>
        </div>
        <div className="schedule-counter">
          <strong>{selected.length}</strong>
          <span>seleccionadas</span>
        </div>
      </div>
      <div className="schedule-selection-bar">
        <label className="field">
          <span>¿Cuántas materias quieres meter?</span>
          <input
            type="number"
            min="1"
            max={MAX_TARGET}
            value={target === 0 ? "" : target}
            onChange={(event) => {
              const raw = event.target.value;
              if (raw === "") {
                setTarget(0);
                return;
              }
              setTarget(Math.max(1, Math.min(MAX_TARGET, Number(raw))));
            }}
            onBlur={() => {
              if (target < 1) setTarget(1);
            }}
          />
        </label>
        <label className="toggle-field">
          <input
            type="checkbox"
            checked={strict}
            onChange={(event) => setStrict(event.target.checked)}
          />
          <span>
            <strong>Estricto</strong>
            <small>
              ¿El horario debe contener exactamente esa cantidad de materias?
            </small>
          </span>
        </label>
      </div>
      <div className="reticula">
        {Object.entries(grouped).map(([semester, items]) => (
          <section
            className={
              collapsed[Number(semester)]
                ? "reticula-semester collapsed"
                : "reticula-semester"
            }
            key={semester}
          >
            <button
              type="button"
              className="reticula-title"
              onClick={() =>
                setCollapsed((current) => ({
                  ...current,
                  [Number(semester)]: !current[Number(semester)],
                }))
              }
            >
              <span>SEMESTRE {semester}</span>
              <small>
                {items.filter((item) => selected.includes(item.id)).length}/
                {items.length}{" "}
                {collapsed[Number(semester)] ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronUp size={16} />
                )}
              </small>
            </button>
            {!collapsed[Number(semester)] && (
              <div className="reticula-grid">
                {items.map((subject) => (
                  <label
                    className={
                      selected.includes(subject.id)
                        ? "reticula-card selected"
                        : "reticula-card"
                    }
                    key={subject.id}
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(subject.id)}
                      onChange={() => toggle(subject.id)}
                    />
                    <span className="reticula-check">✓</span>
                    <span>
                      <strong>
                        {subject.course_code && (
                          <code>{subject.course_code}</code>
                        )}
                        {subject.name}
                      </strong>
                      <small>
                        {subject.credits
                          ? `${subject.credits} créditos`
                          : "Materia del plan"}
                      </small>
                    </span>
                  </label>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
      <div className="schedule-actions">
        <button className="button button-light" type="button" onClick={onBack}>
          <ArrowLeft size={17} /> Volver
        </button>
        <div className="schedule-action-summary">
          <span>
            <b>{selected.length}</b> seleccionadas
          </span>
          <span>
            <b>{target || "—"}</b> deseadas
          </span>
          <label>
            <input
              type="checkbox"
              checked={strict}
              onChange={(event) => setStrict(event.target.checked)}
            />
            <strong>Estricto</strong>
          </label>
          {strictInvalid && (
            <small className="schedule-validation">
              Selecciona al menos {target} materias.
            </small>
          )}
        </div>
        <button
          className="button button-dark"
          type="button"
          disabled={!selected.length || target < 1 || strictInvalid}
          onClick={onNext}
        >
          Continuar <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

function TimeSelect({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const [hour, minute] = value.split(":");
  return (
    <label className="field time-select">
      <span>{label}</span>
      <div>
        <select
          aria-label={`${label}: hora`}
          value={hour}
          onChange={(event) => onChange(`${event.target.value}:${minute}`)}
        >
          {Array.from({ length: 24 }, (_, index) => (
            <option key={index} value={String(index).padStart(2, "0")}>
              {String(index).padStart(2, "0")}
            </option>
          ))}
        </select>
        <b>:</b>
        <select
          aria-label={`${label}: minutos`}
          value={minute}
          onChange={(event) => onChange(`${hour}:${event.target.value}`)}
        >
          {["00", "15", "30", "45"].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}

function Availability({
  offerings,
  start,
  end,
  setStart,
  setEnd,
  blocked,
  setBlocked,
  includeSaturday,
  setIncludeSaturday,
  onBack,
  onNext,
}: {
  offerings: CatalogOffering[];
  start: string;
  end: string;
  setStart: (value: string) => void;
  setEnd: (value: string) => void;
  blocked: string[];
  setBlocked: (value: string[]) => void;
  includeSaturday: boolean;
  setIncludeSaturday: (value: boolean) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const hasSaturday = offerings.some((offering) =>
    offering.meetings.some((meeting) => meeting.day_of_week === 5),
  );
  const slots = useMemo(() => {
    const result: string[] = [];
    for (let value = minutes(start); value < minutes(end); value += 60)
      result.push(
        `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`,
      );
    return result;
  }, [start, end]);
  const validRange = minutes(start) < minutes(end);
  const toggleBlocked = (slot: string) =>
    setBlocked(
      blocked.includes(slot)
        ? blocked.filter((item) => item !== slot)
        : [...blocked, slot],
    );
  return (
    <div className="container page schedule-page">
      <div className="schedule-heading">
        <div>
          <div className="eyebrow">PASO 03 / DISPONIBILIDAD</div>
          <h1>Define tus horas</h1>
          <p>Establece en qué horas te gustaría meter materias.</p>
        </div>
      </div>
      <div className="availability-panel">
        <div className="availability-range">
          <TimeSelect label="Desde" value={start} onChange={setStart} />
          <span className="range-dash">—</span>
          <TimeSelect label="Hasta" value={end} onChange={setEnd} />
        </div>
        {hasSaturday && (
          <label className="toggle-field saturday-toggle">
            <input
              type="checkbox"
              checked={includeSaturday}
              onChange={(event) => setIncludeSaturday(event.target.checked)}
            />
            <span>
              <strong>Tomar en cuenta el sábado</strong>
              <small>Hay materias de esta carrera con clases sabatinas.</small>
            </span>
          </label>
        )}
        <div className="blocked-heading">
          <div>
            <h2>Horas libres</h2>
            <p>Selecciona horas en las que no quieras meter clases.</p>
          </div>
          <span>
            {blocked.length
              ? `${blocked.length} bloque${blocked.length === 1 ? "" : "s"}`
              : "Ninguno"}
          </span>
        </div>
        {validRange ? (
          <div className="blocked-grid">
            {slots.map((slot) => (
              <label
                className={
                  blocked.includes(slot)
                    ? "blocked-slot selected"
                    : "blocked-slot"
                }
                key={slot}
              >
                <input
                  type="checkbox"
                  checked={blocked.includes(slot)}
                  onChange={() => toggleBlocked(slot)}
                />
                <span>{slot}</span>
              </label>
            ))}
          </div>
        ) : (
          <div className="form-error">
            La hora inicial debe ser menor que la hora final.
          </div>
        )}
      </div>
      <div className="schedule-actions">
        <button className="button button-light" type="button" onClick={onBack}>
          <ArrowLeft size={17} /> Volver
        </button>
        <span className="range-summary">
          <b>Rango disponible</b>
          {start} — {end}
        </span>
        <button
          className="button button-dark"
          type="button"
          disabled={!validRange}
          onClick={onNext}
        >
          Ordenar prioridades <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

function ReorderList<T>({
  items,
  getLabel,
  getMeta,
  renderActions,
  onChange,
}: {
  items: T[];
  getLabel: (item: T) => string;
  getMeta?: (item: T) => string;
  renderActions?: (item: T) => ReactNode;
  onChange: (items: T[]) => void;
}) {
  const [dragged, setDragged] = useState<number | null>(null);
  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };
  return (
    <div className="reorder-list">
      {items.map((item, index) => (
        <div
          className={dragged === index ? "reorder-row dragging" : "reorder-row"}
          draggable
          onDragStart={() => setDragged(index)}
          onDragEnd={() => setDragged(null)}
          onDragOver={(event) => event.preventDefault()}
          onDrop={() => {
            if (dragged !== null) move(dragged, index);
            setDragged(null);
          }}
          key={index}
        >
          <GripVertical size={17} className="drag-icon" aria-hidden="true" />
          <span className="reorder-number">{index + 1}</span>
          <span className="reorder-copy">
            <strong>{getLabel(item)}</strong>
            {getMeta && <small>{getMeta(item)}</small>}
          </span>
          {renderActions?.(item)}
          <span className="reorder-buttons">
            <button
              type="button"
              aria-label="Subir"
              disabled={!index}
              onClick={() => move(index, index - 1)}
            >
              ↑
            </button>
            <button
              type="button"
              aria-label="Bajar"
              disabled={index === items.length - 1}
              onClick={() => move(index, index + 1)}
            >
              ↓
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

function ExclusionModal({
  subject,
  teacher,
  offerings,
  selected,
  onSave,
  onClose,
}: {
  subject: Subject;
  teacher: CatalogOffering;
  offerings: CatalogOffering[];
  selected: number[];
  onSave: (sectionIds: number[]) => void;
  onClose: () => void;
}) {
  const teacherOfferings = offerings.filter(
    (item) =>
      item.subject_id === subject.id && item.teacher_id === teacher.teacher_id,
  );
  const [draft, setDraft] = useState<Set<number>>(() => new Set(selected));
  const toggle = (sectionId: number) =>
    setDraft((current) => {
      const next = new Set(current);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="exclusion-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exclusion-title"
      >
        <div className="modal-header">
          <div>
            <span className="eyebrow">EXCLUIR GRUPOS</span>
            <h2 id="exclusion-title">{teacher.teacher}</h2>
            <p>{subject.name}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            ×
          </button>
        </div>
        <div className="modal-toolbar">
          <strong>
            {draft.size} de {teacherOfferings.length} seleccionados
          </strong>
          <div>
            <button
              type="button"
              onClick={() =>
                setDraft(
                  new Set(teacherOfferings.map((item) => item.section_id)),
                )
              }
            >
              Todos
            </button>
            <button type="button" onClick={() => setDraft(new Set())}>
              Ninguno
            </button>
          </div>
        </div>
        <div className="exclusion-list">
          {teacherOfferings.map((item) => (
            <label className="exclusion-option" key={item.section_id}>
              <input
                type="checkbox"
                checked={draft.has(item.section_id)}
                onChange={() => toggle(item.section_id)}
              />
              <span>
                <strong>Grupo {item.group_name ?? "sin grupo"}</strong>
                <small>
                  {item.meetings.length
                    ? item.meetings
                        .map(
                          (meeting) =>
                            `${DAY_NAMES[meeting.day_of_week]} ${timeLabel(meeting.start_time)}–${timeLabel(meeting.end_time)}${meeting.room ? ` · ${meeting.room}` : ""}`,
                        )
                        .join(" · ")
                    : "Sin horario registrado"}
                </small>
              </span>
            </label>
          ))}
        </div>
        <div className="modal-actions">
          <button
            type="button"
            className="button button-light"
            onClick={onClose}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              onSave([...draft]);
              onClose();
            }}
          >
            Guardar grupos excluidos
          </button>
        </div>
      </section>
    </div>
  );
}

function Priorities({
  subjects,
  offerings,
  subjectOrder,
  setSubjectOrder,
  teacherOrders,
  setTeacherOrders,
  excludedOfferings,
  setExcludedOfferings,
  onBack,
  onNext,
}: {
  subjects: Subject[];
  offerings: CatalogOffering[];
  subjectOrder: number[];
  setSubjectOrder: (ids: number[]) => void;
  teacherOrders: Record<number, number[]>;
  setTeacherOrders: (orders: Record<number, number[]>) => void;
  excludedOfferings: ExcludedOfferings;
  setExcludedOfferings: (value: ExcludedOfferings) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const selectedSubjects = rankList(
    subjects,
    subjectOrder
      .map((id) => subjects.find((subject) => subject.id === id)!)
      .filter(Boolean),
    (subject) => subject.id,
  );
  const bySubject = useMemo(
    () =>
      offerings.reduce<Record<number, CatalogOffering[]>>(
        (groups, offering) => {
          (groups[offering.subject_id] ??= []).push(offering);
          return groups;
        },
        {},
      ),
    [offerings],
  );
  const [modal, setModal] = useState<{
    subject: Subject;
    teacher: CatalogOffering;
  } | null>(null);
  const teacherItems = (subjectId: number) => {
    const seen = new Set<number>();
    return (bySubject[subjectId] ?? []).filter((offering) => {
      if (seen.has(offering.teacher_id)) return false;
      seen.add(offering.teacher_id);
      return true;
    });
  };
  const updateTeachers = (subjectId: number, items: CatalogOffering[]) =>
    setTeacherOrders({
      ...teacherOrders,
      [subjectId]: items.map((item) => item.teacher_id),
    });
  return (
    <div className="container page schedule-page">
      <div className="schedule-heading">
        <div>
          <div className="eyebrow">PASO 04 / PRIORIDADES</div>
          <h1>Ordena tus preferencias</h1>
          <p>Usaremos este orden para crear el mejor horario para ti:</p>
          <ul>
            <li>Ordena de mayor a menor importancia tus materias y maestros.</li>
            <li>
              Excluye grupos que ya se hayan cerrado o con docentes que
              prefieras no llevar clase.
            </li>
          </ul>
        </div>
      </div>
      <section className="priority-section">
        <div className="priority-section-heading">
          <div>
            <span className="section-kicker">01 / MATERIAS</span>
            <h2>Ordena las materias según tus prioridades</h2>
          </div>
          <small>Arrastra o usa las flechas</small>
        </div>
        <ReorderList
          items={selectedSubjects}
          getLabel={(subject) => subject.name}
          getMeta={(subject) =>
            `${subject.credits ?? 0} créditos · ${subject.course_code ?? ""} · semestre ${subject.semester}`
          }
          onChange={(items) => setSubjectOrder(items.map((item) => item.id))}
        />
      </section>
      <section className="priority-section">
        <div className="priority-section-heading">
          <div>
            <span className="section-kicker">02 / DOCENTES</span>
            <h2>Ordena los docentes según tus preferencias</h2>
          </div>
          <small>Por materia</small>
        </div>
        <div className="teacher-priority-sections">
          {selectedSubjects.map((subject) => {
            const items = rankList(
              teacherItems(subject.id),
              (teacherOrders[subject.id] ?? [])
                .map((id) =>
                  teacherItems(subject.id).find(
                    (item) => item.teacher_id === id,
                  )!,
                )
                .filter(Boolean),
              (item) => item.teacher_id,
            );
            return (
              <div className="teacher-priority" key={subject.id}>
                <div className="teacher-priority-title">
                  <strong>{subject.name}</strong>
                  <span>
                    {items.length}{" "}
                    {items.length === 1
                      ? "docente disponible"
                      : "docentes disponibles"}
                  </span>
                </div>
                {items.length ? (
                  <ReorderList
                    items={items}
                    getLabel={(item) => item.teacher}
                    getMeta={(item) => {
                      const excluded =
                        excludedOfferings[
                          exclusionKey(subject.id, item.teacher_id)
                        ]?.length ?? 0;
                      return `${item.teacher_absolute_global_rating == null ? "Sin calificación global" : `Calificación global: ${Math.round(item.teacher_absolute_global_rating)}/100`}${excluded ? ` · ${excluded} grupo${excluded === 1 ? "" : "s"} excluido${excluded === 1 ? "" : "s"}` : ""}`;
                    }}
                    renderActions={(item) => (
                      <button
                        type="button"
                        className="exclude-button"
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => {
                          event.stopPropagation();
                          setModal({ subject, teacher: item });
                        }}
                      >
                        Excluir grupos
                      </button>
                    )}
                    onChange={(next) => updateTeachers(subject.id, next)}
                  />
                ) : (
                  <div className="empty-panel">
                    No hay docentes disponibles para esta materia.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      <div className="schedule-actions">
        <div className="schedule-action-left">
          <button
            className="button button-light"
            type="button"
            onClick={onBack}
          >
            <ArrowLeft size={17} /> Volver
          </button>
          <span>El orden guardado se usará para puntuar los resultados.</span>
        </div>
        <button className="button button-dark" type="button" onClick={onNext}>
          Generar horarios <ArrowRight size={17} />
        </button>
      </div>
      {modal && (
        <ExclusionModal
          subject={modal.subject}
          teacher={modal.teacher}
          offerings={offerings}
          selected={
            excludedOfferings[
              exclusionKey(modal.subject.id, modal.teacher.teacher_id)
            ] ?? []
          }
          onSave={(sectionIds) => {
            const key = exclusionKey(
              modal.subject.id,
              modal.teacher.teacher_id,
            );
            const next = { ...excludedOfferings };
            if (sectionIds.length) next[key] = sectionIds;
            else delete next[key];
            setExcludedOfferings(next);
          }}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

function isAllowedOffering(
  offering: CatalogOffering,
  start: number,
  end: number,
  blocked: string[],
  includeSaturday: boolean,
) {
  if (!offering.meetings.length) return false;
  return offering.meetings.every((meeting) => {
    if (meeting.day_of_week === 5 && !includeSaturday) return false;
    if (meeting.day_of_week > 5) return false;
    const meetingStart = minutes(meeting.start_time);
    const meetingEnd = minutes(meeting.end_time);
    return (
      meetingStart >= start &&
      meetingEnd <= end &&
      !blocked.some((slot) =>
        overlaps(meetingStart, meetingEnd, minutes(slot), minutes(slot) + 60),
      )
    );
  });
}

function conflicts(candidate: CatalogOffering, chosen: CatalogOffering[]) {
  return candidate.meetings.some((meeting) =>
    chosen.some((other) =>
      other.meetings.some(
        (otherMeeting) =>
          meeting.day_of_week === otherMeeting.day_of_week &&
          overlaps(
            minutes(meeting.start_time),
            minutes(meeting.end_time),
            minutes(otherMeeting.start_time),
            minutes(otherMeeting.end_time),
          ),
      ),
    ),
  );
}

function compactScheduleRange(
  candidate: CatalogOffering[],
  start: string,
  end: string,
) {
  const meetings = candidate.flatMap((item) => item.meetings);
  if (!meetings.length) return [minutes(start), minutes(end)];
  const first = Math.max(
    minutes(start),
    Math.floor(
      Math.min(...meetings.map((meeting) => minutes(meeting.start_time))) / 60,
    ) * 60,
  );
  const last = Math.min(
    minutes(end),
    Math.ceil(
      Math.max(...meetings.map((meeting) => minutes(meeting.end_time))) / 60,
    ) * 60,
  );
  return [first, Math.max(first + 60, last)];
}

function candidateScore(
  candidate: CatalogOffering[],
  subjectOrder: number[],
  teacherOrders: Record<number, number[]>,
  target: number,
  strict: boolean,
) {
  const selected = new Set(candidate.map((item) => item.subject_id));
  const inclusion = subjectOrder
    .map((id) => (selected.has(id) ? 1 : 0))
    .join("");
  const teacherScore = subjectOrder
    .map((id) => {
      const offering = candidate.find((item) => item.subject_id === id);
      if (!offering) return "999";
      return String(
        (teacherOrders[id] ?? []).indexOf(offering.teacher_id),
      ).padStart(3, "0");
    })
    .join("");
  const ratings = candidate.reduce(
    (sum, item) => sum + (item.teacher_absolute_global_rating ?? 0),
    0,
  );
  const missingFirst = inclusion
    .split("")
    .map((bit) => (bit === "1" ? "0" : "1"))
    .join("");
  return `${strict ? "000" : String(999 - candidate.length).padStart(3, "0")}|${missingFirst}|${teacherScore}|${String(99999 - Math.round(ratings)).padStart(5, "0")}`;
}

function generateSchedules(
  offerings: CatalogOffering[],
  subjectOrder: number[],
  teacherOrders: Record<number, number[]>,
  excludedOfferings: ExcludedOfferings,
  target: number,
  strict: boolean,
  start: string,
  end: string,
  blocked: string[],
  includeSaturday: boolean,
): Candidate[] {
  const excludedSections = new Set(Object.values(excludedOfferings).flat());
  const allowed = offerings.filter(
    (offering) =>
      !excludedSections.has(offering.section_id) &&
      isAllowedOffering(
        offering,
        minutes(start),
        minutes(end),
        blocked,
        includeSaturday,
      ),
  );
  const grouped = new Map<number, CatalogOffering[]>();
  for (const subjectId of subjectOrder)
    grouped.set(
      subjectId,
      rankList(
        allowed.filter((item) => item.subject_id === subjectId),
        (teacherOrders[subjectId] ?? [])
          .map((id) => allowed.find((item) => item.teacher_id === id)!)
          .filter(Boolean),
        (item) => item.teacher_id,
      ),
    );
  const results: Candidate[] = [];
  const visit = (subjectIndex: number, chosen: CatalogOffering[]) => {
    if (results.length >= MAX_RESULTS) return;
    if (chosen.length > target) return;
    if (subjectIndex === subjectOrder.length) {
      if (
        chosen.length &&
        (strict ? chosen.length === target : chosen.length <= target)
      )
        results.push({
          offerings: chosen,
          sortKey: candidateScore(
            chosen,
            subjectOrder,
            teacherOrders,
            target,
            strict,
          ),
        });
      return;
    }
    const remaining = subjectOrder.length - subjectIndex;
    if (strict && chosen.length + remaining < target) return;
    const subjectId = subjectOrder[subjectIndex];
    for (const offering of grouped.get(subjectId) ?? []) {
      if (!conflicts(offering, chosen))
        visit(subjectIndex + 1, [...chosen, offering]);
      if (results.length >= MAX_RESULTS) return;
    }
    if (!strict) visit(subjectIndex + 1, chosen);
  };
  visit(0, []);
  return results.sort((a, b) => a.sortKey.localeCompare(b.sortKey));
}

function ScheduleGrid({
  candidate,
  start,
  end,
}: {
  candidate: CatalogOffering[];
  start: string;
  end: string;
}) {
  const showSaturday = candidate.some((item) =>
    item.meetings.some((meeting) => meeting.day_of_week === 5),
  );
  const days = showSaturday ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4];
  const [compactStart, compactEnd] = compactScheduleRange(
    candidate,
    start,
    end,
  );
  const slots = Array.from(
    { length: Math.max(1, Math.ceil((compactEnd - compactStart) / 60)) },
    (_, index) => compactStart + index * 60,
  );
  const formatSlot = (value: number) =>
    `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
  const cell = (slot: number, day: number) => {
    const meetings = candidate.flatMap((item) =>
      item.meetings
        .filter((meeting) => meeting.day_of_week === day)
        .map((meeting) => ({ item, meeting })),
    );
    if (
      meetings.some(
        ({ meeting }) =>
          minutes(meeting.start_time) < slot &&
          minutes(meeting.end_time) > slot,
      )
    )
      return null;
    const starts = meetings.filter(
      ({ meeting }) =>
        minutes(meeting.start_time) >= slot &&
        minutes(meeting.start_time) < slot + 60,
    );
    const first = starts[0];
    const span = first
      ? Math.max(
          1,
          Math.ceil(
            (minutes(first.meeting.end_time) -
              minutes(first.meeting.start_time)) /
              60,
          ),
        )
      : undefined;
    return (
      <td rowSpan={span} key={day}>
        {starts.map(({ item, meeting }) => (
          <div
            className={`schedule-table-class schedule-color-${item.subject_id % 8}`}
            style={
              span && span > 1 ? { minHeight: `${span * 45 - 6}px` } : undefined
            }
            key={`${item.section_id}-${meeting.start_time}`}
          >
            <strong>{item.subject}</strong>
            <small>{item.teacher}</small>
          </div>
        ))}
      </td>
    );
  };
  return (
    <div className="schedule-table-wrap">
      <table className="schedule-table">
        <thead>
          <tr>
            <th>Hora</th>
            {days.map((day) => (
              <th key={day}>{DAY_NAMES[day]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot}>
              <th>{formatSlot(slot)}</th>
              {days.map((day) => cell(slot, day))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResultFilter({
  counts,
  value,
  onChange,
  allLabel,
  disabled = false,
}: {
  counts: number[];
  value: "all" | number;
  onChange: (value: "all" | number) => void;
  allLabel?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const allOptionLabel =
    allLabel ??
    (counts.length === 1 ? String(counts[0]) : String(counts[0] ?? 0));
  const label = value === "all" ? allOptionLabel : String(value);
  return (
    <div
      className={disabled ? "result-filter disabled-filter" : "result-filter"}
    >
      <span>Materias</span>
      <button
        type="button"
        className="result-filter-button"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
        <ChevronDown size={14} />
      </button>
      {open && !disabled && (
        <div className="result-filter-menu" role="menu">
          <button
            type="button"
            className={value === "all" ? "selected" : ""}
            onClick={() => {
              onChange("all");
              setOpen(false);
            }}
          >
            {allOptionLabel}
          </button>
          {counts.map((count) => (
            <button
              type="button"
              className={value === count ? "selected" : ""}
              key={count}
              onClick={() => {
                onChange(count);
                setOpen(false);
              }}
            >
              {count}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ScheduleReport({
  candidate,
  start,
  end,
  pdf = false,
}: {
  candidate: CatalogOffering[];
  start: string;
  end: string;
  pdf?: boolean;
}) {
  const subjects = [
    ...new Map(candidate.map((item) => [item.subject_id, item])).values(),
  ];
  const details = (
    <div
      className={pdf ? "schedule-report-subjects" : "schedule-preview-subjects"}
    >
      {subjects.map((item) => (
        <div
          className={`${pdf ? "schedule-report-subject" : "schedule-preview-subject"} schedule-color-border-${item.subject_id % 8}`}
          key={item.section_id}
        >
          <strong>
            {item.course_code && <code>{item.course_code}</code>}
            {item.subject}
          </strong>
          <b>
            {item.credits ? `${item.credits} créditos` : "Materia"} ·{" "}
            {item.group_name ? `Grupo ${item.group_name}` : "Sin grupo"}
          </b>
          <small>{item.teacher}</small>
        </div>
      ))}
    </div>
  );
  if (!pdf)
    return (
      <div className="schedule-preview">
        <ScheduleGrid candidate={candidate} start={start} end={end} />
        {details}
      </div>
    );
  return (
    <div className="schedule-report">
      <div className="schedule-report-header">
        <div className="schedule-report-brand">
          <img src={`${import.meta.env.BASE_URL}icon.png`} alt="" />
          <div>
            <strong>
              Horarios<span>Tec</span>
            </strong>
          </div>
        </div>
      </div>
      <ScheduleGrid candidate={candidate} start={start} end={end} />
      {details}
      <div className="schedule-report-footer">
        <span>Generado por HorariosTec</span>
        <span>
          {new Date().toLocaleDateString("es-MX")} ·{" "}
          {new Date().toLocaleTimeString("es-MX", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </div>
  );
}

async function exportPdf(element: HTMLElement | null) {
  if (!element) return;
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: "#fffdfb",
    imageTimeout: 0,
  });
  const pdf = new jsPDF({
    orientation: canvas.width >= canvas.height ? "landscape" : "portrait",
    unit: "px",
    format: [canvas.width, canvas.height],
    compress: true,
  });
  pdf.addImage(
    canvas.toDataURL("image/jpeg", 0.97),
    "JPEG",
    0,
    0,
    canvas.width,
    canvas.height,
    undefined,
    "MEDIUM",
  );
  pdf.save("horario.pdf");
}

function Results({
  candidates,
  target,
  strict,
  onStrictChange,
  start,
  end,
  onBack,
}: {
  candidates: Candidate[];
  target: number;
  strict: boolean;
  onStrictChange: (value: boolean) => void;
  start: string;
  end: string;
  onBack: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [subjectFilter, setSubjectFilter] = useState<"all" | number>("all");
  const scheduleRef = useRef<HTMLDivElement>(null);
  const pdfRef = useRef<HTMLDivElement>(null);
  useEffect(() => setIndex(0), [candidates]);
  const counts = [
    ...new Set(candidates.map((item) => item.offerings.length)),
  ].sort((a, b) => a - b);
  const visibleCandidates =
    subjectFilter === "all"
      ? candidates
      : candidates.filter((item) => item.offerings.length === subjectFilter);
  const candidate = visibleCandidates[index];
  const move = (delta: number) =>
    setIndex((current) =>
      visibleCandidates.length
        ? (current + delta + visibleCandidates.length) %
          visibleCandidates.length
        : 0,
    );
  return (
    <div className="container page schedule-page">
      <div className="schedule-heading">
        <div>
          <div className="eyebrow">PASO 05 / RESULTADOS</div>
          <h1>Tus opciones</h1>
          <p>
            {visibleCandidates.length
              ? `${visibleCandidates.length} ${visibleCandidates.length === 1 ? "opción compatible" : "opciones compatibles"} encontradas${subjectFilter === "all" && strict ? ` con ${target} materias` : ""}.`
              : "No encontramos una combinación compatible con este filtro."}
          </p>
        </div>
        <div className="result-tools">
          <ResultFilter
            counts={counts}
            value={subjectFilter}
            allLabel={String(target)}
            disabled={strict}
            onChange={(value) => {
              setSubjectFilter(value);
              setIndex(0);
            }}
          />
          <label className="result-strict-toggle">
            <input
              type="checkbox"
              checked={strict}
              onChange={(event) => onStrictChange(event.target.checked)}
            />
            <span>
              <strong>Estricto</strong>
              <small>Exactamente la cantidad elegida</small>
            </span>
          </label>
          <button
            type="button"
            className="button button-light"
            onClick={() => void exportPdf(pdfRef.current)}
            disabled={!candidate}
          >
            <Download size={16} /> PDF
          </button>
        </div>
      </div>
      {candidate ? (
        <>
          <div className="result-viewer">
            <div className="result-navigation">
              <button
                type="button"
                className="result-arrow"
                onClick={() => move(-1)}
                aria-label="Horario anterior"
              >
                <ArrowLeft size={19} />
              </button>
              <span>
                <strong>{String(index + 1).padStart(2, "0")}</strong> /{" "}
                {String(visibleCandidates.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="result-arrow"
                onClick={() => move(1)}
                aria-label="Siguiente horario"
              >
                <ArrowRight size={19} />
              </button>
            </div>
            <article className="result-card open" ref={scheduleRef}>
              <ScheduleReport
                candidate={candidate.offerings}
                start={start}
                end={end}
              />
            </article>
            <div className="pdf-render-host" ref={pdfRef} aria-hidden="true">
              <ScheduleReport
                candidate={candidate.offerings}
                start={start}
                end={end}
                pdf
              />
            </div>
          </div>
          <div className="schedule-actions result-actions">
            <button
              className="button button-light"
              type="button"
              onClick={onBack}
            >
              <ArrowLeft size={17} /> Volver
            </button>
            <span>Usa las flechas para comparar horarios.</span>
          </div>
        </>
      ) : (
        <>
          <div className="empty-panel results-empty">
            <strong>Prueba con alguno de estos cambios:</strong>
            <span>
              Amplía tu rango, quita una hora libre, incluye el sábado o
              desactiva “Cantidad estricta”.
            </span>
          </div>
          <div className="schedule-actions result-actions">
            <button
              className="button button-light"
              type="button"
              onClick={onBack}
            >
              <ArrowLeft size={17} /> Volver
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function ScheduleBuilder() {
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);
  const [step, setStep] = useState<Step>(1);
  const [selected, setSelected] = useState<number[]>([]);
  const [target, setTarget] = useState(7);
  const [strict, setStrict] = useState(true);
  const [start, setStart] = useState(DEFAULT_START);
  const [end, setEnd] = useState(DEFAULT_END);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [includeSaturday, setIncludeSaturday] = useState(true);
  const [subjectOrder, setSubjectOrder] = useState<number[]>([]);
  const [teacherOrders, setTeacherOrders] = useState<Record<number, number[]>>(
    {},
  );
  const [excludedOfferings, setExcludedOfferings] = useState<ExcludedOfferings>(
    {},
  );
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  const [manualMode, setManualMode] = useState(false);
  const plans = useMemo(() => getStaticStudyPlans(), []);
  const siblingPlans = useMemo(
    () =>
      selectedPlan
        ? plans.filter(
            (p) =>
              p.careerSlug === selectedPlan.careerSlug &&
              p.degree === selectedPlan.degree,
          )
        : [],
    [plans, selectedPlan],
  );
  const subjects = useMemo(
    () => (selectedPlan ? getStaticSubjects(selectedPlan.id) : []),
    [selectedPlan],
  );
  const catalog = useMemo(
    () => (selectedPlan ? getStaticCatalog(selectedPlan.id) : null),
    [selectedPlan],
  );
  const offerings = catalog?.offerings ?? [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);
  const choosePlan = (next: StudyPlan) => {
    setSelectedPlan(next);
    setSelected([]);
    setTarget(Math.min(7, next.subjects.length));
    setExcludedOfferings({});
    setCandidates([]);
    setStep(2);
  };
  const startPriorities = () => {
    const order = [...selected].sort((a, b) => {
      const left = subjects.find((subject) => subject.id === a)!;
      const right = subjects.find((subject) => subject.id === b)!;
      return (
        (right.credits ?? 0) - (left.credits ?? 0) ||
        left.semester - right.semester ||
        left.name.localeCompare(right.name, "es")
      );
    });
    const nextTeachers: Record<number, number[]> = {};
    for (const subjectId of order) {
      const seen = new Set<number>();
      nextTeachers[subjectId] = offerings
        .filter((item) => item.subject_id === subjectId)
        .sort(
          (a, b) =>
            (b.teacher_absolute_global_rating ?? -1) -
              (a.teacher_absolute_global_rating ?? -1) ||
            a.teacher.localeCompare(b.teacher, "es"),
        )
        .filter((item) => {
          if (seen.has(item.teacher_id)) return false;
          seen.add(item.teacher_id);
          return true;
        })
        .map((item) => item.teacher_id);
    }
    setSubjectOrder(order);
    setTeacherOrders(nextTeachers);
    setStep(4);
  };
  const generate = () => {
    setCandidates(
      generateSchedules(
        offerings,
        subjectOrder,
        teacherOrders,
        excludedOfferings,
        target,
        strict,
        start,
        end,
        blocked,
        includeSaturday,
      ),
    );
    setStep(5);
  };
  const changeStrict = (value: boolean) => {
    setStrict(value);
    if (step === 5)
      setCandidates(
        generateSchedules(
          offerings,
          subjectOrder,
          teacherOrders,
          excludedOfferings,
          target,
          value,
          start,
          end,
          blocked,
          includeSaturday,
        ),
      );
  };
  const reset = () => {
    setSelectedPlan(null);
    setStep(1);
    setSelected([]);
    setExcludedOfferings({});
    setCandidates([]);
  };
  if (manualMode)
    return <ManualSchedule onBack={() => setManualMode(false)} />;
  if (!selectedPlan)
    return (
      <CareerSelection
        plans={plans}
        onSelect={choosePlan}
        onManual={() => setManualMode(true)}
      />
    );
  return (
    <>
      <div className="container catalog-demo-banner" role="note">
        <strong>{STATIC_CATALOG_TERM}</strong>
        <span>{STATIC_CATALOG_NOTICE}</span>
      </div>
      <div className="container schedule-shell">
        <StepHeader
          step={step}
          plan={selectedPlan}
          siblingPlans={siblingPlans}
          onSelectPlan={choosePlan}
          onBack={reset}
          onStep={(next) => (next === 1 ? reset() : setStep(next))}
        />
      </div>
      {step === 2 ? (
        <SubjectSelection
          subjects={subjects}
          selected={selected}
          setSelected={setSelected}
          target={target}
          setTarget={setTarget}
          strict={strict}
          setStrict={changeStrict}
          onBack={reset}
          onNext={() => setStep(3)}
        />
      ) : step === 3 ? (
        <Availability
          offerings={offerings}
          start={start}
          end={end}
          setStart={setStart}
          setEnd={setEnd}
          blocked={blocked}
          setBlocked={setBlocked}
          includeSaturday={includeSaturday}
          setIncludeSaturday={setIncludeSaturday}
          onBack={() => setStep(2)}
          onNext={startPriorities}
        />
      ) : step === 4 ? (
        <Priorities
          subjects={subjects.filter((subject) => selected.includes(subject.id))}
          offerings={offerings}
          subjectOrder={subjectOrder}
          setSubjectOrder={setSubjectOrder}
          teacherOrders={teacherOrders}
          setTeacherOrders={setTeacherOrders}
          excludedOfferings={excludedOfferings}
          setExcludedOfferings={setExcludedOfferings}
          onBack={() => setStep(3)}
          onNext={generate}
        />
      ) : step === 5 ? (
        <Results
          candidates={candidates}
          target={target}
          strict={strict}
          onStrictChange={changeStrict}
          start={start}
          end={end}
          onBack={() => setStep(4)}
        />
      ) : null}
    </>
  );
}
