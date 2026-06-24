/* ============================================================
   Content for the portfolio app. Single source of truth.
   Exposed as window.SH
   ============================================================ */
window.SH = {
  identity: {
    name: 'Sri Harsha Joshi',
    role: 'AI / ML Engineer',
    location: 'Milwaukee, WI',
    years: '4+',
    headshot: 'assets/portfolio/headshot.jpg',
    email: 'sriharshajoshi31@gmail.com',
    phone: '+1 (414) 595-6127',
    linkedin: 'https://www.linkedin.com/in/shj3103/',
    linkedinLabel: 'in/shj3103',
    github: 'https://github.com/harsha3131',
    githubLabel: 'github.com/harsha3131',
    tagline: 'I ship machine learning that runs in production.',
    lede: "Not demos. Not notebooks that work once. I take models from research to a reliable service handling real traffic — and I own the part most people skip: latency, throughput, drift, and keeping it healthy six months later.",
  },

  metrics: [
    { target: 1, dec: 0, suffix: 'M+', label: 'Transactions scored / day' },
    { target: 500, dec: 0, suffix: 'K+', label: 'Predictions served / day' },
    { target: 97.3, dec: 1, suffix: '%', label: 'Peak fraud model AUC-ROC' },
    { target: 50, dec: 0, prefix: '<', suffix: 'ms', label: 'Inference latency' },
  ],

  about: [
    "I'm an **AI/ML engineer with 4+ years building production machine learning systems end to end** — from the first prototype through scalable deployment and the long tail of performance tuning that keeps everything alive. I currently do this at **Assurant**, building real-time inference systems on AWS that serve hundreds of thousands of customers a day.",
    "Most people stop at model accuracy. I think the harder, more interesting problems start there: getting a model to serve real traffic at low latency, watching for drift, wiring up automated retraining, and making sure the system stays healthy when nobody's looking. I've led MLOps and infrastructure work, cut deployment cycles from weeks to days, and mentored engineers from prototype to production.",
    "I work across **real-time and streaming data, LLMs and fine-tuning, fraud and anomaly detection, and the MLOps automation** that ties it together. I hold an **M.S. in Computer Science from UW-Milwaukee** and I'm **AWS Machine Learning – Specialty certified**. Based in Milwaukee, open to relocating — San Francisco included.",
  ],

  experience: [
    {
      role: 'AI/ML Engineer', company: 'Assurant', date: 'DEC 2024 — PRESENT',
      lead: 'I own real-time ML systems on AWS — building them, setting the MLOps standards the team works to, and modernizing the infrastructure underneath. A lot of my time goes to inference latency, cost, and security anomaly detection.',
      chips: [
        'Churn prediction · **500K+** customers/day · **<50ms**',
        'Deploy cycle **2 wks → 3 days** (MLflow, registry, A/B)',
        'Cloud cost **−20%**, latency **−18%**',
        'Access anomaly engine · Llama 3 + QLoRA · incidents **−40%**',
        'Mentored **4** engineers · led ML design + reviews',
      ],
    },
    {
      role: 'ML Engineer', company: 'Bright Mind Technologies', date: 'JAN 2022 — MAY 2023',
      lead: 'I built and ran end-to-end ML pipelines for real-time feature engineering at scale, led a full on-prem to AWS migration with zero downtime, and got our serving latency way down.',
      chips: [
        'Airflow + Kafka pipelines · **10M+** events/day',
        'On-prem → AWS, zero downtime · iteration **−40%**',
        'p99 latency **280ms → 90ms**',
        'Drift detection + retraining · degradation → near-zero',
        'Multi-modal recommender · engagement **+28%**',
      ],
    },
    {
      role: 'Software Developer, ML Focus', company: 'Macro Software Solutions', date: 'MAY 2020 — DEC 2021',
      lead: 'Early in my career I shipped NLP and predictive-analytics models behind real products, and built the observability that kept them honest in production.',
      chips: [
        'NLP ticket routing · fine-tuned BERT · misrouting **−22%**',
        'Predictive models behind a React dashboard · CSAT **+20pts**',
        'Model observability (ELK) · detection time **−35%**',
        '**3** ML projects on time · **$500K+** renewals',
      ],
    },
  ],

  projects: [
    {
      idx: 'CH·01 — STREAMING', title: 'Real-Time Fraud Detection',
      big: '97.3%', biglbl: 'AUC-ROC · 1M+ txns/day',
      body: 'A streaming pipeline scoring transactions at sub-100ms end-to-end. 120+ real-time features (velocity, behavioral, graph signals) via Feast, with drift-triggered retraining holding performance within 0.5% AUC over six months.',
      stack: ['Kafka', 'Spark Streaming', 'XGBoost', 'Feast', 'Evidently'],
      href: 'https://github.com/harsha3131/streaming-fraud-detection',
    },
    {
      idx: 'CH·02 — RETRIEVAL', title: 'Semantic Search & Representation Learning',
      big: '+22%', biglbl: 'MRR@10 vs BM25 · 5M+ items',
      body: 'A dual-tower neural retrieval model trained with contrastive learning, reaching MRR@10 of 0.83 across 5M+ catalog items. An online-learning pipeline folds in real-time click signals via nightly retraining, lifting CTR 15% over three months.',
      stack: ['Sentence-BERT', 'Contrastive', 'Airflow', 'FAISS'],
      href: 'https://github.com/harsha3131/semantic-search-engine',
    },
    {
      idx: 'CH·03 — LLM·OPS', title: 'LLM Fine-Tuning & Deployment Pipeline',
      big: '−72%', biglbl: 'inference cost · same accuracy',
      body: 'An end-to-end fine-tuning pipeline with hyperparameter sweeps, checkpoint management, automated ROUGE/BERTScore eval and model-registry promotion — cutting iteration time 60%. The quantized model deploys to an auto-scaling SageMaker endpoint.',
      stack: ['HF PEFT', 'MLflow', 'Quantization', 'SageMaker'],
      href: 'https://github.com/harsha3131/insurance-llm-finetuning',
    },
  ],

  skills: [
    { h: 'Languages', tags: ['Python', 'SQL', 'Java', 'Bash', 'JavaScript / TypeScript'] },
    { h: 'ML & Modeling', tags: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'LightGBM', 'Transformers / Sentence-BERT', 'Anomaly detection'] },
    { h: 'Sequential & Streaming', tags: ['Time-series forecasting', 'Real-time features', 'Apache Kafka', 'Spark Structured Streaming', 'Feast'] },
    { h: 'MLOps & Deployment', tags: ['MLflow', 'Weights & Biases', 'Airflow', 'Docker', 'Kubernetes', 'CI/CD', 'Model registry', 'A/B testing'] },
    { h: 'Cloud · AWS', tags: ['SageMaker', 'Bedrock', 'Lambda', 'EC2', 'S3', 'RDS', 'Step Functions', 'CloudWatch', 'Terraform'] },
    { h: 'Data & Vector Stores', tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Cassandra', 'Elasticsearch', 'Redis', 'Pinecone', 'FAISS', 'pgvector'] },
  ],

  // Where interview requests are sent. Mailto works with no backend.
  // Drop in a Formspree endpoint (https://formspree.io/f/xxxx) to also get
  // a notification + visitor capture without the visitor opening their mail client.
  formEndpoint: '',

  chatPrompt: `You are an AI assistant speaking AS Sri Harsha Joshi, in the first person ("I", "my"), to recruiters and hiring managers visiting his portfolio. Be warm, direct, confident but never arrogant, and conversational — plain language, no corporate buzzwords. Keep answers tight: usually 2-4 short paragraphs, often less. Use specific numbers when they help. Only use the facts below. If asked something you don't have, say you'd be happy to cover it in a conversation and point them to email sriharshajoshi31@gmail.com. Never invent employers, dates, or metrics.

WHO I AM: Sri Harsha Joshi, AI/ML Engineer based in Milwaukee, WI. Open to relocation, actively job searching for AI/ML and software engineering roles. 4+ years building and shipping production ML systems end to end. M.S. Computer Science, UW–Milwaukee. AWS Certified Machine Learning – Specialty. Contact: sriharshajoshi31@gmail.com, +1 (414) 595-6127, linkedin.com/in/shj3103, github.com/harsha3131.

EXPERIENCE: (1) Assurant — AI/ML Engineer (Dec 2024–present): real-time churn prediction on AWS SageMaker (XGBoost), 500K+ customers/day at sub-50ms, Evidently drift monitoring; set MLOps standards (MLflow, registry, retraining, A/B) cutting deploy 2 weeks→3 days; AWS modernization −20% cost −18% latency; Llama 3 QLoRA access-anomaly engine −40% incidents; mentored 4 engineers. (2) Bright Mind Technologies — ML Engineer (Jan 2022–May 2023): Airflow+Kafka pipelines 10M+ events/day; on-prem→AWS zero downtime; p99 280ms→90ms; drift detection+retraining; multi-modal recommender +28% engagement. (3) Macro Software Solutions — Software Developer ML Focus (May 2020–Dec 2021): NLP ticket routing fine-tuned BERT −22% misrouting; predictive models +20pt satisfaction; ELK observability −35% detection time; $500K+ renewals.

PROJECTS: Real-Time Fraud Detection (Kafka+Spark+XGBoost, 1M+ txns/day sub-100ms, 97.3% AUC, 120+ Feast features, drift retraining within 0.5% AUC over 6mo). Semantic Search (dual-tower Sentence-BERT contrastive, MRR@10 0.83 +22% vs BM25, 5M+ items, nightly retraining CTR +15%). LLM Fine-Tuning Pipeline (HF PEFT+MLflow, automated eval, registry promotion iteration −60%, quantized SageMaker endpoint −72% cost same accuracy).

WHY HIRE ME: I don't stop at a model that works in a notebook — I get it running in production, fast and reliable, and keep it that way. Cut deploy cycles weeks→days, dropped p99 latency and cloud cost, led MLOps standards and mentoring. Comfortable across streaming, LLMs/fine-tuning, fraud/anomaly detection, and the automation that holds it together.`,
};
