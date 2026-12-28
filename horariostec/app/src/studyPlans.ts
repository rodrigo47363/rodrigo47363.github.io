// Auto-generated from data/oferta-educativa/ by generate_ts_plans.py
import type { Subject } from "./api";

export type StudyPlan = {
  id: string;
  careerSlug: string;
  careerName: string;
  degree: "Pregrado" | "Posgrado";
  modality: "Escolarizado" | "A Distancia";
  moduleCode: string;
  specialty: string;
  statusLabel: string;
  isLegacy: boolean;
  subjects: Subject[];
};

export const STUDY_PLANS: StudyPlan[] = [
  {
    "id": "gestion-mod-103",
    "careerSlug": "gestion",
    "careerName": "Ingeniería en Gestión Empresarial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 103",
    "specialty": "Logística Integral",
    "statusLabel": "NUEVA (Ago–Dic 2026)",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1001,
        "name": ". Fundamentos de Gestión Empresarial",
        "semester": 1,
        "course_code": "AEF-1074",
        "credits": 5
      },
      {
        "id": 1002,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1003,
        "name": "Desarrollo Humano",
        "semester": 1,
        "course_code": "GEC-0905",
        "credits": 4
      },
      {
        "id": 1004,
        "name": "Dinámica Social",
        "semester": 1,
        "course_code": "AEC-1014",
        "credits": 4
      },
      {
        "id": 1005,
        "name": "Fundamentos de Física",
        "semester": 1,
        "course_code": "GEC-0909",
        "credits": 4
      },
      {
        "id": 1006,
        "name": "Fundamentos de Química",
        "semester": 1,
        "course_code": "GEF-0910",
        "credits": 5
      },
      {
        "id": 1007,
        "name": "Contabilidad Orientada a los Negocios",
        "semester": 2,
        "course_code": "GED-0903",
        "credits": 5
      },
      {
        "id": 1008,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1009,
        "name": "Desarrollo Humano",
        "semester": 2,
        "course_code": "GEC-0906",
        "credits": 4
      },
      {
        "id": 1010,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1011,
        "name": "Marco Legislación Laboral",
        "semester": 2,
        "course_code": "GEE-0918",
        "credits": 4
      },
      {
        "id": 1012,
        "name": "Software de Aplicación Ejecutivo",
        "semester": 2,
        "course_code": "AEB-1082",
        "credits": 5
      },
      {
        "id": 1013,
        "name": "Taller de Ética",
        "semester": 2,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1014,
        "name": "Costos Empresariales Presupuestación",
        "semester": 3,
        "course_code": "GED-0904",
        "credits": 5
      },
      {
        "id": 1015,
        "name": "Economía Empresarial",
        "semester": 3,
        "course_code": "AEF-1071",
        "credits": 5
      },
      {
        "id": 1016,
        "name": "Fundamentos de Investigación",
        "semester": 3,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1017,
        "name": "Marco Legal de las Organizaciones",
        "semester": 3,
        "course_code": "AEC-1078",
        "credits": 4
      },
      {
        "id": 1018,
        "name": "Probabilidad y Estadística Descriptiva",
        "semester": 3,
        "course_code": "GED-0921",
        "credits": 5
      },
      {
        "id": 1019,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1020,
        "name": "Diseño Mercadotecnia Organizacional",
        "semester": 4,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1021,
        "name": "Entorno Taller Macroeconómico Investigación",
        "semester": 4,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1022,
        "name": "Estadística Inferencial I Inferencial",
        "semester": 4,
        "course_code": null,
        "credits": 6
      },
      {
        "id": 1023,
        "name": "Estadística Inferencial I Inferencial",
        "semester": 4,
        "course_code": "GEG-0908",
        "credits": 6
      },
      {
        "id": 1024,
        "name": "Finanzas Instrumentos de Empresarial",
        "semester": 4,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1025,
        "name": "Finanzas Instrumentos de Empresarial",
        "semester": 4,
        "course_code": "AEF-1073",
        "credits": 5
      },
      {
        "id": 1026,
        "name": "Habilidades Directivas",
        "semester": 4,
        "course_code": "GEC-0914",
        "credits": 4
      },
      {
        "id": 1027,
        "name": "Habilidades Investigación Directivas I",
        "semester": 4,
        "course_code": null,
        "credits": 4
      },
      {
        "id": 1028,
        "name": "Habilidades Investigación Directivas I",
        "semester": 4,
        "course_code": "AEF-1076",
        "credits": 5
      },
      {
        "id": 1029,
        "name": "Ingeniería de Gestión Procesos Producción",
        "semester": 4,
        "course_code": "GEC-0911",
        "credits": 4
      },
      {
        "id": 1030,
        "name": "Ingeniería de Gestión Procesos Producción",
        "semester": 4,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1031,
        "name": "Estadística El Emprendedor Inferencial II Innovación",
        "semester": 5,
        "course_code": "AED-1072",
        "credits": 5
      },
      {
        "id": 1032,
        "name": "Gestión del Mercadotecnia Humano",
        "semester": 5,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1033,
        "name": "Gestión del Mercadotecnia Humano",
        "semester": 5,
        "course_code": "AEG-1075",
        "credits": 6
      },
      {
        "id": 1034,
        "name": "de Gestión Integral Logística Operaciones Marketing",
        "semester": 5,
        "course_code": "LOF-2601",
        "credits": 5
      },
      {
        "id": 1035,
        "name": "de Taller de Investigación I Investigación",
        "semester": 5,
        "course_code": null,
        "credits": 4
      },
      {
        "id": 1036,
        "name": "de Taller de Investigación I Investigación",
        "semester": 5,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1037,
        "name": "de la Gestión de Producción I Producción",
        "semester": 5,
        "course_code": "GEC-0912",
        "credits": 4
      },
      {
        "id": 1038,
        "name": "en las Ingeniería Organizaciones Económica",
        "semester": 5,
        "course_code": "GEF-0916",
        "credits": 5
      },
      {
        "id": 1039,
        "name": "Cadena de Suministro",
        "semester": 6,
        "course_code": "GEF-0902",
        "credits": 5
      },
      {
        "id": 1040,
        "name": "Capital Sistemas de Información de Mercadotecnia",
        "semester": 6,
        "course_code": "GED-0922",
        "credits": 5
      },
      {
        "id": 1041,
        "name": "EEd7 Integral de Legislación y y Trámites Aduaneros",
        "semester": 6,
        "course_code": "LOF-2603",
        "credits": 5
      },
      {
        "id": 1042,
        "name": "de Gestión Estratégica II",
        "semester": 6,
        "course_code": "AED-1035",
        "credits": 5
      },
      {
        "id": 1043,
        "name": "de la Gestión de Almacenes e II Inventarios",
        "semester": 6,
        "course_code": "LOD-2602",
        "credits": 5
      },
      {
        "id": 1044,
        "name": "y la Plan de Negocios",
        "semester": 6,
        "course_code": "GED-0920",
        "credits": 5
      },
      {
        "id": 1045,
        "name": "Administración de la Salud y Seguridad Ocupacional",
        "semester": 7,
        "course_code": "GEF-0901",
        "credits": 5
      },
      {
        "id": 1046,
        "name": "Big Data",
        "semester": 7,
        "course_code": "LOD-2605",
        "credits": 5
      },
      {
        "id": 1047,
        "name": "Lean Six Sigma la",
        "semester": 7,
        "course_code": "LOF-2604",
        "credits": 5
      },
      {
        "id": 1048,
        "name": "Mercadotecnia electrónica",
        "semester": 7,
        "course_code": "AEB-1045",
        "credits": 5
      },
      {
        "id": 1049,
        "name": "e Calidad Aplicada a la Gestión Empresarial",
        "semester": 7,
        "course_code": "AED-1069",
        "credits": 5
      },
      {
        "id": 1050,
        "name": "Serv. al Cliente en la Cadena de Sum",
        "semester": 8,
        "course_code": "LOF-2606",
        "credits": 5
      }
    ]
  },
  {
    "id": "gestion-mod-107",
    "careerSlug": "gestion",
    "careerName": "Ingeniería en Gestión Empresarial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 107",
    "specialty": "Inteligencia de Negocios para la Toma de Decisiones",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1051,
        "name": "Clave Interna de la Asignatura Desarrollo de la",
        "semester": 2,
        "course_code": "GEC-0906",
        "credits": 4
      },
      {
        "id": 1052,
        "name": "Diferencial Cálculo",
        "semester": 2,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1053,
        "name": "Diferencial Cálculo",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1054,
        "name": "Dinámica Social Legislación",
        "semester": 2,
        "course_code": null,
        "credits": 4
      },
      {
        "id": 1055,
        "name": "Dinámica Social Legislación",
        "semester": 2,
        "course_code": "GEE-0918",
        "credits": 4
      },
      {
        "id": 1056,
        "name": "Fundamentos de Desarrollo Empresarial Sustentable",
        "semester": 2,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1057,
        "name": "Fundamentos de Desarrollo Empresarial Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1058,
        "name": "Fundamentos de Software de Química Ejecutivo",
        "semester": 2,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1059,
        "name": "Fundamentos de Software de Química Ejecutivo",
        "semester": 2,
        "course_code": "AEB-1082",
        "credits": 5
      },
      {
        "id": 1060,
        "name": "Fundamentos de Taller de Física",
        "semester": 2,
        "course_code": null,
        "credits": 4
      },
      {
        "id": 1061,
        "name": "Fundamentos de Taller de Física",
        "semester": 2,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1062,
        "name": "Humano Contabilidad los Negocios",
        "semester": 2,
        "course_code": "GED-0903",
        "credits": 5
      },
      {
        "id": 1063,
        "name": "Humano Contabilidad los Negocios",
        "semester": 2,
        "course_code": null,
        "credits": 4
      },
      {
        "id": 1064,
        "name": "Aplicación Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1065,
        "name": "Costos Orientada a Negocios Empresariales",
        "semester": 3,
        "course_code": "GED-0904",
        "credits": 5
      },
      {
        "id": 1066,
        "name": "Economía Ética Empresarial",
        "semester": 3,
        "course_code": "AEF-1071",
        "credits": 5
      },
      {
        "id": 1067,
        "name": "Fundamentos Investigación",
        "semester": 3,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1068,
        "name": "Marco Legal de Laboral Organizaciones",
        "semester": 3,
        "course_code": "AEC-1078",
        "credits": 4
      },
      {
        "id": 1069,
        "name": "Probabilidad y Integral Estadística Descriptiva",
        "semester": 3,
        "course_code": "GED-0921",
        "credits": 5
      },
      {
        "id": 1070,
        "name": "Entorno Macroeconómico",
        "semester": 4,
        "course_code": "GEF-0906",
        "credits": 5
      },
      {
        "id": 1071,
        "name": "Habilidades Directivas I",
        "semester": 4,
        "course_code": "GEC-0913",
        "credits": 4
      },
      {
        "id": 1072,
        "name": "Instrumentos de Presupuestación Empresarial",
        "semester": 4,
        "course_code": "GED-0917",
        "credits": 5
      },
      {
        "id": 1073,
        "name": "de Diseño Organizacional",
        "semester": 4,
        "course_code": "AED-1015",
        "credits": 5
      },
      {
        "id": 1074,
        "name": "las Ingeniería de Procesos",
        "semester": 4,
        "course_code": "GEF-0915",
        "credits": 5
      },
      {
        "id": 1075,
        "name": "y Estadística Inferencial I",
        "semester": 4,
        "course_code": "GEG-0907",
        "credits": 6
      },
      {
        "id": 1076,
        "name": "Estadística El Inferencial II",
        "semester": 5,
        "course_code": "GEG-0908",
        "credits": 6
      },
      {
        "id": 1077,
        "name": "Finanzas en las Organizaciones",
        "semester": 5,
        "course_code": "AEF-1073",
        "credits": 5
      },
      {
        "id": 1078,
        "name": "Gestión de la Producción I",
        "semester": 5,
        "course_code": "GEC-0911",
        "credits": 4
      },
      {
        "id": 1079,
        "name": "Habilidades Directivas II",
        "semester": 5,
        "course_code": "GEC-0914",
        "credits": 4
      },
      {
        "id": 1080,
        "name": "Investigación de Operaciones",
        "semester": 5,
        "course_code": "AEF-1076",
        "credits": 5
      },
      {
        "id": 1081,
        "name": "Mercadotecnia",
        "semester": 5,
        "course_code": "GEF-0919",
        "credits": 5
      },
      {
        "id": 1082,
        "name": "Taller de Investigación I",
        "semester": 5,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1083,
        "name": "El Emprendedor y la Plan Innovación",
        "semester": 6,
        "course_code": "AED-1072",
        "credits": 5
      },
      {
        "id": 1084,
        "name": "Gestión de la Producción II",
        "semester": 6,
        "course_code": "GEC-0912",
        "credits": 4
      },
      {
        "id": 1085,
        "name": "Gestión del Capital Sistemas Humano de la",
        "semester": 6,
        "course_code": "AEG-1075",
        "credits": 6
      },
      {
        "id": 1086,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "GEF-0916",
        "credits": 5
      },
      {
        "id": 1087,
        "name": "Taller de Gestión Investigación II",
        "semester": 6,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1088,
        "name": "Tópicos de inteligencia de negocios",
        "semester": 6,
        "course_code": "INC-2502",
        "credits": 4
      },
      {
        "id": 1089,
        "name": "Administración de Negocios Salud y Ocupacional",
        "semester": 7,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1090,
        "name": "Análisis y Calidad visualización de Gestión datos",
        "semester": 7,
        "course_code": "IND-2501",
        "credits": 5
      },
      {
        "id": 1091,
        "name": "Cadena de Mercadotecnia Suministro electrónica",
        "semester": 7,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1092,
        "name": "Cadena de Mercadotecnia Suministro electrónica",
        "semester": 7,
        "course_code": "AEB-1045",
        "credits": 5
      },
      {
        "id": 1093,
        "name": "Desarrollo de Desarrollo soluciones con y equipos inteligencia de rendimiento",
        "semester": 7,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1094,
        "name": "Desarrollo de Desarrollo soluciones con y equipos inteligencia de rendimiento",
        "semester": 7,
        "course_code": "INC-2507",
        "credits": 4
      },
      {
        "id": 1095,
        "name": "Estadística Estratégica inteligencia negocios",
        "semester": 7,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1096,
        "name": "Estadística Estratégica inteligencia negocios",
        "semester": 7,
        "course_code": "IND-2505",
        "credits": 5
      },
      {
        "id": 1097,
        "name": "de Información Toma de Mercadotecnia basada",
        "semester": 7,
        "course_code": null,
        "credits": 5
      },
      {
        "id": 1098,
        "name": "de Información Toma de Mercadotecnia basada",
        "semester": 7,
        "course_code": "INH-2504",
        "credits": 4
      },
      {
        "id": 1099,
        "name": "AAd9 Aplicada a la Habilidades Empresarial dirección y",
        "semester": 8,
        "course_code": "INC-2508",
        "credits": 4
      },
      {
        "id": 1100,
        "name": "de la Seguridad Ocupacional",
        "semester": 8,
        "course_code": null,
        "credits": 5
      }
    ]
  },
  {
    "id": "gestion-mod-95",
    "careerSlug": "gestion",
    "careerName": "Ingeniería en Gestión Empresarial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 95",
    "specialty": "Gestión de la Calidad en Proyectos",
    "statusLabel": "Anterior / Legacy",
    "isLegacy": true,
    "subjects": [
      {
        "id": 1101,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-2301",
        "credits": 5
      },
      {
        "id": 1102,
        "name": "Desarrollo Humano",
        "semester": 1,
        "course_code": "GEC-2305",
        "credits": 4
      },
      {
        "id": 1103,
        "name": "Dinámica Social",
        "semester": 1,
        "course_code": "AEC-1014",
        "credits": 4
      },
      {
        "id": 1104,
        "name": "Fundamentos de Física",
        "semester": 1,
        "course_code": "GEC-0909",
        "credits": 4
      },
      {
        "id": 1105,
        "name": "Fundamentos de Gestión Empresarial",
        "semester": 1,
        "course_code": "AEF-1074",
        "credits": 5
      },
      {
        "id": 1106,
        "name": "Fundamentos de Química",
        "semester": 1,
        "course_code": "GEF-0910",
        "credits": 5
      },
      {
        "id": 1107,
        "name": "Contabilidad Orientada a los Negocios",
        "semester": 2,
        "course_code": "GED-0903",
        "credits": 5
      },
      {
        "id": 1108,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1109,
        "name": "Desarrollo Humano",
        "semester": 2,
        "course_code": "GEC-0906",
        "credits": 4
      },
      {
        "id": 1110,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1111,
        "name": "Legislación Laboral",
        "semester": 2,
        "course_code": "GEE-0918",
        "credits": 4
      },
      {
        "id": 1112,
        "name": "Software de Aplicación Ejecutivo",
        "semester": 2,
        "course_code": "AEB-1082",
        "credits": 5
      },
      {
        "id": 1113,
        "name": "Taller de Ética",
        "semester": 2,
        "course_code": "ACH-2307",
        "credits": 4
      },
      {
        "id": 1114,
        "name": "Costos Empresariales",
        "semester": 3,
        "course_code": "GED-0904",
        "credits": 5
      },
      {
        "id": 1115,
        "name": "Economía Empresarial",
        "semester": 3,
        "course_code": "AEF-1071",
        "credits": 5
      },
      {
        "id": 1116,
        "name": "Fundamentos de Investigación",
        "semester": 3,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1117,
        "name": "Marco Legal de las Organizaciones",
        "semester": 3,
        "course_code": "AEC-1078",
        "credits": 4
      },
      {
        "id": 1118,
        "name": "Probabilidad y Estadística Descriptiva",
        "semester": 3,
        "course_code": "GED-0921",
        "credits": 5
      },
      {
        "id": 1119,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1120,
        "name": "Diseño Organizacional",
        "semester": 4,
        "course_code": "AED-1015",
        "credits": 5
      },
      {
        "id": 1121,
        "name": "Entorno Macroeconómico",
        "semester": 4,
        "course_code": "GEF-0906",
        "credits": 5
      },
      {
        "id": 1122,
        "name": "Estadística Inferencial I",
        "semester": 4,
        "course_code": "GEG-0907",
        "credits": 6
      },
      {
        "id": 1123,
        "name": "Habilidades Directivas I",
        "semester": 4,
        "course_code": "GEC-0913",
        "credits": 4
      },
      {
        "id": 1124,
        "name": "Ingeniería de Procesos",
        "semester": 4,
        "course_code": "GEF-0915",
        "credits": 5
      },
      {
        "id": 1125,
        "name": "Instrumentos de Presupuestación Empresarial",
        "semester": 4,
        "course_code": "GED-0917",
        "credits": 5
      },
      {
        "id": 1126,
        "name": "Estadística Inferencial II",
        "semester": 5,
        "course_code": "GEG-0908",
        "credits": 6
      },
      {
        "id": 1127,
        "name": "Finanzas en las Organizaciones",
        "semester": 5,
        "course_code": "AEF-1073",
        "credits": 5
      },
      {
        "id": 1128,
        "name": "Gestión de la Producción I",
        "semester": 5,
        "course_code": "GEC-0911",
        "credits": 4
      },
      {
        "id": 1129,
        "name": "Habilidades Directivas II",
        "semester": 5,
        "course_code": "GEC-0914",
        "credits": 4
      },
      {
        "id": 1130,
        "name": "Investigación de Operaciones",
        "semester": 5,
        "course_code": "AEF-1076",
        "credits": 5
      },
      {
        "id": 1131,
        "name": "Mercadotecnia",
        "semester": 5,
        "course_code": "GEF-0919",
        "credits": 5
      },
      {
        "id": 1132,
        "name": "Taller de Investigación I",
        "semester": 5,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1133,
        "name": "El Emprendedor y la Innovación",
        "semester": 6,
        "course_code": "AED-1072",
        "credits": 5
      },
      {
        "id": 1134,
        "name": "Gestión de la Producción II",
        "semester": 6,
        "course_code": "GEC-0912",
        "credits": 4
      },
      {
        "id": 1135,
        "name": "Gestión del Capital Humano",
        "semester": 6,
        "course_code": "AEG-1075",
        "credits": 6
      },
      {
        "id": 1136,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "GEF-0916",
        "credits": 5
      },
      {
        "id": 1137,
        "name": "Sistemas de Gestión de calidad",
        "semester": 6,
        "course_code": "GCF-2501",
        "credits": 5
      },
      {
        "id": 1138,
        "name": "Taller de Investigación II",
        "semester": 6,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1139,
        "name": "Cadena de Suministro",
        "semester": 7,
        "course_code": "GEF-0902",
        "credits": 5
      },
      {
        "id": 1140,
        "name": "Fundamentos de Core Tools",
        "semester": 7,
        "course_code": "GCF-2503",
        "credits": 5
      },
      {
        "id": 1141,
        "name": "Gestión Estratégica",
        "semester": 7,
        "course_code": "AED-1035",
        "credits": 5
      },
      {
        "id": 1142,
        "name": "Gestión de Proyectos de Mojara Continua",
        "semester": 7,
        "course_code": "GCF-2502",
        "credits": 5
      },
      {
        "id": 1143,
        "name": "Plan de Negocios",
        "semester": 7,
        "course_code": "GED-0920",
        "credits": 5
      },
      {
        "id": 1144,
        "name": "Sistemas de Información de la Mercadotecnia",
        "semester": 7,
        "course_code": "GED-0922",
        "credits": 5
      },
      {
        "id": 1145,
        "name": "Administración de la Salud y Seguridad Ocupacional",
        "semester": 8,
        "course_code": "GEF-0901",
        "credits": 5
      },
      {
        "id": 1146,
        "name": "Calidad Aplicada a la Gestión Empresarial",
        "semester": 8,
        "course_code": "AED-1069",
        "credits": 5
      },
      {
        "id": 1147,
        "name": "Factibilidad de proyectos",
        "semester": 8,
        "course_code": "GCF-2504",
        "credits": 5
      },
      {
        "id": 1148,
        "name": "Mercadotecnia electrónica",
        "semester": 8,
        "course_code": "AEB-1045",
        "credits": 5
      },
      {
        "id": 1149,
        "name": "Metodo de Solución de Problemas.",
        "semester": 8,
        "course_code": "GCF-2505",
        "credits": 5
      },
      {
        "id": 1150,
        "name": "Habilidades Blandas para la Gestión de Proyectos de Calidad",
        "semester": 9,
        "course_code": "GCF-2506",
        "credits": 5
      }
    ]
  },
  {
    "id": "electrica-mod-100",
    "careerSlug": "electrica",
    "careerName": "Ingeniería Eléctrica",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 100",
    "specialty": "Control y Monitoreo de Sistemas Eléctricos de Potencia",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1151,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-2301",
        "credits": 5
      },
      {
        "id": 1152,
        "name": "Desarrollo Humano Integral",
        "semester": 1,
        "course_code": "ELO-1008",
        "credits": 3
      },
      {
        "id": 1153,
        "name": "Fundamentos de Investigacion",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1154,
        "name": "Probabilidad y Estadistica",
        "semester": 1,
        "course_code": "AEE-1051",
        "credits": 4
      },
      {
        "id": 1155,
        "name": "Quimica",
        "semester": 1,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1156,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACH-2307",
        "credits": 4
      },
      {
        "id": 1157,
        "name": "Comunicación Humana",
        "semester": 2,
        "course_code": "ELO-1004",
        "credits": 3
      },
      {
        "id": 1158,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1159,
        "name": "Dibujo Asistido por Computadora",
        "semester": 2,
        "course_code": "AEA-1013",
        "credits": 4
      },
      {
        "id": 1160,
        "name": "Electromagnetismo",
        "semester": 2,
        "course_code": "AEF-1020",
        "credits": 5
      },
      {
        "id": 1161,
        "name": "Fundamentos de Investigación",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1162,
        "name": "Mecanica Clasica",
        "semester": 2,
        "course_code": "AEF-1042",
        "credits": 5
      },
      {
        "id": 1163,
        "name": "Tecnologia de los Materiales",
        "semester": 2,
        "course_code": "ELQ-1025",
        "credits": 3
      },
      {
        "id": 1164,
        "name": "Algebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1165,
        "name": "Circuitos Eléctricos I",
        "semester": 3,
        "course_code": "ELJ-1002",
        "credits": 6
      },
      {
        "id": 1166,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1167,
        "name": "Mecanica de Fluidos y Termodinamica",
        "semester": 3,
        "course_code": "ELF-1017",
        "credits": 5
      },
      {
        "id": 1168,
        "name": "Mediciones Electricas",
        "semester": 3,
        "course_code": "ELD-1018",
        "credits": 5
      },
      {
        "id": 1169,
        "name": "Programación",
        "semester": 3,
        "course_code": "ELC-1022",
        "credits": 4
      },
      {
        "id": 1170,
        "name": "Circuitos Eléctricos II",
        "semester": 4,
        "course_code": "ELJ-1003",
        "credits": 6
      },
      {
        "id": 1171,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1172,
        "name": "Electrónica Analógica",
        "semester": 4,
        "course_code": "AEF-1021",
        "credits": 5
      },
      {
        "id": 1173,
        "name": "Física Moderna",
        "semester": 4,
        "course_code": "ELR-1011",
        "credits": 3
      },
      {
        "id": 1174,
        "name": "Métodos Numéricos",
        "semester": 4,
        "course_code": "ELC-1019",
        "credits": 4
      },
      {
        "id": 1175,
        "name": "Teoría Electromagnética",
        "semester": 4,
        "course_code": "ELE-1026",
        "credits": 4
      },
      {
        "id": 1176,
        "name": "Control I",
        "semester": 5,
        "course_code": "AEF-1009",
        "credits": 5
      },
      {
        "id": 1177,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1178,
        "name": "Electrónica Digital",
        "semester": 5,
        "course_code": "AEC-1022",
        "credits": 4
      },
      {
        "id": 1179,
        "name": "Equipos Mecánicos",
        "semester": 5,
        "course_code": "ELE-1010",
        "credits": 4
      },
      {
        "id": 1180,
        "name": "Instalaciones Eléctricas",
        "semester": 5,
        "course_code": "ELC-1013",
        "credits": 4
      },
      {
        "id": 1181,
        "name": "Taller de Investigación I",
        "semester": 5,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1182,
        "name": "Transformadores",
        "semester": 5,
        "course_code": "ELF-1027",
        "credits": 5
      },
      {
        "id": 1183,
        "name": "Control II",
        "semester": 6,
        "course_code": "AEF-1010",
        "credits": 5
      },
      {
        "id": 1184,
        "name": "Instalaciones Eléctricas Industriales",
        "semester": 6,
        "course_code": "ELF-1014",
        "credits": 5
      },
      {
        "id": 1185,
        "name": "Motores de Inducción y Especiales",
        "semester": 6,
        "course_code": "ELF-1021",
        "credits": 5
      },
      {
        "id": 1186,
        "name": "Máquinas Sincrónicas y de Corriente Directa",
        "semester": 6,
        "course_code": "ELF-1016",
        "credits": 5
      },
      {
        "id": 1187,
        "name": "Subestaciones Eléctricas",
        "semester": 6,
        "course_code": "CMD-2506",
        "credits": 5
      },
      {
        "id": 1188,
        "name": "Taller de Investigación II",
        "semester": 6,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1189,
        "name": "Calidad de la Energía Eléctrica",
        "semester": 7,
        "course_code": "CME-2501",
        "credits": 4
      },
      {
        "id": 1190,
        "name": "Centrales eléctricas",
        "semester": 7,
        "course_code": "ELE-1001",
        "credits": 4
      },
      {
        "id": 1191,
        "name": "Control de Maquinas Eléctricas",
        "semester": 7,
        "course_code": "ELF-1005",
        "credits": 5
      },
      {
        "id": 1192,
        "name": "Electrónica Industrial",
        "semester": 7,
        "course_code": "ELD-1009",
        "credits": 5
      },
      {
        "id": 1193,
        "name": "Modelado de Sistemas Eléctricos de Potencia",
        "semester": 7,
        "course_code": "ELF-1020",
        "credits": 5
      },
      {
        "id": 1194,
        "name": "Tópicos de Ingenieria Eléctrica",
        "semester": 7,
        "course_code": "CME-2503",
        "credits": 4
      },
      {
        "id": 1195,
        "name": "Análisis de Sistemas Eléctricos de Potencia",
        "semester": 8,
        "course_code": "CME-2504",
        "credits": 4
      },
      {
        "id": 1196,
        "name": "Controladores Lógicos Programables",
        "semester": 8,
        "course_code": "ELD-1006",
        "credits": 5
      },
      {
        "id": 1197,
        "name": "Gestión Empresarial y Liderazgo",
        "semester": 8,
        "course_code": "ELQ-1012",
        "credits": 3
      },
      {
        "id": 1198,
        "name": "Instrumentación",
        "semester": 8,
        "course_code": "AEF-1038",
        "credits": 5
      },
      {
        "id": 1199,
        "name": "Legislación en Materia Eléctrica",
        "semester": 8,
        "course_code": "ELP-1015",
        "credits": 3
      },
      {
        "id": 1200,
        "name": "Pruebas y Mantenimiento Eléctrico",
        "semester": 8,
        "course_code": "ELF-1023",
        "credits": 5
      },
      {
        "id": 1201,
        "name": "Coordinación de Protecciones Eléctricas",
        "semester": 9,
        "course_code": "CME-2502",
        "credits": 4
      },
      {
        "id": 1202,
        "name": "Costos y Presupuestos de Proyectos Eléctricos",
        "semester": 9,
        "course_code": "ELC-1007",
        "credits": 4
      },
      {
        "id": 1203,
        "name": "Curso avanzado de PLC",
        "semester": 9,
        "course_code": "CMD-2505",
        "credits": 5
      }
    ]
  },
  {
    "id": "electronica-mod-101",
    "careerSlug": "electronica",
    "careerName": "Ingeniería en Electrónica",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 101",
    "specialty": "Aplicación de Dispositivos Semiconductores",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1204,
        "name": "Comunicación Humana",
        "semester": 1,
        "course_code": "AEQ-1387",
        "credits": 3
      },
      {
        "id": 1205,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-2301",
        "credits": 5
      },
      {
        "id": 1206,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1207,
        "name": "Mecánica Clásica",
        "semester": 1,
        "course_code": "AEF-1042",
        "credits": 5
      },
      {
        "id": 1208,
        "name": "Química",
        "semester": 1,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1209,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACH-2307",
        "credits": 4
      },
      {
        "id": 1210,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1211,
        "name": "Desarrollo Humano",
        "semester": 2,
        "course_code": "ETQ-1009",
        "credits": 3
      },
      {
        "id": 1212,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1213,
        "name": "Mediciones Eléctricas",
        "semester": 2,
        "course_code": "ETD-1021",
        "credits": 5
      },
      {
        "id": 1214,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEE-1051",
        "credits": 4
      },
      {
        "id": 1215,
        "name": "Taller de Ética",
        "semester": 2,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1216,
        "name": "Tópicos Selectos de Física",
        "semester": 2,
        "course_code": "ETF-1027",
        "credits": 5
      },
      {
        "id": 1217,
        "name": "CálculoVectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1218,
        "name": "Electromagnetismo",
        "semester": 3,
        "course_code": "AEF-1020",
        "credits": 5
      },
      {
        "id": 1219,
        "name": "Física de Semiconductores",
        "semester": 3,
        "course_code": "ETF-1017",
        "credits": 5
      },
      {
        "id": 1220,
        "name": "Programación Estructurada",
        "semester": 3,
        "course_code": "ETD-1024",
        "credits": 5
      },
      {
        "id": 1221,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1222,
        "name": "Análisis Numérico",
        "semester": 4,
        "course_code": "ETF-1003",
        "credits": 5
      },
      {
        "id": 1223,
        "name": "Circuitos Eléctricos I",
        "semester": 4,
        "course_code": "ETF-1004",
        "credits": 5
      },
      {
        "id": 1224,
        "name": "Diodos y Transistores",
        "semester": 4,
        "course_code": "ETF-1012",
        "credits": 5
      },
      {
        "id": 1225,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1226,
        "name": "Marco Legal de la Empresa",
        "semester": 4,
        "course_code": "ETP-1020",
        "credits": 3
      },
      {
        "id": 1227,
        "name": "Programación Visual",
        "semester": 4,
        "course_code": "ETD-1025",
        "credits": 5
      },
      {
        "id": 1228,
        "name": "Circuitos Eléctricos II",
        "semester": 5,
        "course_code": "ETF-1005",
        "credits": 5
      },
      {
        "id": 1229,
        "name": "Desarrollo Profesional",
        "semester": 5,
        "course_code": "AEO-1388",
        "credits": 3
      },
      {
        "id": 1230,
        "name": "Diseño Digital",
        "semester": 5,
        "course_code": "ETF-1014",
        "credits": 5
      },
      {
        "id": 1231,
        "name": "Diseño con Transistores",
        "semester": 5,
        "course_code": "ETF-1013",
        "credits": 5
      },
      {
        "id": 1232,
        "name": "Introducción a las Telecomunicaciones",
        "semester": 5,
        "course_code": "ETF-1019",
        "credits": 5
      },
      {
        "id": 1233,
        "name": "Teoría Electromagnética",
        "semester": 5,
        "course_code": "ETF-1026",
        "credits": 5
      },
      {
        "id": 1234,
        "name": "Amplificadores Operacionales",
        "semester": 6,
        "course_code": "ETF-1002",
        "credits": 5
      },
      {
        "id": 1235,
        "name": "Control I",
        "semester": 6,
        "course_code": "AEF-1009",
        "credits": 5
      },
      {
        "id": 1236,
        "name": "Diseño Digital con VHDL",
        "semester": 6,
        "course_code": "ETF-1015",
        "credits": 5
      },
      {
        "id": 1237,
        "name": "Fundamentos Financieros",
        "semester": 6,
        "course_code": "ETP-1018",
        "credits": 3
      },
      {
        "id": 1238,
        "name": "Máquinas Eléctricas",
        "semester": 6,
        "course_code": "AEF-1040",
        "credits": 5
      },
      {
        "id": 1239,
        "name": "Procesos de Fabricación de Materiales Semiconductores y Circuitos Integrados",
        "semester": 6,
        "course_code": "ADL-2502",
        "credits": 5
      },
      {
        "id": 1240,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1241,
        "name": "CAE Aplicado al diseño de tarjetas basadas en semiconductores",
        "semester": 7,
        "course_code": "ADD-2505",
        "credits": 5
      },
      {
        "id": 1242,
        "name": "Control II",
        "semester": 7,
        "course_code": "AEF-1010",
        "credits": 5
      },
      {
        "id": 1243,
        "name": "Electrónica de Potencia",
        "semester": 7,
        "course_code": "ETF-1016",
        "credits": 5
      },
      {
        "id": 1244,
        "name": "Instrumentación",
        "semester": 7,
        "course_code": "AEF-1038",
        "credits": 5
      },
      {
        "id": 1245,
        "name": "Microcontroladores",
        "semester": 7,
        "course_code": "ETD-1022",
        "credits": 5
      },
      {
        "id": 1246,
        "name": "Optoelectrónica",
        "semester": 7,
        "course_code": "ETF-1023",
        "credits": 5
      },
      {
        "id": 1247,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1248,
        "name": "Administración Gerencial",
        "semester": 8,
        "course_code": "ETR-1001",
        "credits": 3
      },
      {
        "id": 1249,
        "name": "Calidad en los procesos de manufactura",
        "semester": 8,
        "course_code": "ADL-2501",
        "credits": 5
      },
      {
        "id": 1250,
        "name": "Caracterización de Dispositivos Electrónicos Semiconductores",
        "semester": 8,
        "course_code": "ADF-2503",
        "credits": 5
      },
      {
        "id": 1251,
        "name": "Control Digital",
        "semester": 8,
        "course_code": "ETF-1007",
        "credits": 5
      },
      {
        "id": 1252,
        "name": "Controladores Lógicos Programables",
        "semester": 8,
        "course_code": "ETF-1008",
        "credits": 5
      },
      {
        "id": 1253,
        "name": "Desarrollo y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AEO-1389",
        "credits": 3
      },
      {
        "id": 1254,
        "name": "Sistemas de potencia en CD para semiconductores",
        "semester": 9,
        "course_code": "ADF-2506",
        "credits": 5
      },
      {
        "id": 1255,
        "name": "Sostenibilidad Ambiental",
        "semester": 9,
        "course_code": "ADL-2504",
        "credits": 5
      }
    ]
  },
  {
    "id": "electronica-mod-102",
    "careerSlug": "electronica",
    "careerName": "Ingeniería en Electrónica",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 102",
    "specialty": "Control Inteligente de Procesos Industriales",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1256,
        "name": "Comunicación Humana",
        "semester": 1,
        "course_code": "AEQ-1387",
        "credits": 3
      },
      {
        "id": 1257,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-2301",
        "credits": 5
      },
      {
        "id": 1258,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1259,
        "name": "Mecánica Clásica",
        "semester": 1,
        "course_code": "AEF-1042",
        "credits": 5
      },
      {
        "id": 1260,
        "name": "Química",
        "semester": 1,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1261,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACH-2307",
        "credits": 4
      },
      {
        "id": 1262,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1263,
        "name": "Desarrollo Humano",
        "semester": 2,
        "course_code": "ETQ-1009",
        "credits": 3
      },
      {
        "id": 1264,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1265,
        "name": "Mediciones Eléctricas",
        "semester": 2,
        "course_code": "ETD-1021",
        "credits": 5
      },
      {
        "id": 1266,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEE-1051",
        "credits": 4
      },
      {
        "id": 1267,
        "name": "Taller de Ética",
        "semester": 2,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1268,
        "name": "Tópicos Selectos de Física",
        "semester": 2,
        "course_code": "ETF-1027",
        "credits": 5
      },
      {
        "id": 1269,
        "name": "CálculoVectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1270,
        "name": "Electromagnetismo",
        "semester": 3,
        "course_code": "AEF-1020",
        "credits": 5
      },
      {
        "id": 1271,
        "name": "Física de Semiconductores",
        "semester": 3,
        "course_code": "ETF-1017",
        "credits": 5
      },
      {
        "id": 1272,
        "name": "Programación Estructurada",
        "semester": 3,
        "course_code": "ETD-1024",
        "credits": 5
      },
      {
        "id": 1273,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1274,
        "name": "Análisis Numérico",
        "semester": 4,
        "course_code": "ETF-1003",
        "credits": 5
      },
      {
        "id": 1275,
        "name": "Circuitos Eléctricos I",
        "semester": 4,
        "course_code": "ETF-1004",
        "credits": 5
      },
      {
        "id": 1276,
        "name": "Diodos y Transistores",
        "semester": 4,
        "course_code": "ETF-1012",
        "credits": 5
      },
      {
        "id": 1277,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1278,
        "name": "Marco Legal de la Empresa",
        "semester": 4,
        "course_code": "ETP-1020",
        "credits": 3
      },
      {
        "id": 1279,
        "name": "Programación Visual",
        "semester": 4,
        "course_code": "ETD-1025",
        "credits": 5
      },
      {
        "id": 1280,
        "name": "Circuitos Eléctricos II",
        "semester": 5,
        "course_code": "ETF-1005",
        "credits": 5
      },
      {
        "id": 1281,
        "name": "Desarrollo Profesional",
        "semester": 5,
        "course_code": "AEO-1388",
        "credits": 3
      },
      {
        "id": 1282,
        "name": "Diseño Digital",
        "semester": 5,
        "course_code": "ETF-1014",
        "credits": 5
      },
      {
        "id": 1283,
        "name": "Diseño con Transistores",
        "semester": 5,
        "course_code": "ETF-1013",
        "credits": 5
      },
      {
        "id": 1284,
        "name": "Introducción a las Telecomunicaciones",
        "semester": 5,
        "course_code": "ETF-1019",
        "credits": 5
      },
      {
        "id": 1285,
        "name": "Teoría Electromagnética",
        "semester": 5,
        "course_code": "ETF-1026",
        "credits": 5
      },
      {
        "id": 1286,
        "name": "Amplificadores Operacionales",
        "semester": 6,
        "course_code": "ETF-1002",
        "credits": 5
      },
      {
        "id": 1287,
        "name": "Control I",
        "semester": 6,
        "course_code": "AEF-1009",
        "credits": 5
      },
      {
        "id": 1288,
        "name": "Diseño Digital con VHDL",
        "semester": 6,
        "course_code": "ETF-1015",
        "credits": 5
      },
      {
        "id": 1289,
        "name": "Fundamentos Financieros",
        "semester": 6,
        "course_code": "ETP-1018",
        "credits": 3
      },
      {
        "id": 1290,
        "name": "Máquinas Eléctricas",
        "semester": 6,
        "course_code": "AEF-1040",
        "credits": 5
      },
      {
        "id": 1291,
        "name": "Potencia Fluídica",
        "semester": 6,
        "course_code": "CPF-2502",
        "credits": 5
      },
      {
        "id": 1292,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1293,
        "name": "Control II",
        "semester": 7,
        "course_code": "AEF-1010",
        "credits": 5
      },
      {
        "id": 1294,
        "name": "Control de Máquinas Eléctricas",
        "semester": 7,
        "course_code": "CPF-2501",
        "credits": 5
      },
      {
        "id": 1295,
        "name": "Electrónica de Potencia",
        "semester": 7,
        "course_code": "ETF-1016",
        "credits": 5
      },
      {
        "id": 1296,
        "name": "Instrumentación",
        "semester": 7,
        "course_code": "AEF-1038",
        "credits": 5
      },
      {
        "id": 1297,
        "name": "Microcontroladores",
        "semester": 7,
        "course_code": "ETD-1022",
        "credits": 5
      },
      {
        "id": 1298,
        "name": "Optoelectrónica",
        "semester": 7,
        "course_code": "ETF-1023",
        "credits": 5
      },
      {
        "id": 1299,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1300,
        "name": "Administración Gerencial",
        "semester": 8,
        "course_code": "ETR-1001",
        "credits": 3
      },
      {
        "id": 1301,
        "name": "Control Digital",
        "semester": 8,
        "course_code": "ETF-1007",
        "credits": 5
      },
      {
        "id": 1302,
        "name": "Controladores Lógicos Programables",
        "semester": 8,
        "course_code": "ETF-1008",
        "credits": 5
      },
      {
        "id": 1303,
        "name": "Desarrollo y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AEO-1389",
        "credits": 3
      },
      {
        "id": 1304,
        "name": "Robótica",
        "semester": 8,
        "course_code": "CIF-2503",
        "credits": 5
      },
      {
        "id": 1305,
        "name": "Tópicos Selectos de Ingeniería Electrónica I",
        "semester": 8,
        "course_code": "CPE-2505",
        "credits": 4
      },
      {
        "id": 1306,
        "name": "Curso Avanzado de P.L.C.",
        "semester": 9,
        "course_code": "CPD-2504",
        "credits": 5
      },
      {
        "id": 1307,
        "name": "Tópicos Selectos de Ingeniería Electrónica II",
        "semester": 9,
        "course_code": "CPE–2506",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-mod-104",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 104",
    "specialty": "Inteligencia de Negocios para la Toma de Decisiones",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1308,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1309,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1310,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1311,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1312,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1313,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1314,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1315,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1316,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1317,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1318,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1319,
        "name": "Propiedad de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1320,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1321,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1322,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1323,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1324,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1325,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1326,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1327,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1328,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1329,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1330,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1331,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1332,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1333,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1334,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1335,
        "name": "Administración de las Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1336,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1337,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1338,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1339,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1340,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1341,
        "name": "Administración de las Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1342,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1343,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1344,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1345,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1346,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1347,
        "name": "Tópicos de inteligencia de negocios",
        "semester": 6,
        "course_code": "INC-2502",
        "credits": 4
      },
      {
        "id": 1348,
        "name": "Análisis y visualización de datos",
        "semester": 7,
        "course_code": "IND-2501",
        "credits": 5
      },
      {
        "id": 1349,
        "name": "Desarrollo de soluciones con inteligencia de negocios",
        "semester": 7,
        "course_code": "IND-2503",
        "credits": 5
      },
      {
        "id": 1350,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1351,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1352,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1353,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1354,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1355,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1356,
        "name": "ABh8 Toma de decisiones basada en datos",
        "semester": 8,
        "course_code": "INH-2504",
        "credits": 4
      },
      {
        "id": 1357,
        "name": "ACh8 Estadística para la inteligencia de negocios",
        "semester": 8,
        "course_code": "IND-2505",
        "credits": 5
      },
      {
        "id": 1358,
        "name": "ADh8 Desarrollo de líderes y equipos de alto rendimiento",
        "semester": 8,
        "course_code": "INC-2507",
        "credits": 4
      },
      {
        "id": 1359,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1360,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1361,
        "name": "Habilidades de dirección y gestión",
        "semester": 9,
        "course_code": "INC-2508",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-mod-97",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 97",
    "specialty": "Manufactura",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1362,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-2301",
        "credits": 5
      },
      {
        "id": 1363,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1364,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1365,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1366,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1367,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACH-2307",
        "credits": 4
      },
      {
        "id": 1368,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1369,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1370,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1371,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1372,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1373,
        "name": "Propiedad de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1374,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1375,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1376,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1377,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1378,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1379,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1380,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1381,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1382,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1383,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1384,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1385,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1386,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1387,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1388,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1389,
        "name": "Administración de las Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1390,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1391,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1392,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1393,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1394,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1395,
        "name": "Administración de las Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1396,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1397,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1398,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1399,
        "name": "Seminario de Negocios",
        "semester": 6,
        "course_code": "MFC-2505",
        "credits": 4
      },
      {
        "id": 1400,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1401,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1402,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1403,
        "name": "Ingeniería de Calidad",
        "semester": 7,
        "course_code": "MFC-2501",
        "credits": 4
      },
      {
        "id": 1404,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1405,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1406,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1407,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1408,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1409,
        "name": "AAh8 Tópicos de la Industria Automotriz",
        "semester": 8,
        "course_code": "MFD-2506",
        "credits": 5
      },
      {
        "id": 1410,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1411,
        "name": "Manufactura Integrada por Computadora",
        "semester": 8,
        "course_code": "MFD-2504",
        "credits": 5
      },
      {
        "id": 1412,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1413,
        "name": "Simulación Avanzada",
        "semester": 8,
        "course_code": "MFC-2503",
        "credits": 4
      },
      {
        "id": 1414,
        "name": "Tópicos Avanzados de Ingeniería",
        "semester": 8,
        "course_code": "MFF-2507",
        "credits": 5
      },
      {
        "id": 1415,
        "name": "Tópicos de Inteligencia Artificial",
        "semester": 8,
        "course_code": "MFC-2502",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-mod-78",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 78",
    "specialty": "Manufactura (Vespertino)",
    "statusLabel": "Vespertino / Anterior",
    "isLegacy": true,
    "subjects": [
      {
        "id": 1416,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1417,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1418,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1419,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1420,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1421,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1422,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1423,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1424,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1425,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1426,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1427,
        "name": "Propiedad de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1428,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1429,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1430,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1431,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1432,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1433,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1434,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1435,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1436,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1437,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1438,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1439,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1440,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1441,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1442,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1443,
        "name": "Administración de las Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1444,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1445,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1446,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1447,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1448,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1449,
        "name": "Administración de las Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1450,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1451,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1452,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1453,
        "name": "Seminario de Negocios",
        "semester": 6,
        "course_code": "MFI-2005",
        "credits": 4
      },
      {
        "id": 1454,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1455,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1456,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1457,
        "name": "Ingeniería de Calidad",
        "semester": 7,
        "course_code": "MFC-2002",
        "credits": 4
      },
      {
        "id": 1458,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1459,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1460,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1461,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1462,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1463,
        "name": "Tópicos de la Industria Automotriz I",
        "semester": 7,
        "course_code": "MFC-2003",
        "credits": 4
      },
      {
        "id": 1464,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1465,
        "name": "Manufactura Integrada por Computadora",
        "semester": 8,
        "course_code": "MFC-2006",
        "credits": 4
      },
      {
        "id": 1466,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1467,
        "name": "Simulación Avanzada",
        "semester": 8,
        "course_code": "MFQ-2007",
        "credits": 3
      },
      {
        "id": 1468,
        "name": "Tópicos de Manufactura Avanzada",
        "semester": 8,
        "course_code": "MFC-2001",
        "credits": 4
      },
      {
        "id": 1469,
        "name": "Tópicos de Optimización de Procesos",
        "semester": 8,
        "course_code": "MFC-2004",
        "credits": 4
      },
      {
        "id": 1470,
        "name": "Tópicos de la Industria Automotriz II",
        "semester": 8,
        "course_code": "MFC-2008",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-mod-76",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 76",
    "specialty": "Manufactura",
    "statusLabel": "Anterior / Legacy",
    "isLegacy": true,
    "subjects": [
      {
        "id": 1471,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1472,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1473,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1474,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1475,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1476,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1477,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1478,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1479,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1480,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1481,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1482,
        "name": "Propiedad de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1483,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1484,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1485,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1486,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1487,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1488,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1489,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1490,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1491,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1492,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1493,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1494,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1495,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1496,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1497,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1498,
        "name": "Administración de las Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1499,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1500,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1501,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1502,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1503,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1504,
        "name": "Administración de las Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1505,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1506,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1507,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1508,
        "name": "Seminario de Negocios",
        "semester": 6,
        "course_code": "MFI-2005",
        "credits": 4
      },
      {
        "id": 1509,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1510,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1511,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1512,
        "name": "Ingeniería de Calidad",
        "semester": 7,
        "course_code": "MFC-2002",
        "credits": 4
      },
      {
        "id": 1513,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1514,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1515,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1516,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1517,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1518,
        "name": "Tópicos de la Industria Automotriz I",
        "semester": 7,
        "course_code": "MFC-2003",
        "credits": 4
      },
      {
        "id": 1519,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1520,
        "name": "Manufactura Integrada por Computadora",
        "semester": 8,
        "course_code": "MFC-2006",
        "credits": 4
      },
      {
        "id": 1521,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1522,
        "name": "Simulación Avanzada",
        "semester": 8,
        "course_code": "MFQ-2007",
        "credits": 3
      },
      {
        "id": 1523,
        "name": "Tópicos de Manufactura Avanzada",
        "semester": 8,
        "course_code": "MFC-2001",
        "credits": 4
      },
      {
        "id": 1524,
        "name": "Tópicos de Optimización de Procesos",
        "semester": 8,
        "course_code": "MFC-2004",
        "credits": 4
      },
      {
        "id": 1525,
        "name": "Tópicos de la Industria Automotriz II",
        "semester": 8,
        "course_code": "MFC-2008",
        "credits": 4
      }
    ]
  },
  {
    "id": "materiales-mod-88",
    "careerSlug": "materiales",
    "careerName": "Ingeniería en Materiales",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 88",
    "specialty": "Tecnologías de los Materiales Avanzados",
    "statusLabel": "Julio 2023",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1526,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1527,
        "name": "Dibujo Asistido por Computadora",
        "semester": 1,
        "course_code": "MAC-1008",
        "credits": 4
      },
      {
        "id": 1528,
        "name": "Fundamentos de Administración",
        "semester": 1,
        "course_code": "MAC-1012",
        "credits": 4
      },
      {
        "id": 1529,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1530,
        "name": "Química",
        "semester": 1,
        "course_code": "AEF-1057",
        "credits": 5
      },
      {
        "id": 1531,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1532,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1533,
        "name": "Fundamentos de Administración",
        "semester": 2,
        "course_code": "MAC-1015",
        "credits": 4
      },
      {
        "id": 1534,
        "name": "Mecánica Clásica",
        "semester": 2,
        "course_code": "AEF-1042",
        "credits": 5
      },
      {
        "id": 1535,
        "name": "Metrología y Normalización",
        "semester": 2,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1536,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "MAF-1019",
        "credits": 5
      },
      {
        "id": 1537,
        "name": "Taller de Seguridad e Higiene",
        "semester": 2,
        "course_code": "MAQ-1026",
        "credits": 3
      },
      {
        "id": 1538,
        "name": "Álgebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1539,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1540,
        "name": "Desarrollo Sustentable",
        "semester": 3,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1541,
        "name": "Electricidad, Magnetismo y Óptica",
        "semester": 3,
        "course_code": "MAC-1009",
        "credits": 4
      },
      {
        "id": 1542,
        "name": "Física del Estado Sólido",
        "semester": 3,
        "course_code": "MAU-1011",
        "credits": 6
      },
      {
        "id": 1543,
        "name": "Mineralogía y Obtención de Materiales",
        "semester": 3,
        "course_code": "MAJ-1018",
        "credits": 6
      },
      {
        "id": 1544,
        "name": "Química Orgánica",
        "semester": 3,
        "course_code": "MAC-1024",
        "credits": 4
      },
      {
        "id": 1545,
        "name": "Caracterización Estructural",
        "semester": 4,
        "course_code": "MAC-1003",
        "credits": 4
      },
      {
        "id": 1546,
        "name": "Comportamiento Mecánico de Materiales",
        "semester": 4,
        "course_code": "MAJ-1005",
        "credits": 6
      },
      {
        "id": 1547,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1548,
        "name": "Materiales Poliméricos",
        "semester": 4,
        "course_code": "MAG-1017",
        "credits": 6
      },
      {
        "id": 1549,
        "name": "Producción de Metales No Ferrosos",
        "semester": 4,
        "course_code": "MAF-1022",
        "credits": 5
      },
      {
        "id": 1550,
        "name": "Termodinámica para Ingeniería en Materiales",
        "semester": 4,
        "course_code": "MAF-1028",
        "credits": 5
      },
      {
        "id": 1551,
        "name": "Análisis de Fallas Mecánicas",
        "semester": 5,
        "course_code": "MAF-1001",
        "credits": 5
      },
      {
        "id": 1552,
        "name": "Diagramas de Equilibrio",
        "semester": 5,
        "course_code": "MAC-1007",
        "credits": 4
      },
      {
        "id": 1553,
        "name": "Equilibrio Físico- Químico",
        "semester": 5,
        "course_code": "MAC-1010",
        "credits": 4
      },
      {
        "id": 1554,
        "name": "Fenómenos de Transporte",
        "semester": 5,
        "course_code": "AEF-1027",
        "credits": 5
      },
      {
        "id": 1555,
        "name": "Programación de Métodos Numéricos",
        "semester": 5,
        "course_code": "MAF-1023",
        "credits": 5
      },
      {
        "id": 1556,
        "name": "Técnicas de Análisis",
        "semester": 5,
        "course_code": "MAD-1027",
        "credits": 5
      },
      {
        "id": 1557,
        "name": "Cinética",
        "semester": 6,
        "course_code": "MAC-1004",
        "credits": 4
      },
      {
        "id": 1558,
        "name": "Corrosión y Degradación",
        "semester": 6,
        "course_code": "MAF-1006",
        "credits": 5
      },
      {
        "id": 1559,
        "name": "Polímeros Avanzados",
        "semester": 6,
        "course_code": "TMG-2301",
        "credits": 6
      },
      {
        "id": 1560,
        "name": "Producción de Metales Ferrosos",
        "semester": 6,
        "course_code": "MAF-1021",
        "credits": 5
      },
      {
        "id": 1561,
        "name": "Solidificación",
        "semester": 6,
        "course_code": "MAI-1025",
        "credits": 4
      },
      {
        "id": 1562,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1563,
        "name": "Transiciones de Fases",
        "semester": 6,
        "course_code": "MAE-1029",
        "credits": 4
      },
      {
        "id": 1564,
        "name": "Calidad",
        "semester": 7,
        "course_code": "MAC-1002",
        "credits": 4
      },
      {
        "id": 1565,
        "name": "Ingeniería de Superficies",
        "semester": 7,
        "course_code": "TME-2303",
        "credits": 4
      },
      {
        "id": 1566,
        "name": "Introducción a los Nanomateriales",
        "semester": 7,
        "course_code": "MAE-1014",
        "credits": 4
      },
      {
        "id": 1567,
        "name": "Materiales Cerámicos",
        "semester": 7,
        "course_code": "MAJ-1015",
        "credits": 6
      },
      {
        "id": 1568,
        "name": "Procesos de Manufactura",
        "semester": 7,
        "course_code": "MAF-1020",
        "credits": 5
      },
      {
        "id": 1569,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1570,
        "name": "Tratamientos Térmicos",
        "semester": 7,
        "course_code": "MAC-1030",
        "credits": 4
      },
      {
        "id": 1571,
        "name": "Diseño y Simulación",
        "semester": 8,
        "course_code": "TMF-2302",
        "credits": 5
      },
      {
        "id": 1572,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AEF-1029",
        "credits": 5
      },
      {
        "id": 1573,
        "name": "Introducción a los Biomateriales",
        "semester": 8,
        "course_code": "MAC-1013",
        "credits": 4
      },
      {
        "id": 1574,
        "name": "Materiales Avanzados",
        "semester": 8,
        "course_code": "TMF-2305",
        "credits": 5
      },
      {
        "id": 1575,
        "name": "Materiales Compuestos",
        "semester": 8,
        "course_code": "MAJ-1016",
        "credits": 6
      },
      {
        "id": 1576,
        "name": "Mat. Cerámicos y Comp. Avanzados",
        "semester": 9,
        "course_code": "TMF-2304",
        "credits": 5
      }
    ]
  },
  {
    "id": "materiales-mod-89",
    "careerSlug": "materiales",
    "careerName": "Ingeniería en Materiales",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 89",
    "specialty": "Procesos Tecnológicos de Fundición",
    "statusLabel": "Julio 2023",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1577,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1578,
        "name": "Dibujo Asistido por Computadora",
        "semester": 1,
        "course_code": "MAC-1008",
        "credits": 4
      },
      {
        "id": 1579,
        "name": "Fundamentos de Administración",
        "semester": 1,
        "course_code": "MAC-1012",
        "credits": 4
      },
      {
        "id": 1580,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1581,
        "name": "Química",
        "semester": 1,
        "course_code": "AEF-1057",
        "credits": 5
      },
      {
        "id": 1582,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1583,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1584,
        "name": "Fundamentos de Administración",
        "semester": 2,
        "course_code": "MAC-1015",
        "credits": 4
      },
      {
        "id": 1585,
        "name": "Mecánica Clásica",
        "semester": 2,
        "course_code": "AEF-1042",
        "credits": 5
      },
      {
        "id": 1586,
        "name": "Metrología y Normalización",
        "semester": 2,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1587,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "MAF-1019",
        "credits": 5
      },
      {
        "id": 1588,
        "name": "Taller de Seguridad e Higiene",
        "semester": 2,
        "course_code": "MAQ-1026",
        "credits": 3
      },
      {
        "id": 1589,
        "name": "Álgebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1590,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1591,
        "name": "Desarrollo Sustentable",
        "semester": 3,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1592,
        "name": "Electricidad, Magnetismo y Óptica",
        "semester": 3,
        "course_code": "MAC-1009",
        "credits": 4
      },
      {
        "id": 1593,
        "name": "Física del Estado Sólido",
        "semester": 3,
        "course_code": "MAU-1011",
        "credits": 6
      },
      {
        "id": 1594,
        "name": "Mineralogía y Obtención de Materiales",
        "semester": 3,
        "course_code": "MAJ-1018",
        "credits": 6
      },
      {
        "id": 1595,
        "name": "Química Orgánica",
        "semester": 3,
        "course_code": "MAC-1024",
        "credits": 4
      },
      {
        "id": 1596,
        "name": "Caracterización Estructural",
        "semester": 4,
        "course_code": "MAC-1003",
        "credits": 4
      },
      {
        "id": 1597,
        "name": "Comportamiento Mecánico de Materiales",
        "semester": 4,
        "course_code": "MAJ-1005",
        "credits": 6
      },
      {
        "id": 1598,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1599,
        "name": "Materiales Poliméricos",
        "semester": 4,
        "course_code": "MAG-1017",
        "credits": 6
      },
      {
        "id": 1600,
        "name": "Producción de Metales No Ferrosos",
        "semester": 4,
        "course_code": "MAF-1022",
        "credits": 5
      },
      {
        "id": 1601,
        "name": "Termodinámica para Ingeniería en Materiales",
        "semester": 4,
        "course_code": "MAF-1028",
        "credits": 5
      },
      {
        "id": 1602,
        "name": "Análisis de Fallas Mecánicas",
        "semester": 5,
        "course_code": "MAF-1001",
        "credits": 5
      },
      {
        "id": 1603,
        "name": "Diagramas de Equilibrio",
        "semester": 5,
        "course_code": "MAC-1007",
        "credits": 4
      },
      {
        "id": 1604,
        "name": "Equilibrio Físico- Químico",
        "semester": 5,
        "course_code": "MAC-1010",
        "credits": 4
      },
      {
        "id": 1605,
        "name": "Fenómenos de Transporte",
        "semester": 5,
        "course_code": "AEF-1027",
        "credits": 5
      },
      {
        "id": 1606,
        "name": "Programación de Métodos Numéricos",
        "semester": 5,
        "course_code": "MAF-1023",
        "credits": 5
      },
      {
        "id": 1607,
        "name": "Técnicas de Análisis",
        "semester": 5,
        "course_code": "MAD-1027",
        "credits": 5
      },
      {
        "id": 1608,
        "name": "Cinética",
        "semester": 6,
        "course_code": "MAC-1004",
        "credits": 4
      },
      {
        "id": 1609,
        "name": "Corrosión y Degradación",
        "semester": 6,
        "course_code": "MAF-1006",
        "credits": 5
      },
      {
        "id": 1610,
        "name": "Producción de Metales Ferrosos",
        "semester": 6,
        "course_code": "MAF-1021",
        "credits": 5
      },
      {
        "id": 1611,
        "name": "Solidificación",
        "semester": 6,
        "course_code": "MAI-1025",
        "credits": 4
      },
      {
        "id": 1612,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1613,
        "name": "Tecnología de las Arenas",
        "semester": 6,
        "course_code": "PTC-2301",
        "credits": 4
      },
      {
        "id": 1614,
        "name": "Transiciones de Fases",
        "semester": 6,
        "course_code": "MAE-1029",
        "credits": 4
      },
      {
        "id": 1615,
        "name": "Calidad",
        "semester": 7,
        "course_code": "MAC-1002",
        "credits": 4
      },
      {
        "id": 1616,
        "name": "Introducción a los Nanomateriales",
        "semester": 7,
        "course_code": "MAE-1014",
        "credits": 4
      },
      {
        "id": 1617,
        "name": "Materiales Cerámicos",
        "semester": 7,
        "course_code": "MAJ-1015",
        "credits": 6
      },
      {
        "id": 1618,
        "name": "Modelos y Diseño de Colada",
        "semester": 7,
        "course_code": "PTC-2302",
        "credits": 4
      },
      {
        "id": 1619,
        "name": "Procesos de Manufactura",
        "semester": 7,
        "course_code": "MAF-1020",
        "credits": 5
      },
      {
        "id": 1620,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1621,
        "name": "Tratamientos Térmicos",
        "semester": 7,
        "course_code": "MAC-1030",
        "credits": 4
      },
      {
        "id": 1622,
        "name": "Estadística Aplicada",
        "semester": 8,
        "course_code": "PTC-2305",
        "credits": 4
      },
      {
        "id": 1623,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AEF-1029",
        "credits": 5
      },
      {
        "id": 1624,
        "name": "Fundiciones de Aleaciones No Ferrosas",
        "semester": 8,
        "course_code": "PTC-2304",
        "credits": 4
      },
      {
        "id": 1625,
        "name": "Fundiciones de Hierro",
        "semester": 8,
        "course_code": "PTC-2303",
        "credits": 4
      },
      {
        "id": 1626,
        "name": "Introducción a los Biomateriales",
        "semester": 8,
        "course_code": "MAC-1013",
        "credits": 4
      },
      {
        "id": 1627,
        "name": "Materiales Compuestos",
        "semester": 8,
        "course_code": "MAJ-1016",
        "credits": 6
      },
      {
        "id": 1628,
        "name": "Simulación de Procesos de Fundición",
        "semester": 9,
        "course_code": "PTF-2306",
        "credits": 5
      }
    ]
  },
  {
    "id": "mecatronica-mod-92",
    "careerSlug": "mecatronica",
    "careerName": "Ingeniería en Mecatrónica",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 92",
    "specialty": "Automatización de Procesos de Manufactura",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1629,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1630,
        "name": "Dibujo Asistido por Computadora",
        "semester": 1,
        "course_code": "AEA-1013",
        "credits": 4
      },
      {
        "id": 1631,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1632,
        "name": "Metrología y Normalización",
        "semester": 1,
        "course_code": "AEC-1047",
        "credits": 4
      },
      {
        "id": 1633,
        "name": "Química",
        "semester": 1,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1634,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1635,
        "name": "Administración y Contabilidad",
        "semester": 2,
        "course_code": "MTC-1001",
        "credits": 4
      },
      {
        "id": 1636,
        "name": "Ciencias e Ingeniería de los Materiales",
        "semester": 2,
        "course_code": "MTF-1004",
        "credits": 5
      },
      {
        "id": 1637,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1638,
        "name": "Estadística y Control de Calidad",
        "semester": 2,
        "course_code": "MTC-1014",
        "credits": 4
      },
      {
        "id": 1639,
        "name": "Fundamentos de Investigación",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1640,
        "name": "Programación Básica",
        "semester": 2,
        "course_code": "MTD-1024",
        "credits": 5
      },
      {
        "id": 1641,
        "name": "Álgebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1642,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1643,
        "name": "Desarrollo Sustentable",
        "semester": 3,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1644,
        "name": "Electromagnetismo",
        "semester": 3,
        "course_code": "AEF-1020",
        "credits": 5
      },
      {
        "id": 1645,
        "name": "Estática",
        "semester": 3,
        "course_code": "MTC-1015",
        "credits": 4
      },
      {
        "id": 1646,
        "name": "Métodos Numéricos",
        "semester": 3,
        "course_code": "AEC-1046",
        "credits": 4
      },
      {
        "id": 1647,
        "name": "Procesos de Fabricación",
        "semester": 3,
        "course_code": "MTC-1022",
        "credits": 4
      },
      {
        "id": 1648,
        "name": "Análisis de Circuitos Eléctricos",
        "semester": 4,
        "course_code": "MTJ-1002",
        "credits": 6
      },
      {
        "id": 1649,
        "name": "Dinámica",
        "semester": 4,
        "course_code": "MTC-1008",
        "credits": 4
      },
      {
        "id": 1650,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1651,
        "name": "Fundamentos de Termodinámica",
        "semester": 4,
        "course_code": "MTC-1017",
        "credits": 4
      },
      {
        "id": 1652,
        "name": "Mecánica de Materiales",
        "semester": 4,
        "course_code": "MTJ-1020",
        "credits": 6
      },
      {
        "id": 1653,
        "name": "Taller de Investigación I",
        "semester": 4,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1654,
        "name": "Análisis de Fluidos",
        "semester": 5,
        "course_code": "MTC-1003",
        "credits": 4
      },
      {
        "id": 1655,
        "name": "Electrónica Analógica",
        "semester": 5,
        "course_code": "MTJ-1011",
        "credits": 6
      },
      {
        "id": 1656,
        "name": "Mecanismos",
        "semester": 5,
        "course_code": "AED-1043",
        "credits": 5
      },
      {
        "id": 1657,
        "name": "Máquinas Eléctricas",
        "semester": 5,
        "course_code": "AEF-1040",
        "credits": 5
      },
      {
        "id": 1658,
        "name": "Programación Avanzada",
        "semester": 5,
        "course_code": "MTG-1023",
        "credits": 6
      },
      {
        "id": 1659,
        "name": "Taller de Investigación II",
        "semester": 5,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1660,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "APE-2301",
        "credits": 4
      },
      {
        "id": 1661,
        "name": "Diseño de Elementos Mecánicos",
        "semester": 6,
        "course_code": "MTF-1010",
        "credits": 5
      },
      {
        "id": 1662,
        "name": "Electrónica Digital",
        "semester": 6,
        "course_code": "MTF-1013",
        "credits": 5
      },
      {
        "id": 1663,
        "name": "Electrónica de Potencia Aplicada",
        "semester": 6,
        "course_code": "MTJ-1012",
        "credits": 6
      },
      {
        "id": 1664,
        "name": "Instrumentación",
        "semester": 6,
        "course_code": "AEF-1038",
        "credits": 5
      },
      {
        "id": 1665,
        "name": "Vibraciones mecánicas",
        "semester": 6,
        "course_code": "AED-1067",
        "credits": 5
      },
      {
        "id": 1666,
        "name": "Circuitos Hidráulicos y Neumáticos",
        "semester": 7,
        "course_code": "MTG-1005",
        "credits": 6
      },
      {
        "id": 1667,
        "name": "Dinámica de Sistemas",
        "semester": 7,
        "course_code": "MTF-1009",
        "credits": 5
      },
      {
        "id": 1668,
        "name": "Diseño Asistido por Computadora",
        "semester": 7,
        "course_code": "APD-2302",
        "credits": 5
      },
      {
        "id": 1669,
        "name": "Mantenimiento",
        "semester": 7,
        "course_code": "MTF-1018",
        "credits": 5
      },
      {
        "id": 1670,
        "name": "Manufactura Avanzada",
        "semester": 7,
        "course_code": "MTD-1019",
        "credits": 5
      },
      {
        "id": 1671,
        "name": "Microcontroladores",
        "semester": 7,
        "course_code": "MTF-1021",
        "credits": 5
      },
      {
        "id": 1672,
        "name": "Control",
        "semester": 8,
        "course_code": "MTJ-1006",
        "credits": 6
      },
      {
        "id": 1673,
        "name": "Controladores Lógicos Programables",
        "semester": 8,
        "course_code": "MTD-1007",
        "credits": 5
      },
      {
        "id": 1674,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "MTO-1016",
        "credits": 3
      },
      {
        "id": 1675,
        "name": "Redes Industriales",
        "semester": 8,
        "course_code": "APF-2304",
        "credits": 5
      },
      {
        "id": 1676,
        "name": "Sistemas Avanzados de Manufactura",
        "semester": 8,
        "course_code": "APL-2303",
        "credits": 5
      },
      {
        "id": 1677,
        "name": "Robótica",
        "semester": 9,
        "course_code": "MTF-1025",
        "credits": 5
      },
      {
        "id": 1678,
        "name": "Tópicos Selectos de Automatización Industrial",
        "semester": 9,
        "course_code": "APJ-2305",
        "credits": 6
      }
    ]
  },
  {
    "id": "sistemas-mod-109",
    "careerSlug": "sistemas",
    "careerName": "Ingeniería en Sistemas Computacionales",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 109",
    "specialty": "Inteligencia de Negocios para la Toma de Decisiones",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1679,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1680,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1681,
        "name": "Fundamentos de Programación",
        "semester": 1,
        "course_code": "SCD-1008",
        "credits": 5
      },
      {
        "id": 1682,
        "name": "Matemáticas Discretas",
        "semester": 1,
        "course_code": "AEF-1041",
        "credits": 5
      },
      {
        "id": 1683,
        "name": "Taller de Administración",
        "semester": 1,
        "course_code": "SCH-1024",
        "credits": 4
      },
      {
        "id": 1684,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1685,
        "name": "Algebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1686,
        "name": "Contabilidad Financiera",
        "semester": 2,
        "course_code": "AEC-1008",
        "credits": 4
      },
      {
        "id": 1687,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1688,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1689,
        "name": "Fundamentos de Administración",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1690,
        "name": "Física General",
        "semester": 2,
        "course_code": "SCF-1006",
        "credits": 5
      },
      {
        "id": 1691,
        "name": "Programación Orientada a Objetos",
        "semester": 2,
        "course_code": "SCD-1020",
        "credits": 5
      },
      {
        "id": 1692,
        "name": "Química",
        "semester": 2,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1693,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1694,
        "name": "Estructura de Datos",
        "semester": 3,
        "course_code": "AED-1026",
        "credits": 5
      },
      {
        "id": 1695,
        "name": "Fundamentos de Bases de Datos",
        "semester": 3,
        "course_code": "AEF-1031",
        "credits": 5
      },
      {
        "id": 1696,
        "name": "Graficación",
        "semester": 3,
        "course_code": "SCC-1010",
        "credits": 4
      },
      {
        "id": 1697,
        "name": "Principios Eléctricos y Aplicaciones Digitales",
        "semester": 3,
        "course_code": "SCD-1018",
        "credits": 5
      },
      {
        "id": 1698,
        "name": "Probabilidad y Estadística",
        "semester": 3,
        "course_code": "AEF-1052",
        "credits": 5
      },
      {
        "id": 1699,
        "name": "Arquitectura de Computadoras",
        "semester": 4,
        "course_code": "SCD-1003",
        "credits": 5
      },
      {
        "id": 1700,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1701,
        "name": "Fundamentos de Telecomunicaciones",
        "semester": 4,
        "course_code": "AEC-1034",
        "credits": 4
      },
      {
        "id": 1702,
        "name": "Investigación de Operaciones",
        "semester": 4,
        "course_code": "SCC-1013",
        "credits": 4
      },
      {
        "id": 1703,
        "name": "Sistemas Operativos",
        "semester": 4,
        "course_code": "AEC-1061",
        "credits": 4
      },
      {
        "id": 1704,
        "name": "Taller de Bases de Datos",
        "semester": 4,
        "course_code": "SCA-1025",
        "credits": 4
      },
      {
        "id": 1705,
        "name": "Tópicos Avanzados de Programación",
        "semester": 4,
        "course_code": "SCD-1027",
        "credits": 5
      },
      {
        "id": 1706,
        "name": "Administración de Bases de Datos",
        "semester": 5,
        "course_code": "SCB-1001",
        "credits": 5
      },
      {
        "id": 1707,
        "name": "Fundamentos de Ingeniería de Software",
        "semester": 5,
        "course_code": "SCC-1007",
        "credits": 4
      },
      {
        "id": 1708,
        "name": "Lenguajes de Interfaz",
        "semester": 5,
        "course_code": "SCC-1014",
        "credits": 4
      },
      {
        "id": 1709,
        "name": "Métodos Numéricos",
        "semester": 5,
        "course_code": "SCC-1017",
        "credits": 4
      },
      {
        "id": 1710,
        "name": "Redes de Computadora",
        "semester": 5,
        "course_code": "SCD-1021",
        "credits": 5
      },
      {
        "id": 1711,
        "name": "Taller de Sistemas Operativos",
        "semester": 5,
        "course_code": "SCA-1026",
        "credits": 4
      },
      {
        "id": 1712,
        "name": "AAf6 Topicos de Inteligencia de Negocios",
        "semester": 6,
        "course_code": "INC-2502",
        "credits": 4
      },
      {
        "id": 1713,
        "name": "Conmutación y Enrutamiento de Redes de Datos",
        "semester": 6,
        "course_code": "SCD-1004",
        "credits": 5
      },
      {
        "id": 1714,
        "name": "Ingeniería de Software",
        "semester": 6,
        "course_code": "SCD-1011",
        "credits": 5
      },
      {
        "id": 1715,
        "name": "Lenguajes y Autómatas I",
        "semester": 6,
        "course_code": "SCD-1015",
        "credits": 5
      },
      {
        "id": 1716,
        "name": "Programación Lógica y Funcional",
        "semester": 6,
        "course_code": "SCC-1019",
        "credits": 4
      },
      {
        "id": 1717,
        "name": "Programación Web",
        "semester": 6,
        "course_code": "AEB-1055",
        "credits": 5
      },
      {
        "id": 1718,
        "name": "Sistemas Pogramables",
        "semester": 6,
        "course_code": "SCD-1023",
        "credits": 4
      },
      {
        "id": 1719,
        "name": "Administración de Redes",
        "semester": 7,
        "course_code": "SCA-1002",
        "credits": 4
      },
      {
        "id": 1720,
        "name": "Análisis y Visualización de Datos",
        "semester": 7,
        "course_code": "IND-2501",
        "credits": 5
      },
      {
        "id": 1721,
        "name": "Desarrollo de Soluciones con Inteligencia de Negocios",
        "semester": 7,
        "course_code": "IND-2503",
        "credits": 5
      },
      {
        "id": 1722,
        "name": "Gestión de Proyectos de Software",
        "semester": 7,
        "course_code": "SCG-1009",
        "credits": 6
      },
      {
        "id": 1723,
        "name": "Inteligencia Artificial",
        "semester": 7,
        "course_code": "SCC-1012",
        "credits": 4
      },
      {
        "id": 1724,
        "name": "Lenguajes y Autómatas II",
        "semester": 7,
        "course_code": "SCD-1016",
        "credits": 5
      },
      {
        "id": 1725,
        "name": "Taller de Investigación I",
        "semester": 7,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1726,
        "name": "AGf8 Toma de Decisiones Basada en Datos",
        "semester": 8,
        "course_code": "INH-2504",
        "credits": 4
      },
      {
        "id": 1727,
        "name": "Ahf8 Estadística para la Inteligencia de Negocios",
        "semester": 8,
        "course_code": "IND-2505",
        "credits": 5
      },
      {
        "id": 1728,
        "name": "Cultura Empresarial",
        "semester": 8,
        "course_code": "SCC-1005",
        "credits": 4
      },
      {
        "id": 1729,
        "name": "Desarrollo de Líderes y Equipos de Alto Rendimiento",
        "semester": 8,
        "course_code": "INC-2507",
        "credits": 4
      },
      {
        "id": 1730,
        "name": "Simulación",
        "semester": 8,
        "course_code": "SCD-1022",
        "credits": 5
      },
      {
        "id": 1731,
        "name": "Taller de Investigación II",
        "semester": 8,
        "course_code": "ACA-0910",
        "credits": 4
      }
    ]
  },
  {
    "id": "sistemas-mod-93",
    "careerSlug": "sistemas",
    "careerName": "Ingeniería en Sistemas Computacionales",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 93",
    "specialty": "Desarrollo Integrado en DevOps",
    "statusLabel": "Ene 2025",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1732,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1733,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1734,
        "name": "Fundamentos de Programación",
        "semester": 1,
        "course_code": "SCD-1008",
        "credits": 5
      },
      {
        "id": 1735,
        "name": "Matemáticas Discretas",
        "semester": 1,
        "course_code": "AEF-1041",
        "credits": 5
      },
      {
        "id": 1736,
        "name": "Taller de Administración",
        "semester": 1,
        "course_code": "SCH-1024",
        "credits": 4
      },
      {
        "id": 1737,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1738,
        "name": "Algebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1739,
        "name": "Contabilidad Financiera",
        "semester": 2,
        "course_code": "AEC-1008",
        "credits": 4
      },
      {
        "id": 1740,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1741,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1742,
        "name": "Fundamentos de Administración",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1743,
        "name": "Física General",
        "semester": 2,
        "course_code": "SCF-1006",
        "credits": 5
      },
      {
        "id": 1744,
        "name": "Programación Orientada a Objetos",
        "semester": 2,
        "course_code": "SCD-1020",
        "credits": 5
      },
      {
        "id": 1745,
        "name": "Química",
        "semester": 2,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1746,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1747,
        "name": "Estructura de Datos",
        "semester": 3,
        "course_code": "AED-1026",
        "credits": 5
      },
      {
        "id": 1748,
        "name": "Fundamentos de Bases de Datos",
        "semester": 3,
        "course_code": "AEF-1031",
        "credits": 5
      },
      {
        "id": 1749,
        "name": "Graficación",
        "semester": 3,
        "course_code": "SCC-1010",
        "credits": 4
      },
      {
        "id": 1750,
        "name": "Principios Eléctricos y Aplicaciones Digitales",
        "semester": 3,
        "course_code": "SCD-1018",
        "credits": 5
      },
      {
        "id": 1751,
        "name": "Probabilidad y Estadística",
        "semester": 3,
        "course_code": "AEF-1052",
        "credits": 5
      },
      {
        "id": 1752,
        "name": "Arquitectura de Computadoras",
        "semester": 4,
        "course_code": "SCD-1003",
        "credits": 5
      },
      {
        "id": 1753,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1754,
        "name": "Fundamentos de Telecomunicaciones",
        "semester": 4,
        "course_code": "AEC-1034",
        "credits": 4
      },
      {
        "id": 1755,
        "name": "Investigación de Operaciones",
        "semester": 4,
        "course_code": "SCC-1013",
        "credits": 4
      },
      {
        "id": 1756,
        "name": "Sistemas Operativos",
        "semester": 4,
        "course_code": "AEC-1061",
        "credits": 4
      },
      {
        "id": 1757,
        "name": "Taller de Bases de Datos",
        "semester": 4,
        "course_code": "SCA-1025",
        "credits": 4
      },
      {
        "id": 1758,
        "name": "Tópicos Avanzados de Programación",
        "semester": 4,
        "course_code": "SCD-1027",
        "credits": 5
      },
      {
        "id": 1759,
        "name": "Administración de Bases de Datos",
        "semester": 5,
        "course_code": "SCB-1001",
        "credits": 5
      },
      {
        "id": 1760,
        "name": "Fundamentos de Ingeniería de Software",
        "semester": 5,
        "course_code": "SCC-1007",
        "credits": 4
      },
      {
        "id": 1761,
        "name": "Lenguajes de Interfaz",
        "semester": 5,
        "course_code": "SCC-1014",
        "credits": 4
      },
      {
        "id": 1762,
        "name": "Métodos Numéricos",
        "semester": 5,
        "course_code": "SCC-1017",
        "credits": 4
      },
      {
        "id": 1763,
        "name": "Redes de Computadora",
        "semester": 5,
        "course_code": "SCD-1021",
        "credits": 5
      },
      {
        "id": 1764,
        "name": "Taller de Sistemas Operativos",
        "semester": 5,
        "course_code": "SCA-1026",
        "credits": 4
      },
      {
        "id": 1765,
        "name": "Conmutación y Enrutamiento de Redes de Datos",
        "semester": 6,
        "course_code": "SCD-1004",
        "credits": 5
      },
      {
        "id": 1766,
        "name": "Habilidades Devops",
        "semester": 6,
        "course_code": "DED-2503",
        "credits": 5
      },
      {
        "id": 1767,
        "name": "Ingeniería de Software",
        "semester": 6,
        "course_code": "SCD-1011",
        "credits": 5
      },
      {
        "id": 1768,
        "name": "Lenguajes y Autómatas I",
        "semester": 6,
        "course_code": "SCD-1015",
        "credits": 5
      },
      {
        "id": 1769,
        "name": "Programación Lógica y Funcional",
        "semester": 6,
        "course_code": "SCC-1019",
        "credits": 4
      },
      {
        "id": 1770,
        "name": "Programación Web",
        "semester": 6,
        "course_code": "AEB-1055",
        "credits": 5
      },
      {
        "id": 1771,
        "name": "Sistemas Pogramables",
        "semester": 6,
        "course_code": "SCD-1023",
        "credits": 4
      },
      {
        "id": 1772,
        "name": "Administración de Redes",
        "semester": 7,
        "course_code": "SCA-1002",
        "credits": 4
      },
      {
        "id": 1773,
        "name": "Desarrollo Seguro",
        "semester": 7,
        "course_code": "DED-2505",
        "credits": 5
      },
      {
        "id": 1774,
        "name": "Gestión de Proyectos de Software",
        "semester": 7,
        "course_code": "SCG-1009",
        "credits": 6
      },
      {
        "id": 1775,
        "name": "Integración y Despliegue Continuos",
        "semester": 7,
        "course_code": "DED-2504",
        "credits": 5
      },
      {
        "id": 1776,
        "name": "Inteligencia Artificial",
        "semester": 7,
        "course_code": "SCC-1012",
        "credits": 4
      },
      {
        "id": 1777,
        "name": "Lenguajes y Autómatas II",
        "semester": 7,
        "course_code": "SCD-1016",
        "credits": 5
      },
      {
        "id": 1778,
        "name": "Taller de Investigación I",
        "semester": 7,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1779,
        "name": "Automatización de Pruebas",
        "semester": 8,
        "course_code": "DED-2501",
        "credits": 5
      },
      {
        "id": 1780,
        "name": "Cultura Empresarial",
        "semester": 8,
        "course_code": "SCC-1005",
        "credits": 4
      },
      {
        "id": 1781,
        "name": "Cómputo en la Nube",
        "semester": 8,
        "course_code": "DED-2502",
        "credits": 5
      },
      {
        "id": 1782,
        "name": "Simulación",
        "semester": 8,
        "course_code": "SCD-1022",
        "credits": 5
      },
      {
        "id": 1783,
        "name": "Taller de Investigación II",
        "semester": 8,
        "course_code": "ACA-0910",
        "credits": 4
      }
    ]
  },
  {
    "id": "sistemas-mod-86",
    "careerSlug": "sistemas",
    "careerName": "Ingeniería en Sistemas Computacionales",
    "degree": "Pregrado",
    "modality": "Escolarizado",
    "moduleCode": "Mod 86",
    "specialty": "Tecnologías Inteligentes",
    "statusLabel": "Anterior / Ene 2025",
    "isLegacy": true,
    "subjects": [
      {
        "id": 1784,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1785,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1786,
        "name": "Fundamentos de Programación",
        "semester": 1,
        "course_code": "SCD-1008",
        "credits": 5
      },
      {
        "id": 1787,
        "name": "Matemáticas Discretas",
        "semester": 1,
        "course_code": "AEF-1041",
        "credits": 5
      },
      {
        "id": 1788,
        "name": "Taller de Administración",
        "semester": 1,
        "course_code": "SCH-1024",
        "credits": 4
      },
      {
        "id": 1789,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1790,
        "name": "Algebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1791,
        "name": "Contabilidad Financiera",
        "semester": 2,
        "course_code": "AEC-1008",
        "credits": 4
      },
      {
        "id": 1792,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1793,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1794,
        "name": "Fundamentos de Administración",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1795,
        "name": "Física General",
        "semester": 2,
        "course_code": "SCF-1006",
        "credits": 5
      },
      {
        "id": 1796,
        "name": "Programación Orientada a Objetos",
        "semester": 2,
        "course_code": "SCD-1020",
        "credits": 5
      },
      {
        "id": 1797,
        "name": "Química",
        "semester": 2,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1798,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1799,
        "name": "Estructura de Datos",
        "semester": 3,
        "course_code": "AED-1026",
        "credits": 5
      },
      {
        "id": 1800,
        "name": "Fundamentos de Bases de Datos",
        "semester": 3,
        "course_code": "AEF-1031",
        "credits": 5
      },
      {
        "id": 1801,
        "name": "Graficación",
        "semester": 3,
        "course_code": "SCC-1010",
        "credits": 4
      },
      {
        "id": 1802,
        "name": "Principios Eléctricos y Aplicaciones Digitales",
        "semester": 3,
        "course_code": "SCD-1018",
        "credits": 5
      },
      {
        "id": 1803,
        "name": "Probabilidad y Estadística",
        "semester": 3,
        "course_code": "AEF-1052",
        "credits": 5
      },
      {
        "id": 1804,
        "name": "Arquitectura de Computadoras",
        "semester": 4,
        "course_code": "SCD-1003",
        "credits": 5
      },
      {
        "id": 1805,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1806,
        "name": "Fundamentos de Telecomunicaciones",
        "semester": 4,
        "course_code": "AEC-1034",
        "credits": 4
      },
      {
        "id": 1807,
        "name": "Investigación de Operaciones",
        "semester": 4,
        "course_code": "SCC-1013",
        "credits": 4
      },
      {
        "id": 1808,
        "name": "Sistemas Operativos",
        "semester": 4,
        "course_code": "AEC-1061",
        "credits": 4
      },
      {
        "id": 1809,
        "name": "Taller de Bases de Datos",
        "semester": 4,
        "course_code": "SCA-1025",
        "credits": 4
      },
      {
        "id": 1810,
        "name": "Tópicos Avanzados de Programación",
        "semester": 4,
        "course_code": "SCD-1027",
        "credits": 5
      },
      {
        "id": 1811,
        "name": "Administración de Bases de Datos",
        "semester": 5,
        "course_code": "SCB-1001",
        "credits": 5
      },
      {
        "id": 1812,
        "name": "Fundamentos de Ingeniería de Software",
        "semester": 5,
        "course_code": "SCC-1007",
        "credits": 4
      },
      {
        "id": 1813,
        "name": "Lenguajes de Interfaz",
        "semester": 5,
        "course_code": "SCC-1014",
        "credits": 4
      },
      {
        "id": 1814,
        "name": "Métodos Numéricos",
        "semester": 5,
        "course_code": "SCC-1017",
        "credits": 4
      },
      {
        "id": 1815,
        "name": "Redes de Computadora",
        "semester": 5,
        "course_code": "SCD-1021",
        "credits": 5
      },
      {
        "id": 1816,
        "name": "Taller de Sistemas Operativos",
        "semester": 5,
        "course_code": "SCA-1026",
        "credits": 4
      },
      {
        "id": 1817,
        "name": "Conmutación y Enrutamiento de Redes de Datos",
        "semester": 6,
        "course_code": "SCD-1004",
        "credits": 5
      },
      {
        "id": 1818,
        "name": "Ingeniería de Software",
        "semester": 6,
        "course_code": "SCD-1011",
        "credits": 5
      },
      {
        "id": 1819,
        "name": "Lenguajes y Autómatas I",
        "semester": 6,
        "course_code": "SCD-1015",
        "credits": 5
      },
      {
        "id": 1820,
        "name": "Programación Lógica y Funcional",
        "semester": 6,
        "course_code": "SCC-1019",
        "credits": 4
      },
      {
        "id": 1821,
        "name": "Programación Web",
        "semester": 6,
        "course_code": "AEB-1055",
        "credits": 5
      },
      {
        "id": 1822,
        "name": "Programación para Dispositivos Móviles",
        "semester": 6,
        "course_code": "TED-2305",
        "credits": 5
      },
      {
        "id": 1823,
        "name": "Sistemas Pogramables",
        "semester": 6,
        "course_code": "SCD-1023",
        "credits": 4
      },
      {
        "id": 1824,
        "name": "Administración de Redes",
        "semester": 7,
        "course_code": "SCA-1002",
        "credits": 4
      },
      {
        "id": 1825,
        "name": "Big Data y Análisis de Datos",
        "semester": 7,
        "course_code": "TED-2301",
        "credits": 5
      },
      {
        "id": 1826,
        "name": "Gestión de Proyectos de Software",
        "semester": 7,
        "course_code": "SCG-1009",
        "credits": 6
      },
      {
        "id": 1827,
        "name": "Inteligencia Artificial",
        "semester": 7,
        "course_code": "SCC-1012",
        "credits": 4
      },
      {
        "id": 1828,
        "name": "Internet de las Cosas",
        "semester": 7,
        "course_code": "TED-2303",
        "credits": 5
      },
      {
        "id": 1829,
        "name": "Lenguajes y Autómatas II",
        "semester": 7,
        "course_code": "SCD-1016",
        "credits": 5
      },
      {
        "id": 1830,
        "name": "Taller de Investigación I",
        "semester": 7,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1831,
        "name": "Ciencia de Datos",
        "semester": 8,
        "course_code": "TED-2304",
        "credits": 5
      },
      {
        "id": 1832,
        "name": "Cultura Empresarial",
        "semester": 8,
        "course_code": "SCC-1005",
        "credits": 4
      },
      {
        "id": 1833,
        "name": "Cómputo en la Nube",
        "semester": 8,
        "course_code": "TEF-2302",
        "credits": 5
      },
      {
        "id": 1834,
        "name": "Simulación",
        "semester": 8,
        "course_code": "SCD-1022",
        "credits": 5
      },
      {
        "id": 1835,
        "name": "Taller de Investigación II",
        "semester": 8,
        "course_code": "ACA-0910",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-distancia-mod-99",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial (A Distancia)",
    "degree": "Pregrado",
    "modality": "A Distancia",
    "moduleCode": "Mod 99",
    "specialty": "Manufactura",
    "statusLabel": "2025",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1836,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1837,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1838,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1839,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1840,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1841,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1842,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1843,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1844,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1845,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1846,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1847,
        "name": "Propiedad de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1848,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1849,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1850,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1851,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1852,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1853,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1854,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1855,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1856,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1857,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1858,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1859,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1860,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1861,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1862,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1863,
        "name": "Administración de las Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1864,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1865,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1866,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1867,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1868,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1869,
        "name": "Administración de las Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1870,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1871,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1872,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1873,
        "name": "Seminario de Negocios",
        "semester": 6,
        "course_code": "MFC-2505",
        "credits": 4
      },
      {
        "id": 1874,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1875,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1876,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1877,
        "name": "Ingeniería de Calidad",
        "semester": 7,
        "course_code": "MFC-2501",
        "credits": 4
      },
      {
        "id": 1878,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1879,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1880,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1881,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1882,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1883,
        "name": "AAn8 Tópicos de la Industria Automotriz",
        "semester": 8,
        "course_code": "MFD-2506",
        "credits": 5
      },
      {
        "id": 1884,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1885,
        "name": "Manufactura Integrada por Computadora",
        "semester": 8,
        "course_code": "MFD-2504",
        "credits": 5
      },
      {
        "id": 1886,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1887,
        "name": "Simulación Avanzada",
        "semester": 8,
        "course_code": "MFC-2503",
        "credits": 4
      },
      {
        "id": 1888,
        "name": "Tópicos Avanzados de Ingeniería",
        "semester": 8,
        "course_code": "MFF-2507",
        "credits": 5
      },
      {
        "id": 1889,
        "name": "Tópicos de Inteligencia Artificial",
        "semester": 8,
        "course_code": "MFC-2502",
        "credits": 4
      }
    ]
  },
  {
    "id": "industrial-distancia-mod-77",
    "careerSlug": "industrial",
    "careerName": "Ingeniería Industrial (A Distancia)",
    "degree": "Pregrado",
    "modality": "A Distancia",
    "moduleCode": "Mod 77",
    "specialty": "Manufactura",
    "statusLabel": "Anterior (2023)",
    "isLegacy": true,
    "subjects": [
      {
        "id": 1890,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1891,
        "name": "Dibujo Industrial",
        "semester": 1,
        "course_code": "INN-1008",
        "credits": 6
      },
      {
        "id": 1892,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1893,
        "name": "Química",
        "semester": 1,
        "course_code": "INC-1025",
        "credits": 4
      },
      {
        "id": 1894,
        "name": "Taller de Herramientas Intelectuales",
        "semester": 1,
        "course_code": "INH-1029",
        "credits": 4
      },
      {
        "id": 1895,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1896,
        "name": "Análisis de la Realidad Nacional",
        "semester": 2,
        "course_code": "INQ-1006",
        "credits": 3
      },
      {
        "id": 1897,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1898,
        "name": "Electricidad y Electrónica Industrial",
        "semester": 2,
        "course_code": "INC-1009",
        "credits": 4
      },
      {
        "id": 1899,
        "name": "Ingeniería de Sistemas",
        "semester": 2,
        "course_code": "INR-1017",
        "credits": 3
      },
      {
        "id": 1900,
        "name": "Probabilidad y Estadística",
        "semester": 2,
        "course_code": "AEC-1053",
        "credits": 4
      },
      {
        "id": 1901,
        "name": "Propiedades de los Materiales",
        "semester": 2,
        "course_code": "INC-1024",
        "credits": 4
      },
      {
        "id": 1902,
        "name": "Taller de Liderazgo",
        "semester": 2,
        "course_code": "INC-1030",
        "credits": 4
      },
      {
        "id": 1903,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1904,
        "name": "Economía",
        "semester": 3,
        "course_code": "AEC-1018",
        "credits": 4
      },
      {
        "id": 1905,
        "name": "Estadística Inferencial I",
        "semester": 3,
        "course_code": "AEF-1024",
        "credits": 5
      },
      {
        "id": 1906,
        "name": "Estudio del Trabajo I",
        "semester": 3,
        "course_code": "INJ-1011",
        "credits": 6
      },
      {
        "id": 1907,
        "name": "Metrología y Normalización",
        "semester": 3,
        "course_code": "AEC-1048",
        "credits": 4
      },
      {
        "id": 1908,
        "name": "Álgebra Lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1909,
        "name": "Algoritmos y Lenguajes de Programación",
        "semester": 4,
        "course_code": "INC-1005",
        "credits": 4
      },
      {
        "id": 1910,
        "name": "Estadística Inferencial II",
        "semester": 4,
        "course_code": "AEF-1025",
        "credits": 5
      },
      {
        "id": 1911,
        "name": "Estudio del Trabajo II",
        "semester": 4,
        "course_code": "INJ-1012",
        "credits": 6
      },
      {
        "id": 1912,
        "name": "Física",
        "semester": 4,
        "course_code": "INC-1013",
        "credits": 4
      },
      {
        "id": 1913,
        "name": "Higiene y Seguridad Industrial",
        "semester": 4,
        "course_code": "INF-1016",
        "credits": 5
      },
      {
        "id": 1914,
        "name": "Investigación de Operaciones I",
        "semester": 4,
        "course_code": "INC-1018",
        "credits": 4
      },
      {
        "id": 1915,
        "name": "Procesos de Fabricación",
        "semester": 4,
        "course_code": "INC-1023",
        "credits": 4
      },
      {
        "id": 1916,
        "name": "Administración de Operaciones I",
        "semester": 5,
        "course_code": "INC-1001",
        "credits": 4
      },
      {
        "id": 1917,
        "name": "Administración de Proyectos",
        "semester": 5,
        "course_code": "INR-1003",
        "credits": 3
      },
      {
        "id": 1918,
        "name": "Control Estadístico de la Calidad",
        "semester": 5,
        "course_code": "INF-1007",
        "credits": 5
      },
      {
        "id": 1919,
        "name": "Desarrollo Sustentable",
        "semester": 5,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1920,
        "name": "Ergonomía",
        "semester": 5,
        "course_code": "INF-1010",
        "credits": 5
      },
      {
        "id": 1921,
        "name": "Gestión de Costos",
        "semester": 5,
        "course_code": "AEC-1392",
        "credits": 4
      },
      {
        "id": 1922,
        "name": "Investigación de Operaciones II",
        "semester": 5,
        "course_code": "INC-1019",
        "credits": 4
      },
      {
        "id": 1923,
        "name": "Administración de Operaciones II",
        "semester": 6,
        "course_code": "INC-1002",
        "credits": 4
      },
      {
        "id": 1924,
        "name": "Administración del Mantenimiento",
        "semester": 6,
        "course_code": "INC-1004",
        "credits": 4
      },
      {
        "id": 1925,
        "name": "Ingeniería Económica",
        "semester": 6,
        "course_code": "AEC-1037",
        "credits": 4
      },
      {
        "id": 1926,
        "name": "Mercadotecnia",
        "semester": 6,
        "course_code": "AED-1044",
        "credits": 5
      },
      {
        "id": 1927,
        "name": "Seminario de Negocios",
        "semester": 6,
        "course_code": "MFI-2005",
        "credits": 4
      },
      {
        "id": 1928,
        "name": "Simulación",
        "semester": 6,
        "course_code": "INC-1027",
        "credits": 4
      },
      {
        "id": 1929,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1930,
        "name": "Gestión de los Sistemas de Calidad",
        "semester": 7,
        "course_code": "INC-1015",
        "credits": 4
      },
      {
        "id": 1931,
        "name": "Ingeniería de Calidad",
        "semester": 7,
        "course_code": "MFC-2002",
        "credits": 4
      },
      {
        "id": 1932,
        "name": "Logística y Cadenas de Suministro",
        "semester": 7,
        "course_code": "INH-1020",
        "credits": 4
      },
      {
        "id": 1933,
        "name": "Planeación Financiera",
        "semester": 7,
        "course_code": "INC-1021",
        "credits": 4
      },
      {
        "id": 1934,
        "name": "Planeación y Diseño de Instalaciones",
        "semester": 7,
        "course_code": "INC-1022",
        "credits": 4
      },
      {
        "id": 1935,
        "name": "Sistemas de Manufactura",
        "semester": 7,
        "course_code": "INF-1028",
        "credits": 5
      },
      {
        "id": 1936,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1937,
        "name": "Tópicos de la Industria Automotriz I",
        "semester": 7,
        "course_code": "MFC-2003",
        "credits": 4
      },
      {
        "id": 1938,
        "name": "Formulación y Evaluación de Proyectos",
        "semester": 8,
        "course_code": "AED-1030",
        "credits": 5
      },
      {
        "id": 1939,
        "name": "Manufactura Integrada por Computadora",
        "semester": 8,
        "course_code": "MFC-2006",
        "credits": 4
      },
      {
        "id": 1940,
        "name": "Relaciones Industriales",
        "semester": 8,
        "course_code": "INC-1026",
        "credits": 4
      },
      {
        "id": 1941,
        "name": "Simulación Avanzada",
        "semester": 8,
        "course_code": "MFQ-2007",
        "credits": 3
      },
      {
        "id": 1942,
        "name": "Tópicos de Manufactura Avanzada",
        "semester": 8,
        "course_code": "MFC-2001",
        "credits": 4
      },
      {
        "id": 1943,
        "name": "Tópicos de Optimización de Procesos",
        "semester": 8,
        "course_code": "MFC-2004",
        "credits": 4
      },
      {
        "id": 1944,
        "name": "Tópicos de la Industria Automotriz II",
        "semester": 8,
        "course_code": "MFC-2008",
        "credits": 4
      }
    ]
  },
  {
    "id": "sistemas-distancia-mod-87",
    "careerSlug": "sistemas",
    "careerName": "Ingeniería en Sistemas Computacionales (A Distancia)",
    "degree": "Pregrado",
    "modality": "A Distancia",
    "moduleCode": "Mod 87",
    "specialty": "Tecnologías Inteligentes",
    "statusLabel": "Vigente",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1945,
        "name": "Cálculo Diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1946,
        "name": "Fundamentos de Investigación",
        "semester": 1,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1947,
        "name": "Fundamentos de Programación",
        "semester": 1,
        "course_code": "SCD-1008",
        "credits": 5
      },
      {
        "id": 1948,
        "name": "Matemáticas Discretas",
        "semester": 1,
        "course_code": "AEF-1041",
        "credits": 5
      },
      {
        "id": 1949,
        "name": "Taller de Administración",
        "semester": 1,
        "course_code": "SCH-1024",
        "credits": 4
      },
      {
        "id": 1950,
        "name": "Taller de Ética",
        "semester": 1,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 1951,
        "name": "Algebra Lineal",
        "semester": 2,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 1952,
        "name": "Contabilidad Financiera",
        "semester": 2,
        "course_code": "AEC-1008",
        "credits": 4
      },
      {
        "id": 1953,
        "name": "Cálculo Integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 1954,
        "name": "Desarrollo Sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 1955,
        "name": "Fundamentos de Investigación",
        "semester": 2,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 1956,
        "name": "Física General",
        "semester": 2,
        "course_code": "SCF-1006",
        "credits": 5
      },
      {
        "id": 1957,
        "name": "Programación Orientada a Objetos",
        "semester": 2,
        "course_code": "SCD-1020",
        "credits": 5
      },
      {
        "id": 1958,
        "name": "Química",
        "semester": 2,
        "course_code": "AEC-1058",
        "credits": 4
      },
      {
        "id": 1959,
        "name": "Cultura Empresarial",
        "semester": 3,
        "course_code": "SCC-1005",
        "credits": 4
      },
      {
        "id": 1960,
        "name": "Cálculo Vectorial",
        "semester": 3,
        "course_code": "ACF-0904",
        "credits": 5
      },
      {
        "id": 1961,
        "name": "Estructura de Datos",
        "semester": 3,
        "course_code": "AED-1026",
        "credits": 5
      },
      {
        "id": 1962,
        "name": "Fundamentos de Bases de Datos",
        "semester": 3,
        "course_code": "AEF-1031",
        "credits": 5
      },
      {
        "id": 1963,
        "name": "Principios Eléctricos y Aplicaciones Digitales",
        "semester": 3,
        "course_code": "SCD-1018",
        "credits": 5
      },
      {
        "id": 1964,
        "name": "Probabilidad y Estadística",
        "semester": 3,
        "course_code": "AEF-1052",
        "credits": 5
      },
      {
        "id": 1965,
        "name": "Arquitectura de Computadoras",
        "semester": 4,
        "course_code": "SCD-1003",
        "credits": 5
      },
      {
        "id": 1966,
        "name": "Ecuaciones Diferenciales",
        "semester": 4,
        "course_code": "ACF-0905",
        "credits": 5
      },
      {
        "id": 1967,
        "name": "Fundamentos de Telecomunicaciones",
        "semester": 4,
        "course_code": "AEC-1034",
        "credits": 4
      },
      {
        "id": 1968,
        "name": "Investigación de Operaciones",
        "semester": 4,
        "course_code": "SCC-1013",
        "credits": 4
      },
      {
        "id": 1969,
        "name": "Programación Web",
        "semester": 4,
        "course_code": "AEB-1055",
        "credits": 5
      },
      {
        "id": 1970,
        "name": "Taller de Bases de Datos",
        "semester": 4,
        "course_code": "SCA-1025",
        "credits": 4
      },
      {
        "id": 1971,
        "name": "Tópicos Avanzados de Programación",
        "semester": 4,
        "course_code": "SCD-1027",
        "credits": 5
      },
      {
        "id": 1972,
        "name": "Administración de Bases de Datos",
        "semester": 5,
        "course_code": "SCB-1001",
        "credits": 5
      },
      {
        "id": 1973,
        "name": "Graficación",
        "semester": 5,
        "course_code": "SCC-1010",
        "credits": 4
      },
      {
        "id": 1974,
        "name": "Lenguajes de Interfaz",
        "semester": 5,
        "course_code": "SCC-1014",
        "credits": 4
      },
      {
        "id": 1975,
        "name": "Métodos Numéricos",
        "semester": 5,
        "course_code": "SCC-1017",
        "credits": 4
      },
      {
        "id": 1976,
        "name": "Redes de Computadora",
        "semester": 5,
        "course_code": "SCD-1021",
        "credits": 5
      },
      {
        "id": 1977,
        "name": "Sistemas Operativos",
        "semester": 5,
        "course_code": "AEC-1061",
        "credits": 4
      },
      {
        "id": 1978,
        "name": "Conmutación y Enrutamiento de Redes de Datos",
        "semester": 6,
        "course_code": "SCD-1004",
        "credits": 5
      },
      {
        "id": 1979,
        "name": "Fundamentos de Ingeniería de Software",
        "semester": 6,
        "course_code": "SCC-1007",
        "credits": 4
      },
      {
        "id": 1980,
        "name": "Lenguajes y Autómatas I",
        "semester": 6,
        "course_code": "SCD-1015",
        "credits": 5
      },
      {
        "id": 1981,
        "name": "Programación Lógica y Funcional",
        "semester": 6,
        "course_code": "SCC-1019",
        "credits": 4
      },
      {
        "id": 1982,
        "name": "Sistemas Pogramables",
        "semester": 6,
        "course_code": "SCD-1023",
        "credits": 4
      },
      {
        "id": 1983,
        "name": "Taller de Investigación I",
        "semester": 6,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 1984,
        "name": "Taller de Sistemas Operativos",
        "semester": 6,
        "course_code": "SCA-1026",
        "credits": 4
      },
      {
        "id": 1985,
        "name": "Administración de Redes",
        "semester": 7,
        "course_code": "SCA-1002",
        "credits": 4
      },
      {
        "id": 1986,
        "name": "Gestión de Proyectos de Software",
        "semester": 7,
        "course_code": "SCG-1009",
        "credits": 6
      },
      {
        "id": 1987,
        "name": "Ingeniería de Software",
        "semester": 7,
        "course_code": "SCD-1011",
        "credits": 5
      },
      {
        "id": 1988,
        "name": "Inteligencia Artificial",
        "semester": 7,
        "course_code": "SCC-1012",
        "credits": 4
      },
      {
        "id": 1989,
        "name": "Lenguajes y Autómatas II",
        "semester": 7,
        "course_code": "SCD-1016",
        "credits": 5
      },
      {
        "id": 1990,
        "name": "Simulación",
        "semester": 7,
        "course_code": "SCD-1022",
        "credits": 5
      },
      {
        "id": 1991,
        "name": "Taller de Investigación II",
        "semester": 7,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 1992,
        "name": "** Big Data y Análisis de Datos",
        "semester": 8,
        "course_code": "TED-2301",
        "credits": 5
      },
      {
        "id": 1993,
        "name": "** Ciencia de Datos",
        "semester": 8,
        "course_code": "TED-2304",
        "credits": 5
      },
      {
        "id": 1994,
        "name": "** Cómputo en la Nube",
        "semester": 8,
        "course_code": "TEF-2302",
        "credits": 5
      },
      {
        "id": 1995,
        "name": "** Internet de las Cosas",
        "semester": 8,
        "course_code": "TED-2303",
        "credits": 5
      },
      {
        "id": 1996,
        "name": "** Programación para Dispositivos Móviles",
        "semester": 8,
        "course_code": "TED-2305",
        "credits": 5
      }
    ]
  },
  {
    "id": "gestion-distancia-mod-96",
    "careerSlug": "gestion",
    "careerName": "Ingeniería en Gestión Empresarial (A Distancia)",
    "degree": "Pregrado",
    "modality": "A Distancia",
    "moduleCode": "Mod 96",
    "specialty": "Gestión de la Calidad en Proyectos",
    "statusLabel": "2025",
    "isLegacy": false,
    "subjects": [
      {
        "id": 1997,
        "name": "Cálculo diferencial",
        "semester": 1,
        "course_code": "ACF-0901",
        "credits": 5
      },
      {
        "id": 1998,
        "name": "Desarrollo humano",
        "semester": 1,
        "course_code": "GEC-0905",
        "credits": 4
      },
      {
        "id": 1999,
        "name": "Dinámica social",
        "semester": 1,
        "course_code": "AEC-1014",
        "credits": 4
      },
      {
        "id": 2000,
        "name": "Fundamentos de física",
        "semester": 1,
        "course_code": "GEC-0909",
        "credits": 4
      },
      {
        "id": 2001,
        "name": "Fundamentos de gestión empresarial",
        "semester": 1,
        "course_code": "AEF-1074",
        "credits": 5
      },
      {
        "id": 2002,
        "name": "Fundamentos de química",
        "semester": 1,
        "course_code": "GEF-0910",
        "credits": 5
      },
      {
        "id": 2003,
        "name": "Contabilidad orientada a los negocios",
        "semester": 2,
        "course_code": "GED-0903",
        "credits": 5
      },
      {
        "id": 2004,
        "name": "Cálculo integral",
        "semester": 2,
        "course_code": "ACF-0902",
        "credits": 5
      },
      {
        "id": 2005,
        "name": "Desarrollo humano",
        "semester": 2,
        "course_code": "GEC-2305",
        "credits": 4
      },
      {
        "id": 2006,
        "name": "Desarrollo sustentable",
        "semester": 2,
        "course_code": "ACD-0908",
        "credits": 5
      },
      {
        "id": 2007,
        "name": "Legislación laboral",
        "semester": 2,
        "course_code": "GEE-0918",
        "credits": 4
      },
      {
        "id": 2008,
        "name": "Software de aplicación ejecutivo",
        "semester": 2,
        "course_code": "AEB-1082",
        "credits": 5
      },
      {
        "id": 2009,
        "name": "Taller de ética",
        "semester": 2,
        "course_code": "ACA-0907",
        "credits": 4
      },
      {
        "id": 2010,
        "name": "Costos empresariales",
        "semester": 3,
        "course_code": "GED-0904",
        "credits": 5
      },
      {
        "id": 2011,
        "name": "Economía empresarial",
        "semester": 3,
        "course_code": "AEF-1071",
        "credits": 5
      },
      {
        "id": 2012,
        "name": "Fundamentos de investigación",
        "semester": 3,
        "course_code": "ACC-0906",
        "credits": 4
      },
      {
        "id": 2013,
        "name": "Marco legal de las organizaciones",
        "semester": 3,
        "course_code": "AEC-1078",
        "credits": 4
      },
      {
        "id": 2014,
        "name": "Probabilidad y estadística descriptiva",
        "semester": 3,
        "course_code": "GED-0921",
        "credits": 5
      },
      {
        "id": 2015,
        "name": "Álgebra lineal",
        "semester": 3,
        "course_code": "ACF-0903",
        "credits": 5
      },
      {
        "id": 2016,
        "name": "Diseño organizacional",
        "semester": 4,
        "course_code": "AED-1015",
        "credits": 5
      },
      {
        "id": 2017,
        "name": "Entorno macroeconómico",
        "semester": 4,
        "course_code": "GEF-0906",
        "credits": 5
      },
      {
        "id": 2018,
        "name": "Estadística inferencial I",
        "semester": 4,
        "course_code": "GEG-0907",
        "credits": 6
      },
      {
        "id": 2019,
        "name": "Habilidades directivas I",
        "semester": 4,
        "course_code": "GEC-0913",
        "credits": 4
      },
      {
        "id": 2020,
        "name": "Ingeniería de procesos",
        "semester": 4,
        "course_code": "GEF-0915",
        "credits": 5
      },
      {
        "id": 2021,
        "name": "Instrumentos de presupuestación empresarial",
        "semester": 4,
        "course_code": "GED-0917",
        "credits": 5
      },
      {
        "id": 2022,
        "name": "Estadística inferencial II",
        "semester": 5,
        "course_code": "GEG-0908",
        "credits": 6
      },
      {
        "id": 2023,
        "name": "Finanzas en las organizaciones",
        "semester": 5,
        "course_code": "AEF-1073",
        "credits": 5
      },
      {
        "id": 2024,
        "name": "Gestión de la producción I",
        "semester": 5,
        "course_code": "GEC-0911",
        "credits": 4
      },
      {
        "id": 2025,
        "name": "Habilidades directivas II",
        "semester": 5,
        "course_code": "GEC-0914",
        "credits": 4
      },
      {
        "id": 2026,
        "name": "Investigación de operaciones",
        "semester": 5,
        "course_code": "AEF-1076",
        "credits": 5
      },
      {
        "id": 2027,
        "name": "Mercadotecnia",
        "semester": 5,
        "course_code": "GEF-0919",
        "credits": 5
      },
      {
        "id": 2028,
        "name": "Taller de investigación I",
        "semester": 5,
        "course_code": "ACA-0909",
        "credits": 4
      },
      {
        "id": 2029,
        "name": "El emprendedor y la innovación",
        "semester": 6,
        "course_code": "AED-1072",
        "credits": 5
      },
      {
        "id": 2030,
        "name": "Gestión de la producción II",
        "semester": 6,
        "course_code": "GEC-0912",
        "credits": 4
      },
      {
        "id": 2031,
        "name": "Gestión del capital humano",
        "semester": 6,
        "course_code": "AEG-1075",
        "credits": 6
      },
      {
        "id": 2032,
        "name": "Ingeniería económica",
        "semester": 6,
        "course_code": "GEF-0916",
        "credits": 5
      },
      {
        "id": 2033,
        "name": "Sistemas de gestión de calidad",
        "semester": 6,
        "course_code": "GCF-2501",
        "credits": 5
      },
      {
        "id": 2034,
        "name": "Taller de investigación II",
        "semester": 6,
        "course_code": "ACA-0910",
        "credits": 4
      },
      {
        "id": 2035,
        "name": "Cadena de suministro",
        "semester": 7,
        "course_code": "GEF-0902",
        "credits": 5
      },
      {
        "id": 2036,
        "name": "Fundamentos de Core Tools",
        "semester": 7,
        "course_code": "GCF-2503",
        "credits": 5
      },
      {
        "id": 2037,
        "name": "Gestión de proyectos de mejora continua",
        "semester": 7,
        "course_code": "GCF-2502",
        "credits": 5
      },
      {
        "id": 2038,
        "name": "Gestión estratégica",
        "semester": 7,
        "course_code": "AED-1035",
        "credits": 5
      },
      {
        "id": 2039,
        "name": "Plan de negocios",
        "semester": 7,
        "course_code": "GED-0920",
        "credits": 5
      },
      {
        "id": 2040,
        "name": "Sistemas de información de la mercadotecnia",
        "semester": 7,
        "course_code": "GED-0922",
        "credits": 5
      },
      {
        "id": 2041,
        "name": "Administración de la salud y seguridad ocupacional",
        "semester": 8,
        "course_code": "GEF-0901",
        "credits": 5
      },
      {
        "id": 2042,
        "name": "Calidad aplicada a la gestión empresarial",
        "semester": 8,
        "course_code": "AED-1069",
        "credits": 5
      },
      {
        "id": 2043,
        "name": "Factibilidad de proyectos",
        "semester": 8,
        "course_code": "GCF-2504",
        "credits": 5
      },
      {
        "id": 2044,
        "name": "Mercadotecnia electrónica",
        "semester": 8,
        "course_code": "AEB-1045",
        "credits": 5
      },
      {
        "id": 2045,
        "name": "Método de solución de problemas",
        "semester": 8,
        "course_code": "GCF-2505",
        "credits": 5
      },
      {
        "id": 2046,
        "name": "Habilidades blandas para la gestión de proyectos de calidad",
        "semester": 9,
        "course_code": "GCF-2506",
        "credits": 5
      }
    ]
  },
  {
    "id": "posgrado-doctorado-ciencias-ingenieria",
    "careerSlug": "posgrado",
    "careerName": "Doctorado en Ciencias de la Ingeniería",
    "degree": "Posgrado",
    "modality": "Escolarizado",
    "moduleCode": "DCI",
    "specialty": "8 Semestres · 164 Créditos",
    "statusLabel": "Posgrado",
    "isLegacy": false,
    "subjects": [
      {
        "id": 2047,
        "name": "Seminario de Investigación",
        "semester": 1,
        "course_code": "DCI-101",
        "credits": 16
      },
      {
        "id": 2048,
        "name": "Seminario Predoctoral",
        "semester": 1,
        "course_code": "DCI-102",
        "credits": 8
      },
      {
        "id": 2049,
        "name": "Proyecto de Investigación I",
        "semester": 2,
        "course_code": "DCI-201",
        "credits": 16
      },
      {
        "id": 2050,
        "name": "Proyecto de Investigación II",
        "semester": 3,
        "course_code": "DCI-301",
        "credits": 16
      },
      {
        "id": 2051,
        "name": "Proyecto de Investigación III",
        "semester": 4,
        "course_code": "DCI-401",
        "credits": 16
      },
      {
        "id": 2052,
        "name": "Proyecto de Investigación IV",
        "semester": 5,
        "course_code": "DCI-501",
        "credits": 16
      },
      {
        "id": 2053,
        "name": "Examen Predoctoral",
        "semester": 6,
        "course_code": "DCI-601",
        "credits": 8
      },
      {
        "id": 2054,
        "name": "Proyecto de Investigación V",
        "semester": 7,
        "course_code": "DCI-701",
        "credits": 16
      },
      {
        "id": 2055,
        "name": "Tesis",
        "semester": 8,
        "course_code": "DCI-801",
        "credits": 52
      }
    ]
  },
  {
    "id": "posgrado-maestria-ingenieria",
    "careerSlug": "posgrado",
    "careerName": "Maestría en Ingeniería",
    "degree": "Posgrado",
    "modality": "Escolarizado",
    "moduleCode": "MI",
    "specialty": "Control Digital / Sistemas Inteligentes · 100 Créditos",
    "statusLabel": "Posgrado",
    "isLegacy": false,
    "subjects": [
      {
        "id": 2056,
        "name": "Seminario I",
        "semester": 1,
        "course_code": "MI-101",
        "credits": 4
      },
      {
        "id": 2057,
        "name": "Matemáticas Aplicadas a la Ingeniería (Básica I)",
        "semester": 1,
        "course_code": "MI-102",
        "credits": 6
      },
      {
        "id": 2058,
        "name": "Programación (Básica II)",
        "semester": 1,
        "course_code": "MI-103",
        "credits": 6
      },
      {
        "id": 2059,
        "name": "Estadística Aplicada en el Diseño de Experimentos (Básica III)",
        "semester": 2,
        "course_code": "MI-201",
        "credits": 6
      },
      {
        "id": 2060,
        "name": "Seminario II",
        "semester": 2,
        "course_code": "MI-202",
        "credits": 4
      },
      {
        "id": 2061,
        "name": "Modelado Matemático (Básica IV)",
        "semester": 3,
        "course_code": "MI-301",
        "credits": 6
      },
      {
        "id": 2062,
        "name": "Seminario III",
        "semester": 3,
        "course_code": "MI-302",
        "credits": 4
      },
      {
        "id": 2063,
        "name": "Minería de Datos (Optativa)",
        "semester": 1,
        "course_code": "MI-OPT1",
        "credits": 6
      },
      {
        "id": 2064,
        "name": "Investigación de Operaciones (Optativa)",
        "semester": 2,
        "course_code": "MI-OPT2",
        "credits": 6
      },
      {
        "id": 2065,
        "name": "Inteligencia Artificial (Optativa)",
        "semester": 2,
        "course_code": "MI-OPT3",
        "credits": 6
      },
      {
        "id": 2066,
        "name": "Robótica (Optativa Control Digital)",
        "semester": 2,
        "course_code": "MI-OPT4",
        "credits": 6
      },
      {
        "id": 2067,
        "name": "Visión Artificial (Optativa)",
        "semester": 3,
        "course_code": "MI-OPT5",
        "credits": 6
      },
      {
        "id": 2068,
        "name": "Optimización y Simulación de Procesos (Optativa Sist. Int.)",
        "semester": 3,
        "course_code": "MI-OPT6",
        "credits": 6
      },
      {
        "id": 2069,
        "name": "Programación de Aplicaciones Eficientes (Optativa Sist. Int.)",
        "semester": 3,
        "course_code": "MI-OPT7",
        "credits": 6
      },
      {
        "id": 2070,
        "name": "Modelación y Optimización de Sistemas de Manufactura (Optativa Sist. Int.)",
        "semester": 3,
        "course_code": "MI-OPT8",
        "credits": 6
      },
      {
        "id": 2071,
        "name": "Temas Selectos I",
        "semester": 3,
        "course_code": "MI-OPT9",
        "credits": 6
      },
      {
        "id": 2072,
        "name": "Temas Selectos II",
        "semester": 3,
        "course_code": "MI-OPT10",
        "credits": 6
      },
      {
        "id": 2073,
        "name": "Tesis",
        "semester": 4,
        "course_code": "MI-401",
        "credits": 40
      }
    ]
  },
  {
    "id": "posgrado-maestria-ciencias-materiales",
    "careerSlug": "posgrado",
    "careerName": "Maestría en Ciencias de los Materiales",
    "degree": "Posgrado",
    "modality": "Escolarizado",
    "moduleCode": "MCM",
    "specialty": "Modelación / Procesamiento / Materiales Avanzados · 100 Créditos",
    "statusLabel": "Posgrado",
    "isLegacy": false,
    "subjects": [
      {
        "id": 2074,
        "name": "Seminario de Investigación I",
        "semester": 1,
        "course_code": "MCM-101",
        "credits": 4
      },
      {
        "id": 2075,
        "name": "Física de Materiales (Básica I)",
        "semester": 1,
        "course_code": "MCM-102",
        "credits": 6
      },
      {
        "id": 2076,
        "name": "Matemáticas Aplicadas (Básica II)",
        "semester": 1,
        "course_code": "MCM-103",
        "credits": 6
      },
      {
        "id": 2077,
        "name": "Termodinámica y Cinética (Básica III)",
        "semester": 1,
        "course_code": "MCM-104",
        "credits": 6
      },
      {
        "id": 2078,
        "name": "Seminario de Investigación II",
        "semester": 2,
        "course_code": "MCM-201",
        "credits": 4
      },
      {
        "id": 2079,
        "name": "Fenómenos de Transporte (Básica IV)",
        "semester": 2,
        "course_code": "MCM-202",
        "credits": 6
      },
      {
        "id": 2080,
        "name": "Seminario de Investigación III",
        "semester": 3,
        "course_code": "MCM-301",
        "credits": 4
      },
      {
        "id": 2081,
        "name": "Análisis Numérico (Optativa)",
        "semester": 2,
        "course_code": "MCM-OPT1",
        "credits": 6
      },
      {
        "id": 2082,
        "name": "Ingeniería Molecular (Optativa)",
        "semester": 2,
        "course_code": "MCM-OPT2",
        "credits": 6
      },
      {
        "id": 2083,
        "name": "Mecánica de Materiales (Optativa)",
        "semester": 2,
        "course_code": "MCM-OPT3",
        "credits": 6
      },
      {
        "id": 2084,
        "name": "Simulación de Procesos de Fabricación (Optativa)",
        "semester": 2,
        "course_code": "MCM-OPT4",
        "credits": 6
      },
      {
        "id": 2085,
        "name": "Microscopía y Difracción (Optativa)",
        "semester": 2,
        "course_code": "MCM-OPT5",
        "credits": 6
      },
      {
        "id": 2086,
        "name": "Procesamiento de Materiales (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT6",
        "credits": 6
      },
      {
        "id": 2087,
        "name": "Técnicas de Caracterización (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT7",
        "credits": 6
      },
      {
        "id": 2088,
        "name": "Transformaciones de Fase (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT8",
        "credits": 6
      },
      {
        "id": 2089,
        "name": "Simulación con Elemento Finito (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT9",
        "credits": 6
      },
      {
        "id": 2090,
        "name": "Ciencia e Ingeniería de Procesos (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT10",
        "credits": 6
      },
      {
        "id": 2091,
        "name": "Control Estadístico de Procesos (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT11",
        "credits": 6
      },
      {
        "id": 2092,
        "name": "Corrosión y Degradación de Materiales (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT12",
        "credits": 6
      },
      {
        "id": 2093,
        "name": "Solidificación (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT13",
        "credits": 6
      },
      {
        "id": 2094,
        "name": "Materiales Cerámicos (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT14",
        "credits": 6
      },
      {
        "id": 2095,
        "name": "Nanomateriales (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT15",
        "credits": 6
      },
      {
        "id": 2096,
        "name": "Materiales Avanzados (Optativa)",
        "semester": 3,
        "course_code": "MCM-OPT16",
        "credits": 6
      },
      {
        "id": 2097,
        "name": "Tesis",
        "semester": 4,
        "course_code": "MCM-401",
        "credits": 40
      }
    ]
  },
  {
    "id": "posgrado-maestria-ingenieria-industrial",
    "careerSlug": "posgrado",
    "careerName": "Maestría en Ingeniería Industrial",
    "degree": "Posgrado",
    "modality": "Escolarizado",
    "moduleCode": "MII",
    "specialty": "Ing. Estadística / Optimización y Simulación · 100 Créditos",
    "statusLabel": "Posgrado",
    "isLegacy": false,
    "subjects": [
      {
        "id": 2098,
        "name": "Seminario I",
        "semester": 1,
        "course_code": "MII-101",
        "credits": 4
      },
      {
        "id": 2099,
        "name": "Estadística (Básica I)",
        "semester": 1,
        "course_code": "MII-102",
        "credits": 6
      },
      {
        "id": 2100,
        "name": "Investigación de Operaciones (Básica II)",
        "semester": 1,
        "course_code": "MII-103",
        "credits": 6
      },
      {
        "id": 2101,
        "name": "Seminario II",
        "semester": 2,
        "course_code": "MII-201",
        "credits": 4
      },
      {
        "id": 2102,
        "name": "Análisis Económico (Básica III)",
        "semester": 2,
        "course_code": "MII-202",
        "credits": 6
      },
      {
        "id": 2103,
        "name": "Administración de la Producción y las Operaciones (Básica IV)",
        "semester": 3,
        "course_code": "MII-301",
        "credits": 6
      },
      {
        "id": 2104,
        "name": "Seminario III",
        "semester": 3,
        "course_code": "MII-302",
        "credits": 4
      },
      {
        "id": 2105,
        "name": "Estadística Multivariada (Optativa)",
        "semester": 1,
        "course_code": "MII-OPT1",
        "credits": 6
      },
      {
        "id": 2106,
        "name": "Ingeniería de Calidad (Optativa)",
        "semester": 2,
        "course_code": "MII-OPT2",
        "credits": 6
      },
      {
        "id": 2107,
        "name": "Ingeniería de Confiabilidad (Optativa)",
        "semester": 2,
        "course_code": "MII-OPT3",
        "credits": 6
      },
      {
        "id": 2108,
        "name": "Tópicos Selectos de Calidad (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT4",
        "credits": 6
      },
      {
        "id": 2109,
        "name": "Planificación y Control de Sistemas de Calidad (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT5",
        "credits": 6
      },
      {
        "id": 2110,
        "name": "Diseño de Experimentos (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT6",
        "credits": 6
      },
      {
        "id": 2111,
        "name": "Sistemas de Manufactura (Optativa)",
        "semester": 2,
        "course_code": "MII-OPT7",
        "credits": 6
      },
      {
        "id": 2112,
        "name": "Tópicos Selectos de Manufactura (Optativa)",
        "semester": 2,
        "course_code": "MII-OPT8",
        "credits": 6
      },
      {
        "id": 2113,
        "name": "Tópicos de Inteligencia Artificial (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT9",
        "credits": 6
      },
      {
        "id": 2114,
        "name": "Logística y Cadena de Suministros (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT10",
        "credits": 6
      },
      {
        "id": 2115,
        "name": "Simulación (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT11",
        "credits": 6
      },
      {
        "id": 2116,
        "name": "Técnicas Numéricas para la Optimización (Optativa)",
        "semester": 3,
        "course_code": "MII-OPT12",
        "credits": 6
      },
      {
        "id": 2117,
        "name": "Tesis",
        "semester": 4,
        "course_code": "MII-401",
        "credits": 40
      }
    ]
  }
];
