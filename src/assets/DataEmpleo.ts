export interface Empleo {
    id: number;
    image: string;
    title: string;
    description: string;
    fecha: string;
    ubicacion: string;
    modalidad?: "Presencial" | "Remoto" | "Hibrido";
    tipo?: "Tiempo completo" | "Medio tiempo" | "Practicas" | "Temporal" | "MIxto";
    requirements: string[];
    mode: string[];
}

export const EmpleoData: Empleo[] = [
    {
        id: 1,
        image: "/imgs/jobs/Ninera.png",
        title: "Niñera con apoyo en el hogar",
        description: "Persona que se encarga del cuidado de niños, y también del servicio doméstico cuando los niños están el jardín, colegio, talleres o cuando son supervisados por sus padres u otro familiar.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 20 a 45 años.",
            "Conocimiento de cuidado de niños.",
            "Contar con experiencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa a más.",
        ],
        mode: [
            "Interna(Horario máximo de 12 horas).",
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos.",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 2,
        image: "/imgs/jobs/Personal_de_limpieza.png",
        title: "Personal de limpieza",
        description: "Persona que se encarga de limpieza de casas, edificios, condominios y piscinas. Realiza la limpieza y mantenimiento de vidrios, ventanas, losetas, etc.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "Tiempo completo",
        requirements: [
            "Edad entre 20 a 55 años.",
            "Contar con la expirencia mínima de 6 meses en áreas de manteminiento y/o limpieza en empresas de limpieza.",
            "Manejo de materiales y útiles de limpieza.",
            "Secundaria completa o incompleta.",
            "Persona dinámica, responsable y proactiva."
        ],
        mode: [
            "Tiempo completo(8 horas).",
            "Medio tiempo(4 o 5 horas).",
        ]
    },
    {
        id: 3,
        image: "/imgs/jobs/Enfermera_tecnica.png",
        title: "Enfermera técnica",
        description: "Persona que se encarga de brindar cuidados a pacientes diagnosticados con enfermedades crónicas, terminales o en estado de recuperación.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 23 a 55 años.",
            "Gusto por el trabajo con adultos mayores.",
            "Contar con la expirencia mínima de 6 meses en áreas de cuidado de adultos mayores.",
            "Estudios culminados de enfermería.",
            "Persona paciente y tolerante.",
            "Conocimientos en terapia física."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(6 horas).",
            "Domingos y feriados(cubre días libres).",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 4,
        image: "/imgs/jobs/Apoyo_de_ancianos.png",
        title: "Cuidadora de ancianos con apoyo en el hogar",
        description: "Dar cuidados especiales al adulto mayor y prestar una adecuada compañia. Funciones domésticas en horas muertas. Labores divididas 70% cuidado del adulto mayor y 30% servicio domésticas.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "Medio tiempo",
        requirements: [
            "Edad entre 25 a 55 años.",
            "Gusto por el trabajo con adultos mayores.",
            "Contar con la expirencia mínima de 6 meses en áreas de cuidado de adultos mayores.",
            "Conocer métodos de terapia física(en algunos casos).",
            "Persona paciente y tolerante."
        ],
        mode: [
            "Externa(cama afuera).",
            "Medio tiempo(6 horas).",
            "Domingos y feriados(cubre días libres).",
        ]
    },
    {
        id: 5,
        image: "/imgs/jobs/Asesora_del_hogar_adulto_mayor.png",
        title: "Cuidadora del adulto mayor exclusiva",
        description: "Persona que se encarga de dar cuidados especiales al adulto mayor y prestar una adecuada compañia.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 25 a 55 años.",
            "Gusto por el trabajo con adultos mayores.",
            "Contar con la expirencia mínima de 6 meses.",
            "Conocimiento en terapia física.",
            "Persona paciente y tolerante."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(6 horas).",
            "Domingos y feriados(cubre días libres).",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 6,
        image: "/imgs/jobs/Asesora_del_hogar_ninos.png",
        title: "Asesora de hogar y apoyo con niños",
        description: "Persona que se encarga en su mayoria del servicio doméstico, culminando las labores del hogar se encarga del cuidado del bebé. Labores divididas en 70% hogar y 30% niños.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 18 a 55 años.",
            "Responsable, honesta y puntual.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos."
        ]
    },
    {
        id: 7,
        image: "/imgs/jobs/Nana_exclusiva.png",
        title: "Nana exclusiva",
        description: "Persona que se encarga exclusivamente al cuidado desde recién nacidos hasta los dos años(cuidado al 100% de lo referente al bebé).",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 23 a 45 años.",
            "Conocimiento de cuidado de niños de 0 a 2 años.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos.",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 8,
        image: "/imgs/jobs/Ninera_exclusiva.png",
        title: "Niñera exclusiva",
        description: "Persona que se encarga exclusivamente al cuidado desde los dos años hasta los cinco años.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 23 a 45 años.",
            "Conocimiento de cuidado de niños.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos.",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 9,
        image: "/imgs/jobs/Maestra_sombra.png",
        title: "Maestra sombra",
        description: "Persona que ayuda a la integración socioeducativa a niños que tienen dificultades para hacerlo por sí mismos(TEA, alteraciones del lenguaje, etc).",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 23 a 55 años.",
            "Conocimiento pedagógico eneducación especial.",
            "Contar con expirencia minima a 6 meses.",
            "Egresada de educación inicial o emgermería con especialidad con niños con habilidades diferentes.",
            "Ser empática y paciente."
        ],
        mode: [
            "Interna(horario máximo de 12 horas).",
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Horario máximo 12 horas."
        ]
    },
    {
        id: 10,
        image: "/imgs/jobs/Asesora_del_hogar_bebes.png",
        title: "Asesora de hogar con apoyo con bebés",
        description: "Persona que se encarga en su mayoria del servicio doméstico, culminando las labores del hogar se encarga del cuidado del bebé o ayuda a la madre en momentos donde requiera tiempo para ella. Labores divididas en 70% hogar y 30% niños.",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 20 a 55 años.",
            "Responsable, honesta y puntual.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos."
        ]
    },
    {
        id: 11,
        image: "/imgs/jobs/Nana.png",
        title: "Nana con apoyo en el hogar",
        description: "Persona que se encarga del cuidado del recién nacido hasta los 2 años. Realiza labores domésticas cuando el bebé se encuentra tomando siesta o este al cuidado de la mamá u otro familiar(70% bebé - 10% casa).",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 23 a 45 años.",
            "Conocimiento de cuidado de niños de 0 a 2 años.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos.",
            "Horario maximo 12 horas."
        ]
    },
    {
        id: 12,
        image: "/imgs/jobs/Asesora_del_hogar_exclusiva.png",
        title: "Asesora de hogar exclusiva",
        description: "Persona que se encarga de limpieza, cocina, lavado, planchado y otras funciones según requerimiento(exclusiva 100% funciones domésticas).",
        fecha: "2025-02-14",
        ubicacion: "Trujillo",
        modalidad: "Presencial",
        tipo: "MIxto",
        requirements: [
            "Edad entre 18 a 55 años.",
            "Responsable, honesta y puntual.",
            "Contar con expirencia mayor a 6 meses.",
            "Tener grado de instrucción secundaria completa."
        ],
        mode: [
            "Externa(4 a 12 horas).",
            "Medio tiempo(4 o 5 horas).",
            "Domingos y feriados(cubre días libres).",
            "Por días fijos.",
            "Horario maximo 12 horas."

        ]
    },

]