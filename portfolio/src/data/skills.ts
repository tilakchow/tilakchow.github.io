export interface SkillCategory {
  category: string;
  skills: { name: string; level: string; color: string }[];
}

export const skillsData: SkillCategory[] = [
  {
    category: 'Generative AI & Agents',
    skills: [
      { name: 'LLMs', level: 'Advanced', color: '#a855f7' },
      { name: 'RAG', level: 'Advanced', color: '#38bdf8' },
      { name: 'AI Agents', level: 'Advanced', color: '#f59e0b' },
      { name: 'Prompt Engineering', level: 'Advanced', color: '#10b981' },
      { name: 'Tool Calling', level: 'Advanced', color: '#3b82f6' },
      { name: 'MCP', level: 'Proficient', color: '#ec4899' },
      { name: 'LoRA/PEFT', level: 'Proficient', color: '#f97316' },
    ],
  },
  {
    category: 'LLM Frameworks & APIs',
    skills: [
      { name: 'LangChain', level: 'Advanced', color: '#10b981' },
      { name: 'LangGraph', level: 'Advanced', color: '#a855f7' },
      { name: 'LlamaIndex', level: 'Proficient', color: '#f59e0b' },
      { name: 'LLM APIs', level: 'Advanced', color: '#ffffff' },
      { name: 'Hugging Face', level: 'Proficient', color: '#ffd21e' },
    ],
  },
  {
    category: 'Retrieval & Vector Search',
    skills: [
      { name: 'FAISS', level: 'Advanced', color: '#3b82f6' },
      { name: 'ChromaDB', level: 'Advanced', color: '#ff6f61' },
      { name: 'pgvector', level: 'Proficient', color: '#4169e1' },
      { name: 'Hybrid Retrieval', level: 'Advanced', color: '#38bdf8' },
      { name: 'Reranking', level: 'Advanced', color: '#06b6d4' },
    ],
  },
  {
    category: 'Evaluation & Observability',
    skills: [
      { name: 'DeepEval', level: 'Advanced', color: '#8b5cf6' },
      { name: 'RAGAS', level: 'Advanced', color: '#ec4899' },
      { name: 'LangSmith', level: 'Advanced', color: '#10b981' },
      { name: 'Langfuse', level: 'Proficient', color: '#60a5fa' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    skills: [
      { name: 'AWS (Bedrock, Lambda)', level: 'Proficient', color: '#ff9900' },
      { name: 'Docker', level: 'Proficient', color: '#2496ed' },
      { name: 'CI/CD', level: 'Proficient', color: '#22c55e' },
      { name: 'Git', level: 'Advanced', color: '#f05032' },
    ],
  },
  {
    category: 'Backend & Languages',
    skills: [
      { name: 'Python', level: 'Advanced', color: '#3776ab' },
      { name: 'FastAPI', level: 'Advanced', color: '#05998b' },
      { name: 'REST APIs', level: 'Advanced', color: '#38bdf8' },
      { name: 'SQL', level: 'Proficient', color: '#4169e1' },
      { name: 'TypeScript', level: 'Proficient', color: '#3178c6' },
      { name: 'Data Structures & Algorithms', level: 'Proficient', color: '#a855f7' },
    ],
  },
  {
    category: 'AI-Assisted Development Tools',
    skills: [
      { name: 'Claude Code', level: 'Advanced', color: '#d97757' },
      { name: 'Cursor', level: 'Advanced', color: '#ffffff' },
      { name: 'OpenCode', level: 'Proficient', color: '#38bdf8' },
      { name: 'Google Antigravity', level: 'Advanced', color: '#4285f4' },
    ],
  },
];
