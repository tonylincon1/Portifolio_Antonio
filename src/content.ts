// Todo o conteúdo do site fica aqui, em EN e PT.
// Para atualizar o portfólio, normalmente basta editar este arquivo.

export type Lang = 'en' | 'pt'
export type T = Record<Lang, string>

export const profile = {
  name: 'Antônio Ramos',
  email: 'antonio.ddramos@gmail.com',
  linkedin: 'https://www.linkedin.com/in/antoniodramos/',
  github: 'https://github.com/tonylincon1',
  location: { en: 'Porto, Portugal', pt: 'Porto, Portugal' } as T,
  photo: '/antonio.jpg',
}

export const ui = {
  nav: {
    about: { en: 'About', pt: 'Sobre' },
    experience: { en: 'Experience', pt: 'Experiência' },
    projects: { en: 'Projects', pt: 'Projetos' },
    research: { en: 'Research', pt: 'Pesquisa' },
    skills: { en: 'Stack', pt: 'Stack' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  hero: {
    kicker: { en: "Hi, I'm", pt: 'Olá, eu sou' },
    roles: [
      { en: 'Senior Data Scientist', pt: 'Cientista de Dados Sênior' },
      { en: 'AI Engineer', pt: 'Engenheiro de IA' },
      { en: 'AI Researcher', pt: 'Pesquisador em IA' },
      { en: 'Professor', pt: 'Professor' },
    ],
    lead: {
      en: 'I build Machine Learning, Deep Learning and LLM systems that make it out of the notebook and into production. In my PhD, I research how to combine Transformers and graph neural networks to understand language.',
      pt: 'Construo sistemas de Machine Learning, Deep Learning e LLMs que saem do notebook e chegam em produção. No doutorado, pesquiso como combinar Transformers e redes neurais em grafos para entender linguagem.',
    },
    ctaPrimary: { en: 'See my work', pt: 'Ver trabalhos' },
    ctaSecondary: { en: 'Get in touch', pt: 'Fale comigo' },
    trusted: { en: 'Companies & clients I have worked with', pt: 'Empresas e clientes com quem trabalhei' },
  },
  sections: {
    about: { en: 'About me', pt: 'Sobre mim' },
    experience: { en: 'Career', pt: 'Trajetória' },
    education: { en: 'Education', pt: 'Formação' },
    research: { en: 'Publications', pt: 'Publicações' },
    projects: { en: 'Featured projects', pt: 'Projetos em destaque' },
    skills: { en: 'Stack & skills', pt: 'Stack & competências' },
    contact: { en: "Let's talk", pt: 'Vamos conversar?' },
  },
  current: { en: 'Current', pt: 'Atual' },
  code: { en: 'Code', pt: 'Código' },
  paper: { en: 'Paper', pt: 'Artigo' },
  site: { en: 'Website', pt: 'Site' },
  copy: { en: 'Copy e-mail', pt: 'Copiar e-mail' },
  copied: { en: 'Copied!', pt: 'Copiado!' },
  details: { en: 'View details', pt: 'Ver detalhes' },
  showAll: { en: 'Show full career', pt: 'Ver toda a trajetória' },
  showLess: { en: 'Show less', pt: 'Mostrar menos' },
  activeNow: { en: 'Active roles', pt: 'Atuação atual' },
  previous: { en: 'Previous roles', pt: 'Experiências anteriores' },
  responsibilities: { en: 'What I did', pt: 'O que fiz' },
  achievements: { en: 'Key results', pt: 'Resultados' },
  topics: { en: 'What I studied', pt: 'O que estudei' },
  outputs: { en: 'Outputs', pt: 'Produção' },
  degreePath: { en: 'From process engineering to AI research', pt: 'Da engenharia de processos à pesquisa em IA' },
  howItWorks: { en: 'How it works', pt: 'Como funciona' },
  stack: { en: 'Stack', pt: 'Stack' },
  via: { en: 'via', pt: 'via' },
  close: { en: 'Close', pt: 'Fechar' },
  contactLead: {
    en: 'Looking for someone to get an AI project off the ground, collaborate on research or join a data team? Send me a message.',
    pt: 'Procurando alguém para tirar um projeto de IA do papel, colaborar em pesquisa ou compor um time de dados? Me mande uma mensagem.',
  },
  footer: { en: 'Built with React by Antônio Ramos', pt: 'Feito com React por Antônio Ramos' },
}

export const about = {
  paragraphs: [
    {
      en: 'I started out in Industrial Engineering, leading Lean Six Sigma projects at a hospital network in Sergipe, Brazil. That is where I realised the best decisions came from data — and I dove headfirst into data science and AI.',
      pt: 'Comecei na Engenharia de Produção, liderando projetos Lean Six Sigma numa rede hospitalar de Sergipe. Foi ali que percebi que as melhores decisões vinham dos dados — e mergulhei de vez em ciência de dados e inteligência artificial.',
    },
    {
      en: 'Since then I have worked as a data scientist and AI/ML engineer for healthtechs, fintechs, a US news platform and global clients such as BMW USA and Bunge: from regression models and survival analysis to LLM agents, OCR + LLM pipelines and computer vision in production. I also co-founded Insidergic and TalentGrid.',
      pt: 'Desde então atuei como cientista de dados e engenheiro de IA/ML em healthtechs, fintechs, uma plataforma de notícias nos EUA e clientes globais como BMW USA e Bunge: de modelos de regressão e análise de sobrevivência a agentes com LLMs, pipelines OCR + LLM e visão computacional em produção. Também cofundei a Insidergic e a TalentGrid.',
    },
    {
      en: "Today I'm a PhD candidate in Computer Engineering at UPE, researching architectures that combine Transformers and graphs for NLP. I'm currently in Portugal on a mobility scholarship, and I teach Deep Learning Architectures and Data Visualization in PUC Minas' graduate programme.",
      pt: 'Hoje faço doutorado em Engenharia da Computação na UPE, estudando arquiteturas que unem Transformers e grafos para PLN, estou em Portugal com bolsa de mobilidade, e dou aulas de Arquiteturas de Deep Learning e Visualização de Dados na pós da PUC Minas.',
    },
  ] as T[],
  stats: [
    { value: 7, suffix: '+', label: { en: 'years of experience', pt: 'anos de carreira' } },
    { value: 12, suffix: '+', label: { en: 'companies & clients', pt: 'empresas e clientes' } },
    { value: 3, suffix: '', label: { en: 'peer-reviewed papers', pt: 'artigos publicados' } },
    { value: 2, suffix: '', label: { en: 'startups co-founded', pt: 'startups cofundadas' } },
  ],
}

/** Icons available for the pipeline figure in the experience modal. */
export type StepIcon =
  | 'file' | 'scan' | 'eye' | 'brain' | 'braces' | 'database' | 'filter' | 'layers' | 'target'
  | 'search' | 'image' | 'news' | 'clock' | 'message' | 'bot' | 'wrench' | 'check' | 'users'
  | 'chart' | 'book' | 'code' | 'rocket' | 'factory' | 'sprout' | 'route' | 'gauge'

export type Job = {
  id: string
  role: T
  company: string
  client?: string
  logo: string
  logoBg?: string
  clientLogo?: string
  clientLogoBg?: string
  period: T
  current?: boolean
  place: T
  summary: T
  highlight?: T
  tags: string[]
  details: {
    responsibilities: T[]
    achievements?: T[]
    stack: string[]
  }
  metrics?: { value: string; label: T }[]
  figure?: { title: T; steps: { label: T; icon: StepIcon }[] }
}

const L = (en: string, pt: string): T => ({ en, pt })

export const experience: Job[] = [
  {
    id: 'puc',
    role: L('Graduate Professor', 'Professor de Pós-Graduação'),
    company: 'PUC Minas',
    logo: '/logos/pucminas.png',
    period: L('Mar 2026 — present', 'mar 2026 — atual'),
    current: true,
    place: L('Remote', 'Remoto'),
    summary: L(
      'Teaching Deep Learning Architectures and Data Visualization (on-site and online) in the graduate programme.',
      'Disciplinas de Arquiteturas de Deep Learning e Visualização de Dados (presencial e EAD) na pós-graduação.',
    ),
    highlight: L(
      'CNNs, Transformers, generative models and dashboard design, with hands-on projects.',
      'CNNs, Transformers, modelos generativos e design de dashboards, com projetos práticos.',
    ),
    tags: ['PyTorch', 'TensorFlow', 'Deep Learning', 'Data Viz'],
    details: {
      responsibilities: [
        L('Deep neural networks and modern AI architectures: CNNs, Transformers and generative models.', 'Redes neurais profundas e arquiteturas modernas: CNNs, Transformers e modelos generativos.'),
        L('Data visualization fundamentals, visual perception, data storytelling and dashboard design.', 'Fundamentos de visualização, percepção visual, storytelling com dados e design de dashboards.'),
        L('Model evaluation, interpretation and performance metrics.', 'Avaliação, interpretação e métricas de desempenho de modelos.'),
        L('Hands-on applied AI projects in Python, TensorFlow and PyTorch.', 'Projetos práticos de IA aplicada com Python, TensorFlow e PyTorch.'),
      ],
      stack: ['Python', 'PyTorch', 'TensorFlow', 'Matplotlib', 'Power BI'],
    },
    figure: {
      title: L('Course structure', 'Estrutura das disciplinas'),
      steps: [
        { label: L('Theory & intuition', 'Teoria e intuição'), icon: 'book' },
        { label: L('Hands-on notebooks', 'Notebooks práticos'), icon: 'code' },
        { label: L('Model evaluation', 'Avaliação de modelos'), icon: 'gauge' },
        { label: L('Applied project', 'Projeto aplicado'), icon: 'rocket' },
      ],
    },
  },
  {
    id: 'bunge-inhouse',
    role: L('Senior Data Scientist', 'Cientista de Dados Sênior'),
    company: 'Bunge',
    logo: '/logos/bunge.svg',
    logoBg: '#ffffff',
    period: L('Aug 2026 — present', 'ago 2026 — atual'),
    current: true,
    place: L('Remote', 'Remoto'),
    summary: L(
      'After the consulting engagement through Zallpy, I joined Bunge as an in-house data scientist, working on machine learning for agribusiness and industrial operations.',
      'Depois do projeto de consultoria pela Zallpy, entrei na Bunge como cientista de dados interno, trabalhando com machine learning para o agronegócio e operações industriais.',
    ),
    highlight: L(
      'Hired in-house after the Zallpy project: from consultant to part of the team that owns the models.',
      'Contratado internamente após o projeto pela Zallpy: de consultor a parte do time dono dos modelos.',
    ),
    tags: ['ML', 'Agribusiness', 'Python'],
    details: {
      responsibilities: [
        L('Evolve and maintain the process-forecasting models (such as OWF) started during the consulting phase.', 'Evolução e manutenção dos modelos de previsão de processo (como o de OWF) iniciados na fase de consultoria.'),
        L('New machine learning and analytics use cases for industrial operations and the soybean value chain.', 'Novos casos de uso de machine learning e analytics para operações industriais e a cadeia da soja.'),
        L('Work directly with plant, commercial and data teams to turn models into decisions.', 'Trabalho direto com times industriais, comerciais e de dados para transformar modelos em decisões.'),
      ],
      stack: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'SQL'],
    },
    figure: {
      title: L('Model lifecycle', 'Ciclo de vida dos modelos'),
      steps: [
        { label: L('Business question', 'Pergunta de negócio'), icon: 'target' },
        { label: L('Plant & market data', 'Dados da planta e mercado'), icon: 'database' },
        { label: L('Model', 'Modelo'), icon: 'brain' },
        { label: L('Monitoring', 'Monitoramento'), icon: 'gauge' },
        { label: L('Decision', 'Decisão'), icon: 'check' },
      ],
    },
  },
  {
    id: 'bunge',
    role: L('Senior Data Scientist', 'Cientista de Dados Sênior'),
    company: 'Zallpy',
    client: 'Bunge',
    logo: '/logos/bunge.svg',
    logoBg: '#ffffff',
    clientLogo: '/logos/zallpy.svg',
    period: L('Dec 2025 — Jul 2026', 'dez 2025 — jul 2026'),
    place: L('Remote', 'Remoto'),
    summary: L(
      'Machine learning for agribusiness analytics and industrial process optimisation at Bunge, one of the world’s largest agribusiness companies.',
      'Machine learning para analytics do agronegócio e otimização de processos industriais na Bunge, uma das maiores empresas de agronegócio do mundo.',
    ),
    highlight: L(
      'Regression models that forecast Oil in White Flake (OWF) for process monitoring, plus soybean-producer segments by protein content.',
      'Modelos de regressão que preveem Oil in White Flake (OWF) para monitoramento do processo, além de segmentos de produtores de soja por teor de proteína.',
    ),
    tags: ['XGBoost', 'Regression', 'Clustering', 'Feature Eng.'],
    details: {
      responsibilities: [
        L('Designed and implemented regression models to predict Oil in White Flake (OWF), improving forecasting accuracy and operational monitoring.', 'Desenhei e implementei modelos de regressão para prever Oil in White Flake (OWF), melhorando a acurácia das previsões e o monitoramento operacional.'),
        L('Exploratory analysis, feature engineering and model optimisation on industrial process data.', 'Análise exploratória, engenharia de atributos e otimização de modelos sobre dados de processo industrial.'),
        L('Customer segmentation with clustering to identify soybean-producer profiles by protein concentration and production characteristics.', 'Segmentação com clusterização para identificar perfis de produtores de soja por concentração de proteína e características de produção.'),
      ],
      achievements: [
        L('Predictive OWF models enabling more accurate process monitoring and operational decisions.', 'Modelos preditivos de OWF que permitem monitoramento mais preciso e melhores decisões operacionais.'),
        L('Distinct producer segments that feed commercial and agronomic strategies.', 'Segmentos de produtores que alimentam estratégias comerciais e agronômicas.'),
      ],
      stack: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    },
    figure: {
      title: L('OWF forecasting pipeline', 'Pipeline de previsão de OWF'),
      steps: [
        { label: L('Process sensors', 'Sensores do processo'), icon: 'factory' },
        { label: L('Feature engineering', 'Engenharia de atributos'), icon: 'wrench' },
        { label: L('XGBoost regression', 'Regressão XGBoost'), icon: 'brain' },
        { label: L('OWF forecast', 'Previsão de OWF'), icon: 'chart' },
      ],
    },
  },
  {
    id: 'insidergic',
    role: L('Co-Founder & Head of Data Science', 'Co-Founder & Head of Data Science'),
    company: 'Insidergic',
    logo: '/logos/insidergic.png',
    period: L('Nov 2022 — present', 'nov 2022 — atual'),
    current: true,
    place: L('Aracaju, Brazil · Remote', 'Aracaju · Remoto'),
    summary: L(
      "Strategy and technical leadership of the startup's AI projects, from data collection to deployment, with a focus on computer vision.",
      'Estratégia e liderança técnica dos projetos de IA da startup, da coleta ao deploy, com foco em visão computacional.',
    ),
    highlight: L(
      'Visual search over 40k images: ~90% relevant results, 22,000× more efficient than by hand.',
      'Busca visual em 40 mil imagens: ~90% de resultados relevantes, 22.000× mais eficiente que à mão.',
    ),
    tags: ['Computer Vision', 'Deep Learning', 'AWS', 'Python'],
    details: {
      responsibilities: [
        L('Define strategy and positioning for data science and AI projects.', 'Definição de estratégia e posicionamento dos projetos de ciência de dados e IA.'),
        L('Technical lead on end-to-end ML and computer vision projects.', 'Liderança técnica de projetos ponta a ponta de ML e visão computacional.'),
        L('Own data collection, modelling and deployment pipelines (AWS ECS, Flask APIs).', 'Responsável pelos pipelines de coleta, modelagem e deploy (AWS ECS, APIs Flask).'),
        L('Footwear generation with Stable Diffusion and visual search for Beira Rio Calçados.', 'Geração de calçados com Stable Diffusion e busca visual para a Beira Rio Calçados.'),
      ],
      achievements: [
        L('Manual search over 40k images had ~0.003% confidence; the model returns ~90% similar results.', 'A busca manual em 40 mil imagens tinha ~0,003% de confiança; o modelo retorna ~90% de resultados similares.'),
      ],
      stack: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'AWS'],
    },
    metrics: [
      { value: '22,000×', label: L('more efficient', 'mais eficiente') },
      { value: '~90%', label: L('relevant results', 'resultados relevantes') },
      { value: '40k', label: L('images indexed', 'imagens indexadas') },
    ],
    figure: {
      title: L('Visual similarity search', 'Busca visual por similaridade'),
      steps: [
        { label: L('Image catalogue', 'Catálogo de imagens'), icon: 'image' },
        { label: L('Zero-shot tagging', 'Classificação zero-shot'), icon: 'eye' },
        { label: L('Embeddings index', 'Índice de embeddings'), icon: 'layers' },
        { label: L('Top-k similar', 'Top-k similares'), icon: 'search' },
      ],
    },
  },
  {
    id: 'bmw',
    role: L('Senior AI Engineer', 'Senior AI Engineer'),
    company: 'Zallpy',
    client: 'BMW USA',
    logo: '/logos/bmw.svg',
    logoBg: '#ffffff',
    clientLogo: '/logos/zallpy.svg',
    period: L('Aug 2025 — Dec 2025', 'ago 2025 — dez 2025'),
    place: L('Remote', 'Remoto'),
    summary: L(
      "Led AI systems for BMW USA's documentation platform, automating the extraction and interpretation of technical symbols in complex assembly manuals.",
      'Liderei sistemas de IA para a plataforma de documentação da BMW USA, automatizando a extração e interpretação de símbolos técnicos em manuais de montagem.',
    ),
    highlight: L(
      'Hybrid OCR + LLM system: 95% accuracy (+3 pp over the LLM-only approach) at one third of the processing cost.',
      'Sistema híbrido OCR + LLM: 95% de acurácia (+3 p.p. sobre a abordagem só com LLM) com um terço do custo de processamento.',
    ),
    tags: ['OCR', 'LLM', 'Computer Vision', 'FastAPI'],
    details: {
      responsibilities: [
        L('Designed a hybrid OCR + LLM pipeline to extract and classify 10+ distinct technical symbols.', 'Desenhei um pipeline híbrido OCR + LLM para extrair e classificar mais de 10 símbolos técnicos distintos.'),
        L('Led a cross-functional team combining computer vision, OCR and language models to raise accuracy and cut cost.', 'Liderei um time multidisciplinar combinando visão computacional, OCR e LLMs para aumentar acurácia e reduzir custo.'),
        L("Shipped scalable AI microservices into BMW's document ecosystem with product and engineering teams.", 'Coloquei em produção microsserviços de IA escaláveis no ecossistema de documentos da BMW junto a produto e engenharia.'),
      ],
      stack: ['Python', 'OpenAI', 'Tesseract', 'EasyOCR', 'LangChain', 'PyTorch', 'FastAPI'],
    },
    metrics: [
      { value: '95%', label: L('accuracy', 'acurácia') },
      { value: '3×', label: L('cheaper to run', 'mais barato') },
      { value: '10+', label: L('symbol types', 'tipos de símbolos') },
    ],
    figure: {
      title: L('Hybrid OCR + LLM pipeline', 'Pipeline híbrido OCR + LLM'),
      steps: [
        { label: L('Assembly manual', 'Manual de montagem'), icon: 'file' },
        { label: L('OCR + symbol detection', 'OCR + detecção de símbolos'), icon: 'scan' },
        { label: L('LLM reasoning', 'Raciocínio com LLM'), icon: 'brain' },
        { label: L('Structured output API', 'API com saída estruturada'), icon: 'braces' },
      ],
    },
  },
  {
    id: 'atacana',
    role: L('ML Engineer', 'ML Engineer'),
    company: 'Atacana Group',
    logo: '/logos/atacana.png',
    period: L('Jun 2024 — Jun 2025', 'jun 2024 — jun 2025'),
    place: L('Wyoming, USA · Remote', 'Wyoming, EUA · Remoto'),
    summary: L(
      'ML and LLM solutions for a pharma-industry news platform: semantic deduplication, SEC-filing insights and agent evaluation.',
      'Soluções de ML e LLM para uma plataforma de notícias do setor farmacêutico: deduplicação semântica, insights de documentos da SEC e avaliação de agentes.',
    ),
    highlight: L(
      'Duplicate-news detection with embeddings: −63% processing time (~0.5 s per article).',
      'Detecção de notícias duplicadas com embeddings: −63% no tempo de processamento (~0,5 s por notícia).',
    ),
    tags: ['LLM', 'LangGraph', 'OpenAI', 'Embeddings'],
    details: {
      responsibilities: [
        L('Designed and deployed LLM-based agents for news clustering and duplicate detection.', 'Desenhei e coloquei em produção agentes com LLM para clusterização de notícias e detecção de duplicatas.'),
        L('Built LangChain / LangGraph workflows that parse SEC filings into high-value insights for the platform.', 'Construí workflows com LangChain / LangGraph que transformam documentos da SEC em insights para a plataforma.'),
        L('Created the AI Evaluate Framework, a modular pipeline to test and compare LLM agents in production-like scenarios.', 'Criei o AI Evaluate Framework, um pipeline modular para testar e comparar agentes de LLM em cenários próximos de produção.'),
      ],
      achievements: [
        L('"Get Duplicated News": thousands of articles organised into clusters, −63% processing time.', '"Get Duplicated News": milhares de notícias organizadas em clusters, −63% no tempo de processamento.'),
      ],
      stack: ['Python', 'LangChain', 'LangGraph', 'OpenAI', 'TensorFlow Similarity'],
    },
    metrics: [
      { value: '−63%', label: L('processing time', 'tempo de processamento') },
      { value: '0.5 s', label: L('per article', 'por notícia') },
    ],
    figure: {
      title: L('Duplicate-news detection', 'Detecção de notícias duplicadas'),
      steps: [
        { label: L('News stream', 'Fluxo de notícias'), icon: 'news' },
        { label: L('OpenAI embeddings', 'Embeddings OpenAI'), icon: 'layers' },
        { label: L('Time window', 'Janela temporal'), icon: 'clock' },
        { label: L('Clusters, no duplicates', 'Clusters sem duplicatas'), icon: 'filter' },
      ],
    },
  },
  {
    id: 'neurotech',
    role: L('Senior Data Scientist', 'Cientista de Dados Sênior'),
    company: 'Neurotech',
    logo: '/logos/neurotech.png',
    period: L('Apr 2024 — Nov 2024', 'abr 2024 — nov 2024'),
    place: L('Recife, Brazil · Remote', 'Recife · Remoto'),
    summary: L(
      'LLM agents integrated with internal systems, turning natural-language requests into actions on decision policies.',
      'Agentes com LLMs integrados aos sistemas internos, transformando pedidos em linguagem natural em ações sobre políticas de decisão.',
    ),
    highlight: L(
      'Grace agent: decision policies created and edited in natural language — 10k+ interactions and 250+ policies managed.',
      'Agente Grace: políticas de decisão criadas e editadas em linguagem natural — 10 mil+ interações e 250+ políticas geridas.',
    ),
    tags: ['LangChain', 'LangGraph', 'CrewAI', 'Agents'],
    details: {
      responsibilities: [
        L('Built intelligent agents with LangChain, CrewAI and LLMs to analyse large volumes of data.', 'Criei agentes inteligentes com LangChain, CrewAI e LLMs para analisar grandes volumes de dados.'),
        L('Designed LangGraph workflows connecting agents to internal systems to automate processes from natural-language commands.', 'Desenhei workflows com LangGraph conectando agentes a sistemas internos para automatizar processos a partir de comandos em linguagem natural.'),
        L('Exposed internal tools to the agents so they could act safely on company systems.', 'Expus ferramentas internas aos agentes para que pudessem agir com segurança nos sistemas da empresa.'),
      ],
      stack: ['Python', 'LangChain', 'LangGraph', 'CrewAI', 'PyTorch'],
    },
    metrics: [
      { value: '10k+', label: L('user interactions', 'interações') },
      { value: '250+', label: L('policies managed', 'políticas geridas') },
    ],
    figure: {
      title: L('Grace agent', 'Agente Grace'),
      steps: [
        { label: L('Request in natural language', 'Pedido em linguagem natural'), icon: 'message' },
        { label: L('LangGraph agent', 'Agente LangGraph'), icon: 'bot' },
        { label: L('Internal tools', 'Ferramentas internas'), icon: 'wrench' },
        { label: L('Updated policy', 'Política atualizada'), icon: 'check' },
      ],
    },
  },
  {
    id: 'maitha',
    role: L('Data Scientist', 'Cientista de Dados'),
    company: 'Maitha Tech',
    logo: '/logos/maitha.png',
    period: L('Jul 2023 — Dec 2023', 'jul 2023 — dez 2023'),
    place: L('São Paulo, Brazil · Remote', 'São Paulo · Remoto'),
    summary: L(
      'Customer segmentation on Oracle CDP, a LATAM data migration to Oracle DX4C and data quality for Serasa.',
      'Segmentação de clientes no Oracle CDP, migração de dados LATAM para o Oracle DX4C e qualidade de dados para a Serasa.',
    ),
    tags: ['Clustering', 'Databricks', 'Oracle CDP', 'Data Quality'],
    details: {
      responsibilities: [
        L('Technical lead on data projects using Oracle Customer Data Platform to target marketing campaigns for Oracle iPlace.', 'Liderança técnica em projetos com o Oracle Customer Data Platform para direcionar campanhas de marketing da Oracle iPlace.'),
        L('Clustering techniques to sharpen customer and campaign segmentation.', 'Técnicas de clusterização para refinar a segmentação de clientes e campanhas.'),
        L('Large-scale LATAM migration to Oracle DX4C with multidisciplinary teams.', 'Migração de grande escala na América Latina para o Oracle DX4C com times multidisciplinares.'),
        L('Data engineering at Serasa: Deequ data-quality checks on Databricks pipelines.', 'Engenharia de dados na Serasa: checagens de qualidade com Deequ em pipelines Databricks.'),
      ],
      stack: ['Python', 'Databricks', 'Deequ', 'Oracle CDP', 'scikit-learn'],
    },
    figure: {
      title: L('Campaign segmentation', 'Segmentação de campanhas'),
      steps: [
        { label: L('Customer data (CDP)', 'Dados de clientes (CDP)'), icon: 'database' },
        { label: L('Clustering', 'Clusterização'), icon: 'layers' },
        { label: L('Segments', 'Segmentos'), icon: 'users' },
        { label: L('Targeted campaigns', 'Campanhas direcionadas'), icon: 'target' },
      ],
    },
  },
  {
    id: 'a3data',
    role: L('Data Scientist', 'Cientista de Dados'),
    company: 'A3Data',
    logo: '/logos/a3data.png',
    period: L('Jan 2022 — Jul 2023', 'jan 2022 — jul 2023'),
    place: L('Belo Horizonte, Brazil · Remote', 'Belo Horizonte · Remoto'),
    summary: L(
      'Business hypothesis testing, exploratory analysis and ML models for data-driven clients.',
      'Investigação de hipóteses de negócio, análises exploratórias e modelos de ML para clientes data-driven.',
    ),
    tags: ['scikit-learn', 'Survival Analysis', 'UMAP', 'Storytelling'],
    details: {
      responsibilities: [
        L('Support-quality score for agents built with PCA over handling time, waiting time and ticket volume.', 'Score de qualidade de atendimento construído com PCA sobre tempo de atendimento, espera e volume de tickets.'),
        L('User personas from product events with UMAP + clustering — four distinct usage profiles.', 'Personas de usuários a partir de eventos de produto com UMAP + clusterização — quatro perfis de uso distintos.'),
        L('Churn study with survival analysis (Lifelines), validated with log-rank and Cox tests.', 'Estudo de churn com análise de sobrevivência (Lifelines), validado com testes log-rank e Cox.'),
      ],
      stack: ['Python', 'scikit-learn', 'Pandas', 'Lifelines', 'UMAP'],
    },
    metrics: [{ value: '4', label: L('user personas found', 'personas identificadas') }],
    figure: {
      title: L('User personas', 'Personas de usuários'),
      steps: [
        { label: L('Product events', 'Eventos do produto'), icon: 'database' },
        { label: L('UMAP projection', 'Projeção UMAP'), icon: 'layers' },
        { label: L('Clustering', 'Clusterização'), icon: 'filter' },
        { label: L('Personas', 'Personas'), icon: 'users' },
      ],
    },
  },
  {
    id: 'mudita',
    role: L('Data & eXperience Scientist', 'Data & eXperience Scientist'),
    company: 'Mudita.CARE',
    logo: '/logos/mudita.png',
    period: L('Jul 2021 — Dec 2022', 'jul 2021 — dez 2022'),
    place: L('São Paulo, Brazil · Remote', 'São Paulo · Remoto'),
    summary: L(
      'Product roadmap and ML at a patient-experience healthtech.',
      'Roadmap de produto e ML numa healthtech de experiência do paciente.',
    ),
    tags: ['NLP', 'PyCaret', 'Flask', 'GCP'],
    details: {
      responsibilities: [
        L('Managed R&D, implementation and operations backlogs and the product roadmap.', 'Gestão dos backlogs de P&D, implantação e operação, e do roadmap do produto.'),
        L('NLP patient-satisfaction classifier (promoter vs. detractor) served to a chatbot in real time.', 'Classificador de satisfação de pacientes com NLP (promotor vs. detrator) servido a um chatbot em tempo real.'),
        L('Surgical-cancellation risk model with gradient boosting (PyCaret).', 'Modelo de risco de cancelamento cirúrgico com gradient boosting (PyCaret).'),
      ],
      stack: ['Python', 'scikit-learn', 'NLTK', 'PyCaret', 'Flask', 'GCP'],
    },
    metrics: [
      { value: '72%', label: L('NLP accuracy', 'acurácia NLP') },
      { value: '0.71', label: L('F1 — cancellation risk', 'F1 — risco de cancelamento') },
    ],
    figure: {
      title: L('Patient-satisfaction routing', 'Roteamento por satisfação'),
      steps: [
        { label: L('Patient message', 'Mensagem do paciente'), icon: 'message' },
        { label: L('TF-IDF + classifier', 'TF-IDF + classificador'), icon: 'brain' },
        { label: L('Promoter / detractor', 'Promotor / detrator'), icon: 'gauge' },
        { label: L('Routed to the right team', 'Roteado à área certa'), icon: 'route' },
      ],
    },
  },
  {
    id: 'brain',
    role: L('Data Analyst', 'Analista de Dados'),
    company: 'Grupo Brain',
    logo: '/logos/brain.png',
    period: L('Aug 2021 — Nov 2021', 'ago 2021 — nov 2021'),
    place: L('Aracaju, Brazil · Remote', 'Aracaju · Remoto'),
    summary: L(
      'Process automation and decision dashboards for consulting clients.',
      'Automação de processos e dashboards de decisão para clientes de consultoria.',
    ),
    tags: ['Power BI', 'Selenium', 'Automation'],
    details: {
      responsibilities: [
        L('Mapped processes to find automation opportunities with Selenium and PyAutoGUI.', 'Mapeamento de processos para oportunidades de automação com Selenium e PyAutoGUI.'),
        L('Built and iterated Power BI and Data Studio dashboards based on client usability tests.', 'Construção e evolução de dashboards em Power BI e Data Studio com base em testes de usabilidade.'),
      ],
      stack: ['Python', 'Selenium', 'Power BI', 'Data Studio'],
    },
  },
  {
    id: 'primavera',
    role: L('Business Analyst (Continuous Improvement)', 'Analista Administrativo (Melhoria Contínua)'),
    company: 'Rede Primavera',
    logo: '/logos/primavera.png',
    logoBg: '#ffffff',
    period: L('May 2019 — Jun 2021', 'mai 2019 — jun 2021'),
    place: L('Aracaju, Brazil', 'Aracaju'),
    summary: L(
      "Lean Six Sigma projects for a hospital network's commercial board.",
      'Projetos Lean Six Sigma na diretoria comercial de uma rede hospitalar.',
    ),
    tags: ['Lean Six Sigma', 'Process Analysis'],
    details: {
      responsibilities: [
        L('Ran Lean Six Sigma projects to improve results, managing project teams.', 'Conduzi projetos Lean Six Sigma para melhoria de resultados, gerindo times de projeto.'),
        L('Analytical process reviews and managerial support to the commercial board.', 'Análises de processos e apoio gerencial à diretoria comercial.'),
        L('Started as customer-experience intern owning service KPIs.', 'Comecei como estagiário de experiência do cliente, responsável pelos indicadores do SAC.'),
      ],
      stack: ['Lean Six Sigma', 'Excel', 'Power BI'],
    },
    figure: {
      title: L('DMAIC cycle', 'Ciclo DMAIC'),
      steps: [
        { label: L('Define', 'Definir'), icon: 'target' },
        { label: L('Measure', 'Medir'), icon: 'gauge' },
        { label: L('Analyse', 'Analisar'), icon: 'search' },
        { label: L('Improve & control', 'Melhorar e controlar'), icon: 'check' },
      ],
    },
  },
]

export type Edu = {
  id: string
  level: string
  degree: T
  school: string
  logo: string
  logoBg?: string
  period: string
  current?: boolean
  place: T
  note: T
  summary: T
  details: { topics: T[]; outputs?: T[]; stack: string[] }
  metrics?: { value: string; label: T }[]
  figure?: { title: T; steps: { label: T; icon: StepIcon }[] }
}

/** Chronological order (left to right on the page). */
export const education: Edu[] = [
  {
    id: 'bsc',
    level: 'BSc',
    degree: L('BSc in Industrial Engineering', 'Bacharelado em Engenharia de Produção'),
    school: 'Universidade Tiradentes (Unit)',
    logo: '/logos/unit.svg',
    logoBg: '#1d4ed8',
    period: '2017 — 2021',
    place: L('Aracaju, Brazil', 'Aracaju, SE'),
    note: L(
      'Thesis: Lean Six Sigma to reduce average inpatient length of stay',
      'TCC: Lean Six Sigma para reduzir o tempo médio de permanência de pacientes em internação',
    ),
    summary: L(
      'Where it all started: statistics, operations and quality management, applied to a real hospital problem in my thesis.',
      'Onde tudo começou: estatística, operações e gestão da qualidade, aplicadas a um problema real de hospital no TCC.',
    ),
    details: {
      topics: [
        L('Statistics, operations research and production planning.', 'Estatística, pesquisa operacional e planejamento da produção.'),
        L('Quality management and process improvement (Lean, Six Sigma).', 'Gestão da qualidade e melhoria de processos (Lean, Six Sigma).'),
        L('Thesis: applied Lean Six Sigma to reduce the average length of stay of inpatients in a hospital.', 'TCC: aplicação de Lean Six Sigma para reduzir o tempo médio de permanência de pacientes internados num hospital.'),
      ],
      outputs: [
        L('Thesis on hospital length of stay, connected to my work at Rede Primavera.', 'TCC sobre permanência hospitalar, ligado ao meu trabalho na Rede Primavera.'),
        L('The first step from process improvement into data science.', 'O primeiro passo da melhoria de processos para a ciência de dados.'),
      ],
      stack: ['Lean Six Sigma', 'Statistics', 'Excel'],
    },
    figure: {
      title: L('Thesis approach', 'Abordagem do TCC'),
      steps: [
        { label: L('Inpatient data', 'Dados de internação'), icon: 'database' },
        { label: L('Root-cause analysis', 'Análise de causa raiz'), icon: 'search' },
        { label: L('Process changes', 'Mudanças no processo'), icon: 'wrench' },
        { label: L('Shorter stays', 'Internações mais curtas'), icon: 'clock' },
      ],
    },
  },
  {
    id: 'msc',
    level: 'MSc',
    degree: L('MSc in Computer Science', 'Mestrado em Ciência da Computação'),
    school: 'Universidade Federal de Sergipe (UFS)',
    logo: '/logos/ufs.svg',
    logoBg: '#1e3a8a',
    period: '2022 — 2024',
    place: L('São Cristóvão, Brazil', 'São Cristóvão, SE'),
    note: L(
      'Building-damage classification and segmentation after natural disasters (pre/post-disaster imagery + tabular data)',
      'Classificação e segmentação de danos em edifícios após desastres naturais (imagens pré/pós-desastre + dados tabulares)',
    ),
    summary: L(
      'Computer vision for disaster response: finding and grading damaged buildings in satellite images taken before and after an event.',
      'Visão computacional para resposta a desastres: localizar e classificar edifícios danificados em imagens de satélite de antes e depois do evento.',
    ),
    details: {
      topics: [
        L('Building-damage segmentation on the xBD satellite dataset.', 'Segmentação de danos em edifícios no dataset de satélite xBD.'),
        L('Mathematical-morphology layers as a learnable filtering step inside U-Net models.', 'Camadas de morfologia matemática como etapa de filtragem dentro de modelos U-Net.'),
        L('Combining pre/post-disaster imagery with tabular data for damage classification.', 'Combinação de imagens pré/pós-desastre com dados tabulares para classificar danos.'),
      ],
      outputs: [
        L('Paper at ICEIS 2024 (SciTePress).', 'Artigo no ICEIS 2024 (SciTePress).'),
        L('Morphology raised F1 from 0.761 to 0.799.', 'A morfologia elevou o F1 de 0,761 para 0,799.'),
      ],
      stack: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV'],
    },
    metrics: [
      { value: '0.799', label: L('F1 with morphology', 'F1 com morfologia') },
      { value: '+3.8 pp', label: L('over the baseline', 'sobre o baseline') },
      { value: 'xBD', label: L('satellite dataset', 'dataset de satélite') },
    ],
    figure: {
      title: L('Damage segmentation', 'Segmentação de danos'),
      steps: [
        { label: L('Pre/post images', 'Imagens pré/pós'), icon: 'image' },
        { label: L('Morphological filter', 'Filtro morfológico'), icon: 'filter' },
        { label: L('U-Net (BDANet)', 'U-Net (BDANet)'), icon: 'layers' },
        { label: L('Damage map', 'Mapa de danos'), icon: 'target' },
      ],
    },
  },
  {
    id: 'phd',
    level: 'PhD',
    degree: L('PhD in Computer Engineering', 'Doutorado em Engenharia da Computação'),
    school: 'Universidade de Pernambuco (UPE)',
    logo: '/logos/upe.png',
    logoBg: '#ffffff',
    period: '2025 — 2028',
    current: true,
    place: L('Recife, Brazil · mobility in Portugal', 'Recife · mobilidade em Portugal'),
    note: L(
      'Computational Intelligence · Transformers + graphs for NLP · advisor: Prof. Byron Bezerra',
      'Inteligência Computacional · Transformers + grafos para PLN · orientação: Prof. Dr. Byron Bezerra',
    ),
    summary: L(
      'Research on hybrid architectures that combine Transformers with graph neural networks and lexical knowledge to understand language, including Portuguese.',
      'Pesquisa em arquiteturas híbridas que combinam Transformers com redes neurais em grafos e conhecimento lexical para entender linguagem, inclusive em português.',
    ),
    details: {
      topics: [
        L('Graph neural networks (GAT, GCN) on top of Transformer encoders.', 'Redes neurais em grafos (GAT, GCN) sobre encoders Transformer.'),
        L('Lexical and syntactic knowledge as graphs: glosses, senses and dependency trees.', 'Conhecimento lexical e sintático como grafos: glosas, sentidos e árvores de dependência.'),
        L('Tasks: word-in-context disambiguation, named-entity and skill recognition, multilingual NLP.', 'Tarefas: desambiguação de palavras em contexto, reconhecimento de entidades e habilidades, PLN multilíngue.'),
        L('Mobility period in Portugal during the doctorate.', 'Período de mobilidade em Portugal durante o doutorado.'),
      ],
      outputs: [
        L('GloSeGAT, SIBGRAPI 2026 (IEEE Xplore).', 'GloSeGAT, SIBGRAPI 2026 (IEEE Xplore).'),
        L('CROSSAGE, STIL @ BRACIS 2025 (SBC).', 'CROSSAGE, STIL @ BRACIS 2025 (SBC).'),
      ],
      stack: ['Python', 'PyTorch', 'Hugging Face', 'Graph Neural Networks'],
    },
    metrics: [
      { value: '2', label: L('papers so far', 'artigos até agora') },
      { value: '79.0%', label: L('accuracy on MCL-WiC', 'acurácia no MCL-WiC') },
      { value: '4/4', label: L('cross-lingual pairs won', 'pares cross-lingual vencidos') },
    ],
    figure: {
      title: L('Research architecture', 'Arquitetura da pesquisa'),
      steps: [
        { label: L('Sentence pair', 'Par de frases'), icon: 'message' },
        { label: L('Transformer encoder', 'Encoder Transformer'), icon: 'brain' },
        { label: L('Knowledge graph', 'Grafo de conhecimento'), icon: 'route' },
        { label: L('Graph attention', 'Atenção em grafo'), icon: 'layers' },
        { label: L('Prediction', 'Predição'), icon: 'target' },
      ],
    },
  },
]

export type Paper = {
  title: string
  venue: string
  year: string
  summary: T
  metric?: T
  url: string
  code?: string
  tags: string[]
}

export const papers: Paper[] = [
  {
    title: 'A Gloss-Sense Graph Attention Architecture for Semantic Pattern Recognition in Multilingual Word-in-Context Disambiguation',
    venue: 'SIBGRAPI 2026 · IEEE Xplore',
    year: '2026',
    summary: L(
      'GloSeGAT combines mBERT, lexical knowledge (glosses and senses) and Graph Attention Networks to decide whether a word keeps its meaning across two contexts — even across languages.',
      'GloSeGAT combina mBERT, conhecimento lexical (glosas e sentidos) e Graph Attention Networks para decidir se uma palavra tem o mesmo significado em dois contextos — inclusive entre idiomas.',
    ),
    metric: L('79.0% accuracy on MCL-WiC; best in 4/4 cross-lingual pairs', '79,0% de acurácia no MCL-WiC; melhor resultado em 4/4 pares cross-lingual'),
    url: 'https://ieeexplore.ieee.org/document/11799088',
    code: 'https://github.com/tonylincon1/GloSeGAT',
    tags: ['GAT', 'mBERT', 'WiC', 'Multilingual'],
  },
  {
    title: 'CROSSAGE: A Cross-Attentional Graph and Transformer Architecture for Skill and Knowledge Recognition in Job Descriptions',
    venue: 'STIL @ BRACIS 2025 · SBC',
    year: '2025',
    summary: L(
      'A hybrid architecture that links Transformers and syntactic GNNs through cross-attention to recognise skills and knowledge in job descriptions (SKILLSPAN).',
      'Arquitetura híbrida que conecta Transformers e GNNs sintáticas via atenção cruzada para reconhecer habilidades e conhecimentos em descrições de vagas (SKILLSPAN).',
    ),
    metric: L('Higher F1 and recall than baselines on long, complex spans', 'Maior F1 e recall em entidades longas e complexas que os baselines'),
    url: 'https://sol.sbc.org.br/index.php/stil/article/view/37838',
    code: 'https://github.com/tonylincon1/crossage',
    tags: ['NER', 'GNN', 'Cross-attention'],
  },
  {
    title: 'Building Damage Segmentation After Natural Disasters in Satellite Imagery with Mathematical Morphology and Convolutional Neural Networks',
    venue: 'ICEIS 2024 · SciTePress',
    year: '2024',
    summary: L(
      'Building-damage segmentation on the xBD satellite dataset, using mathematical-morphology layers as a filtering step inside U-Net models.',
      'Segmentação de danos em edifícios no dataset de satélite xBD, usando camadas de morfologia matemática como filtro dentro de modelos U-Net.',
    ),
    metric: L('F1 0.761 → 0.799 with morphology (U-Net + BDANet backbone)', 'F1 0,761 → 0,799 com morfologia (U-Net + backbone BDANet)'),
    url: 'https://doi.org/10.5220/0012706300003690',
    code: 'https://github.com/tonylincon1/2024_building_segmentation',
    tags: ['Segmentation', 'U-Net', 'Remote Sensing'],
  },
]

export type Project = {
  title: T
  context: string
  summary: T
  metric?: T
  tags: string[]
  icon: 'bot' | 'news' | 'search' | 'sparkles' | 'briefcase' | 'message' | 'chart' | 'users' | 'scan'
  link?: { href: string; kind: 'code' | 'site' }
}

export const projects: Project[] = [
  {
    title: L('Symbol extraction from assembly manuals', 'Extração de símbolos em manuais de montagem'),
    context: 'Zallpy · BMW USA',
    summary: L(
      'Hybrid OCR + LLM pipeline that reads complex technical manuals and classifies 10+ symbol types, served as microservices.',
      'Pipeline híbrido OCR + LLM que lê manuais técnicos complexos e classifica 10+ tipos de símbolos, servido como microsserviços.',
    ),
    metric: L('95% accuracy · 3× cheaper', '95% de acurácia · 3× mais barato'),
    tags: ['OCR', 'LLM', 'FastAPI'],
    icon: 'scan',
  },
  {
    title: L('Grace — decision-policy agent', 'Grace — agente de políticas de decisão'),
    context: 'Neurotech',
    summary: L(
      'LLM agent that creates and edits decision policies from natural language, wired into internal tools.',
      'Agente com LLMs que cria e altera políticas de decisão a partir de linguagem natural, conectado às ferramentas internas.',
    ),
    metric: L('10k+ interactions · 250+ policies', '10k+ interações · 250+ políticas'),
    tags: ['LangGraph', 'CrewAI', 'LLM'],
    icon: 'bot',
  },
  {
    title: L('Semantic news deduplication', 'Deduplicação semântica de notícias'),
    context: 'Atacana Group',
    summary: L(
      'Embeddings + time window + clustering to group repeated stories and clean up the platform feed.',
      'Embeddings + janela temporal + clusterização para agrupar notícias repetidas e limpar o feed da plataforma.',
    ),
    metric: L('−63% time · 0.5 s/article', '−63% tempo · 0,5 s/notícia'),
    tags: ['OpenAI', 'Embeddings', 'Clustering'],
    icon: 'news',
  },
  {
    title: L('Visual footwear similarity search', 'Busca visual de calçados por similaridade'),
    context: 'Insidergic · Beira Rio',
    summary: L(
      'Standardised 30k+ images, zero-shot attribute classification and similarity search served via a Flask API on AWS ECS.',
      'Padronização de 30k+ imagens, classificação zero-shot de atributos e busca por similaridade servida via API Flask no AWS ECS.',
    ),
    metric: L('~90% similar results', '~90% de resultados similares'),
    tags: ['TF Similarity', 'Zero-shot', 'AWS ECS'],
    icon: 'search',
  },
  {
    title: L('Footwear generation with Stable Diffusion', 'Geração de calçados com Stable Diffusion'),
    context: 'Insidergic · Beira Rio',
    summary: L(
      'Generative model that blends two reference shoes into new designs to speed up the creative process.',
      'Modelo generativo que mistura dois calçados de referência para propor novos designs e acelerar o processo criativo.',
    ),
    tags: ['Diffusion', 'Flask', 'AWS'],
    icon: 'sparkles',
  },
  {
    title: L('TalentGrid', 'TalentGrid'),
    context: 'Co-founder',
    summary: L(
      'AI platform that matches tech professionals with jobs: contextual matching, salary estimates and profile gap analysis.',
      'Plataforma que usa IA para casar profissionais de tecnologia com vagas: match contextual, estimativa salarial e análise de gaps do perfil.',
    ),
    tags: ['LLM', 'Matching', 'Product'],
    icon: 'briefcase',
    link: { href: 'https://talentgrid.com.br/', kind: 'site' },
  },
  {
    title: L('Patient satisfaction with NLP', 'Satisfação de pacientes com NLP'),
    context: 'Mudita.CARE',
    summary: L(
      'Promoter/detractor classifier plugged into a chatbot, routing messages to the right teams in real time.',
      'Classificador de promotores/detratores integrado a um chatbot, roteando mensagens em tempo real para as áreas responsáveis.',
    ),
    tags: ['NLP', 'scikit-learn', 'GCP'],
    icon: 'message',
  },
  {
    title: L('Churn with survival analysis', 'Churn com análise de sobrevivência'),
    context: 'A3Data',
    summary: L(
      'Survival curves by engagement band, validated with log-rank and Cox tests, to guide retention efforts.',
      'Curvas de sobrevivência por faixa de engajamento, validadas com log-rank e Cox, para orientar ações de retenção.',
    ),
    tags: ['Lifelines', 'Statistics', 'Storytelling'],
    icon: 'chart',
  },
]

/** Brand icons come from simple-icons; names without one get a generic glyph. */
export const skills: { group: T; blurb: T; icon: 'brain' | 'bot' | 'code' | 'cloud' | 'chart' | 'flask'; items: string[]; wide?: boolean }[] = [
  {
    group: L('Machine & Deep Learning', 'Machine & Deep Learning'),
    blurb: L('From gradient boosting to Transformers and graph neural networks.', 'De gradient boosting a Transformers e redes neurais em grafos.'),
    icon: 'brain',
    items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'XGBoost', 'Hugging Face', 'OpenCV', 'Graph Neural Networks', 'Computer Vision', 'NLP'],
    wide: true,
  },
  {
    group: L('LLMs & Agents', 'LLMs & Agentes'),
    blurb: L('Agents, workflows, evaluation, and AI coding agents in my daily work.', 'Agentes, workflows, avaliação e agentes de código no dia a dia.'),
    icon: 'bot',
    items: ['Claude Code', 'Codex', 'LangChain', 'LangGraph', 'CrewAI', 'OpenAI', 'Embeddings', 'OCR + LLM', 'LLM Evaluation'],
  },
  {
    group: L('Languages', 'Linguagens'),
    blurb: L('Python first, everything else when needed.', 'Python primeiro, o resto quando precisa.'),
    icon: 'code',
    items: ['Python', 'SQL', 'R', 'JavaScript'],
  },
  {
    group: L('Cloud & MLOps', 'Cloud & MLOps'),
    blurb: L('APIs, pipelines and CI/CD to ship models.', 'APIs, pipelines e CI/CD para colocar modelos em produção.'),
    icon: 'cloud',
    items: ['AWS', 'Google Cloud', 'Azure', 'Databricks', 'FastAPI', 'Flask', 'Jenkins', 'GitHub Actions'],
  },
  {
    group: L('Data & Visualization', 'Dados & Visualização'),
    blurb: L('Turning analyses into decisions.', 'Transformando análises em decisões.'),
    icon: 'chart',
    items: ['Pandas', 'NumPy', 'Power BI', 'Streamlit', 'Plotly', 'Jupyter', 'Data Storytelling'],
  },
  {
    group: L('Methods & Research', 'Métodos & Pesquisa'),
    blurb: L('The statistics and science behind the models.', 'A estatística e a ciência por trás dos modelos.'),
    icon: 'flask',
    items: ['Survival Analysis', 'Clustering', 'PCA / UMAP', 'Reinforcement Learning', 'Lean Six Sigma'],
  },
]

/** Logo strip under the hero. */
export const logoStrip = [
  { name: 'BMW USA', src: '/logos/bmw.svg', bg: '#ffffff' },
  { name: 'Bunge', src: '/logos/bunge.svg', bg: '#ffffff' },
  { name: 'Zallpy', src: '/logos/zallpy.svg' },
  { name: 'PUC Minas', src: '/logos/pucminas.png' },
  { name: 'Atacana Group', src: '/logos/atacana.png' },
  { name: 'Neurotech', src: '/logos/neurotech.png' },
  { name: 'Insidergic', src: '/logos/insidergic.png' },
  { name: 'A3Data', src: '/logos/a3data.png' },
  { name: 'Maitha Tech', src: '/logos/maitha.png' },
  { name: 'Mudita.CARE', src: '/logos/mudita.png' },
  { name: 'Rede Primavera', src: '/logos/primavera.png', bg: '#ffffff' },
  { name: 'Grupo Brain', src: '/logos/brain.png' },
]
