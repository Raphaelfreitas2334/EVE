export interface User {
    id: number;
    name: string;
    email: string;
    profile: "Administrador" | "Professor" | "Secretaria" | "Coordenador";
    status: "Ativo" | "Inativo" | "Bloqueado";
    course: string;
    lastAccess: string;
}

export const users: User[] = [
    {
        id: 1,
        name: "Raphael Santos",
        email: "raphael.santos@eve.edu.br",
        profile: "Administrador",
        status: "Ativo",
        course: "Todos",
        lastAccess: "05/10/2026 08:42",
    },
    {
        id: 2,
        name: "Ana Beatriz Oliveira",
        email: "ana.oliveira@eve.edu.br",
        profile: "Professor",
        status: "Ativo",
        course: "Desenvolvimento de Sistemas",
        lastAccess: "05/10/2026 08:15",
    },
    {
        id: 3,
        name: "Carlos Eduardo Santos",
        email: "carlos.santos@eve.edu.br",
        profile: "Professor",
        status: "Ativo",
        course: "Ciência de Dados",
        lastAccess: "04/10/2026 19:32",
    },
    {
        id: 4,
        name: "Fernanda Alves Rocha",
        email: "fernanda.rocha@eve.edu.br",
        profile: "Coordenador",
        status: "Ativo",
        course: "Desenvolvimento de Sistemas",
        lastAccess: "04/10/2026 16:20",
    },
    {
        id: 5,
        name: "Juliana Mendes Oliveira",
        email: "juliana.oliveira@eve.edu.br",
        profile: "Professor",
        status: "Inativo",
        course: "Banco de Dados",
        lastAccess: "28/09/2026 14:10",
    },
    {
        id: 6,
        name: "Bruno Henrique Silva",
        email: "bruno.silva@eve.edu.br",
        profile: "Professor",
        status: "Ativo",
        course: "Programação Front-End",
        lastAccess: "05/10/2026 07:55",
    },
    {
        id: 7,
        name: "Mariana Costa",
        email: "mariana.costa@eve.edu.br",
        profile: "Secretaria",
        status: "Ativo",
        course: "Todos",
        lastAccess: "05/10/2026 08:01",
    },
    {
        id: 8,
        name: "Lucas Ferreira",
        email: "lucas.ferreira@eve.edu.br",
        profile: "Professor",
        status: "Bloqueado",
        course: "Análise de Sistemas",
        lastAccess: "22/09/2026 11:42",
    },
    {
        id: 9,
        name: "Patricia Gomes",
        email: "patricia.gomes@eve.edu.br",
        profile: "Coordenador",
        status: "Ativo",
        course: "Ciência de Dados",
        lastAccess: "05/10/2026 07:30",
    },
    {
        id: 10,
        name: "André Ferreira",
        email: "andre.ferreira@eve.edu.br",
        profile: "Professor",
        status: "Ativo",
        course: "Programação Front-End",
        lastAccess: "03/10/2026 18:12",
    },
    {
        id: 11,
        name: "Camila Rocha",
        email: "camila.rocha@eve.edu.br",
        profile: "Professor",
        status: "Ativo",
        course: "Ciência de Dados",
        lastAccess: "05/10/2026 06:58",
    },
    {
        id: 12,
        name: "Eduardo Martins",
        email: "eduardo.martins@eve.edu.br",
        profile: "Secretaria",
        status: "Ativo",
        course: "Todos",
        lastAccess: "04/10/2026 17:45",
    },
];