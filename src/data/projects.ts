
export interface Project {
    id: string
    title: string
    subtitle: string
    description: string
    details: string
    technologies: string[]
    image: string
    status: 'completed' | 'finishing' | 'development'
    featured: boolean
    github?: string
    demo?: string
    features: string[]
}

export const projects: Project[] = [
    {
        id: 'ponlab',
        title: 'PONLab',
        subtitle: 'Gestão e Monitoramento de Capacidade PON',

        description:
            'Sistema de monitoramento de infraestrutura de redes ópticas, com coleta automatizada de dados e indicadores de capacidade.',

        details:
            'Solução desenvolvida para automatizar a coleta, o processamento e a visualização de informações de equipamentos OLT, auxiliando na gestão da capacidade da rede. A versão demonstrativa utiliza dados fictícios.',

        technologies: [
            'Python',
            'Streamlit',
            'Pandas',
            'Telnet',
            'Linux',
            'Excel'
        ],

        image: '/projects/ponlab.png',
        status: 'completed',
        featured: true,
        github: 'https://github.com/ThaisRomero/PONLab',

        features: [
            'Coleta automatizada de informações',
            'Monitoramento de capacidade PON',
            'Suporte a múltiplos fabricantes de OLT',
            'Dashboard interativo',
            'Histórico de utilização',
            'Exportação de relatórios',
            'Indicadores e alertas de capacidade'
        ]
    },
    {
        id: 'encanto',
        title: 'Encanto Gastronomia',
        subtitle: 'Aplicação web de restaurante e delivery',

        description:
            'Aplicação web responsiva de um restaurante fictício, com sistema de delivery, carrinho de compras, checkout, pagamento simulado e área do cliente.',

        details:
            'Projeto front-end desenvolvido com React que simula uma experiência completa de restaurante digital, desde a consulta ao cardápio até a finalização e o acompanhamento de pedidos. A aplicação possui gerenciamento de estados, validação de formulários, regras de negócio, componentes reutilizáveis e persistência de dados no navegador. As operações de autenticação, pagamento e reservas são demonstrativas.',

        technologies: [
            'React',
            'JavaScript',
            'CSS3',
            'React Router',
            'Ant Design',
            'LocalStorage',
            'SessionStorage'
        ],

        image: '/projects/encanto.png',
        status: 'completed',
        featured: true,

        github: 'https://github.com/ThaisRomero/restaurant',
        demo: 'https://encanto-gastronomia.vercel.app/',

        features: [
            'Interface responsiva para desktop e mobile',
            'Cardápio e catálogo de produtos por categorias',
            'Carrinho de compras com atualização dinâmica',
            'Checkout com validação de formulários',
            'Simulação de diferentes formas de pagamento',
            'Acompanhamento dinâmico de pedidos',
            'Login e cadastro demonstrativos',
            'Dashboard com indicadores dinâmicos',
            'Histórico e repetição de pedidos',
            'Gerenciamento de pratos favoritos',
            'Controle de disponibilidade e gerenciamento de reservas',
            'Visualização e edição do perfil',
            'Persistência de dados no navegador'
        ]
    },
    {
        id: 'portfolio',
        title: 'Portfólio Interativo',
        subtitle: 'Portfólio profissional de tecnologia',

        description:
            'Portfólio pessoal com identidade visual tecnológica, terminal interativo e experiências dinâmicas de navegação.',

        details:
            'Aplicação desenvolvida para apresentar minha trajetória profissional, conhecimentos e projetos, explorando componentização, animações e interatividade.',

        technologies: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'Vite',
            'Framer Motion',
            'Canvas API'
        ],

        image: '/projects/portfolio.png',
        status: 'completed',
        featured: false,

        github: 'https://github.com/ThaisRomero/interactive-portifolio',

        features: [
            'Terminal interativo funcional',
            'Fundo animado com partículas',
            'Efeito de digitação',
            'Navegação com Scroll Spy',
            'Layout responsivo',
            'Animações durante a rolagem'
        ]
    }
]
