import type { Career, CatalogOffering, Subject } from "./api";

// Local demo reference catalog recovered from HorariosTec's historical static
// fallback build. It is intentionally offline-only (no API credentials or
// network required) and must NOT be presented as the verified offering of the
// current term. Groups, teachers and meeting times are illustrative.
export const STATIC_CATALOG_TERM = "Catálogo local de referencia (demo)";
export const STATIC_CATALOG_NOTICE =
  "Este generador usa un catálogo local de referencia para probar la herramienta sin API: grupos, docentes y horarios son datos de demostración, no la oferta oficial verificada del periodo actual. Confirma siempre tu inscripción en HazTuHorario.";

const careers: Career[] = [
  { id: 1, slug: "sistemas", name: "Ingeniería en Sistemas Computacionales", subject_count: 22, teacher_count: 6 },
  { id: 2, slug: "industrial", name: "Ingeniería Industrial", subject_count: 22, teacher_count: 6 },
  { id: 3, slug: "mecanica", name: "Ingeniería Mecánica", subject_count: 22, teacher_count: 6 },
  { id: 4, slug: "electrica", name: "Ingeniería Eléctrica", subject_count: 22, teacher_count: 6 },
  { id: 5, slug: "electronica", name: "Ingeniería Electrónica", subject_count: 22, teacher_count: 6 },
  { id: 6, slug: "gestion", name: "Ingeniería en Gestión Empresarial", subject_count: 22, teacher_count: 6 },
  { id: 7, slug: "materiales", name: "Ingeniería en Materiales", subject_count: 22, teacher_count: 6 },
];

const subjects: Subject[] = [
  { id: 101, name: "Cálculo Diferencial", semester: 1, course_code: "ACF-0901", credits: 5 },
  { id: 102, name: "Fundamentos de Programación", semester: 1, course_code: "SCD-1008", credits: 5 },
  { id: 103, name: "Taller de Ética", semester: 1, course_code: "ACA-0907", credits: 4 },
  { id: 104, name: "Cálculo Integral", semester: 2, course_code: "ACF-0902", credits: 5 },
  { id: 105, name: "Programación Orientada a Objetos", semester: 2, course_code: "SCD-1020", credits: 5 },
  { id: 106, name: "Álgebra Lineal", semester: 2, course_code: "ACF-0903", credits: 5 },
  { id: 107, name: "Estructura de Datos", semester: 3, course_code: "SCD-1005", credits: 5 },
  { id: 108, name: "Cálculo Vectorial", semester: 3, course_code: "ACF-0904", credits: 5 },
  { id: 109, name: "Física General", semester: 3, course_code: "SCF-1006", credits: 5 },
  { id: 110, name: "Métodos Numéricos", semester: 4, course_code: "SCC-1017", credits: 4 },
  { id: 111, name: "Fundamentos de Bases de Datos", semester: 4, course_code: "SCF-1009", credits: 5 },
  { id: 112, name: "Tópicos Avanzados de Programación", semester: 4, course_code: "SCD-1027", credits: 5 },
  { id: 113, name: "Taller de Bases de Datos", semester: 5, course_code: "SCA-1025", credits: 4 },
  { id: 114, name: "Redes de Computadoras", semester: 5, course_code: "SCD-1021", credits: 5 },
  { id: 115, name: "Sistemas Operativos", semester: 5, course_code: "AEC-1061", credits: 5 },
  { id: 116, name: "Ingeniería de Software", semester: 6, course_code: "SCD-1011", credits: 5 },
  { id: 117, name: "Conmutación y Enrutamiento", semester: 6, course_code: "SCD-1004", credits: 5 },
  { id: 118, name: "Lenguajes de Interfaz", semester: 6, course_code: "SCC-1014", credits: 4 },
  { id: 119, name: "Programación Web", semester: 7, course_code: "AEB-1055", credits: 5 },
  { id: 120, name: "Inteligencia Artificial", semester: 7, course_code: "SCC-1012", credits: 4 },
  { id: 121, name: "Administración de Redes", semester: 7, course_code: "SCA-1002", credits: 4 },
  { id: 122, name: "Gestión de Proyectos de Software", semester: 8, course_code: "SCG-1009", credits: 6 },
];

const teachers = [
  { id: 1, display_name: "García López Juan Carlos", legacy_general_score: 9.2, absolute_global_rating: 95 },
  { id: 2, display_name: "Martínez Hernández María Elena", legacy_general_score: 8.7, absolute_global_rating: 90 },
  { id: 3, display_name: "Rodríguez Silva Pedro", legacy_general_score: 9.5, absolute_global_rating: 97 },
  { id: 4, display_name: "González Flores Ana Luisa", legacy_general_score: 8.3, absolute_global_rating: 85 },
  { id: 5, display_name: "Pérez Ramos Roberto", legacy_general_score: 9, absolute_global_rating: 93 },
  { id: 6, display_name: "Hernández Ortiz Sofia", legacy_general_score: 8.9, absolute_global_rating: 91 },
];

export function getStaticCareers(): Career[] {
  return careers;
}

export function getStaticSubjects(_career?: string): Subject[] {
  return subjects;
}

// Each subject gets a unique two-hour weekday slot; the two groups share that
// slot with different teachers and rooms. This guarantees conflict-free
// combinations for any selection of subjects without fake overlapping times.
export function getStaticCatalog(career: string): {
  career: string;
  term: string;
  offerings: CatalogOffering[];
} {
  const offerings: CatalogOffering[] = [];
  let sectionId = 1000;
  subjects.forEach((subject, index) => {
    const dayOfWeek = index % 5;
    const startHour = 7 + Math.floor(index / 5) * 2;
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
  return { career, term: STATIC_CATALOG_TERM, offerings };
}
