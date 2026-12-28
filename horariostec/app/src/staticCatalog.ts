import type { Career, CatalogOffering, Subject } from "./api";
import { STUDY_PLANS, type StudyPlan } from "./studyPlans";

// Local demo reference catalog built from the official TecNM Saltillo
// Oferta Educativa study plans (data/oferta-educativa/). It is intentionally
// offline-only (no API credentials or network required) and must NOT be
// presented as the verified offering of the current term. Groups, teachers
// and meeting times are illustrative.
export const STATIC_CATALOG_TERM = "Catálogo local de referencia (Oferta Educativa ITS)";
export const STATIC_CATALOG_NOTICE =
  "Los planes de estudio, materias y créditos provienen de la Oferta Educativa oficial del ITS (planes vigentes y anteriores). Grupos, docentes y horarios son datos de demostración para armar combinaciones sin API; confirma siempre tu inscripción en HazTuHorario.";

const teachers = [
  { id: 1, display_name: "García López Juan Carlos", legacy_general_score: 9.2, absolute_global_rating: 95 },
  { id: 2, display_name: "Martínez Hernández María Elena", legacy_general_score: 8.7, absolute_global_rating: 90 },
  { id: 3, display_name: "Rodríguez Silva Pedro", legacy_general_score: 9.5, absolute_global_rating: 97 },
  { id: 4, display_name: "González Flores Ana Luisa", legacy_general_score: 8.3, absolute_global_rating: 85 },
  { id: 5, display_name: "Pérez Ramos Roberto", legacy_general_score: 9, absolute_global_rating: 93 },
  { id: 6, display_name: "Hernández Ortiz Sofia", legacy_general_score: 8.9, absolute_global_rating: 91 },
];

export function getStaticStudyPlans(): StudyPlan[] {
  return STUDY_PLANS;
}

export function findStudyPlan(planIdOrCareer?: string): StudyPlan {
  if (planIdOrCareer) {
    const byId = STUDY_PLANS.find((plan) => plan.id === planIdOrCareer);
    if (byId) return byId;
    const bySlug = STUDY_PLANS.find((plan) => plan.careerSlug === planIdOrCareer);
    if (bySlug) return bySlug;
  }
  return STUDY_PLANS[0];
}

export function getStaticCareers(): Career[] {
  return STUDY_PLANS.map((plan, index) => ({
    id: index + 1,
    slug: plan.id,
    name: `${plan.careerName} — ${plan.moduleCode}`,
    subject_count: plan.subjects.length,
    teacher_count: teachers.length,
  }));
}

export function getStaticSubjects(planIdOrCareer?: string): Subject[] {
  return findStudyPlan(planIdOrCareer).subjects;
}

// Each subject gets a two-hour weekday/Saturday slot within 07:00-21:00; the
// two groups share that slot with different teachers and rooms.
export function getStaticCatalog(planIdOrCareer: string): {
  career: string;
  term: string;
  offerings: CatalogOffering[];
} {
  const plan = findStudyPlan(planIdOrCareer);
  const offerings: CatalogOffering[] = [];
  let sectionId = 1000;
  plan.subjects.forEach((subject, index) => {
    const dayOfWeek = index % 6;
    const slotIndex = Math.floor(index / 6) % 7;
    const startHour = 7 + slotIndex * 2;
    const start = `${String(startHour).padStart(2, "0")}:00`;
    const end = `${String(startHour + 2).padStart(2, "0")}:00`;
    const meeting = { day_of_week: dayOfWeek, start_time: start, end_time: end };
    const first = teachers[(subject.id * 2) % teachers.length];
    const second = teachers[(subject.id * 2 + 1) % teachers.length];
    for (const [group, teacher, room] of [
      ["A", first, "K-1"],
      ["B", second, "L-2"],
    ] as const) {
      offerings.push({
        subject_id: subject.id,
        semester: subject.semester,
        course_code: subject.course_code,
        subject: subject.name,
        credits: subject.credits,
        section_id: ++sectionId,
        group_name: group,
        teacher_id: teacher.id,
        teacher: teacher.display_name,
        teacher_legacy_general_score: teacher.legacy_general_score,
        teacher_absolute_global_rating: teacher.absolute_global_rating,
        meetings: [{ ...meeting, room }],
      });
    }
  });
  return { career: plan.id, term: STATIC_CATALOG_TERM, offerings };
}
