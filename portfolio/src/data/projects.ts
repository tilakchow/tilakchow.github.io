import { IconType } from 'react-icons';

export interface ProjectData {
  banner: string;
  name: string;
  desc: string;
  tech: string[];
  github: string;
  live?: string;
  demoWarning?: boolean;
  isUnderDevelopment?: boolean;
  isPrivate?: boolean;
  sponsor?: { icon: IconType };
  stats?: string;
  bannerFit?: 'cover' | 'contain';
  bannerBg?: string;
}

export const featuredProjects: ProjectData[] = [
  {
    name: 'Refund Agent – Agentic Evals with DeepEval',
    desc: 'LangChain tool-calling refund agent (Gemini 3.5 Flash Lite, InMemorySaver checkpointer) with 3 tools for purchase-history lookup, 30-day eligibility verification, and simulated ticket issuance. Evaluated with a DeepEval harness (7 golden scenarios, 7 metrics) lifting pass rate from 57% (4/7) to 100% (7/7), restoring Task Completion (0.00 to 0.80) and raising Step Efficiency (0.50 to 1.00).',
    tech: ['Python', 'LangChain', 'Gemini API', 'DeepEval', 'Agentic Workflows', 'Tool Calling'],
    github: 'https://github.com/tilakchow/RefundAgent',
    banner: '/images/projects/refund_agent_flow.jpg',
    stats: 'DeepEval (100% Pass)',
    bannerFit: 'contain',
    bannerBg: '#090d16',
  },
  {
    name: 'Agentic Customer Support RAG',
    desc: 'Self-correcting LangGraph support agent with FastAPI and Pinecone performing scope gating, retrieval, evidence grading, source-backed citations, and order/ticket tool calls. BGE cross-encoder reranking (top-20 to top-4) reached 0.951 Recall@4, 0.878 Precision@4, and 0.937 MRR, with JWT tenant isolation, PII/injection guardrails, and 254 passing tests.',
    tech: ['Python', 'LangGraph', 'FastAPI', 'Pinecone', 'Streamlit', 'BGE Reranker', 'Docker'],
    github: 'https://github.com/tilakchow/agentic-customer-support-rag',
    banner: '/images/projects/agentic_rag_flow.jpg',
    stats: '0.951 Recall@4',
    live: 'https://frontend-tilak-team.vercel.app',
    bannerFit: 'contain',
    bannerBg: '#090d16',
  },
  {
    name: 'Enterprise RAG Chatbot',
    desc: 'RAG retrieval system implementing hybrid search (FAISS dense vector embeddings combined with BM25 sparse keyword matching) and TF-IDF reranking, featuring SSE streaming tokens, source metadata citations, and LangSmith telemetry.',
    tech: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'BM25', 'Groq', 'LangSmith', 'RAGAS'],
    github: 'https://github.com/tilakchow/rag-chatbot-fastapi',
    banner: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    stats: 'Hybrid Search',
  },
  {
    name: 'ChimtuDrop',
    desc: 'High-performance privacy-first mobile media downloader built with React Native (Expo) and FastAPI. Uses an isolated yt-dlp/FFmpeg extraction pipeline with SSRF protection, resolution selection, and local gallery storage without ads or trackers.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Python', 'FastAPI', 'yt-dlp', 'FFmpeg', 'Docker'],
    github: 'https://github.com/tilakchow/ChimtuDrop',
    banner: '/images/projects/chimtudrop.png',
    stats: 'React Native + FastAPI',
    live: 'https://github.com/tilakchow/ChimtuDrop',
    bannerFit: 'contain',
    bannerBg: '#f8f9fe',
  },
];

export const additionalProjects: ProjectData[] = [];

export const allProjects: ProjectData[] = [...featuredProjects, ...additionalProjects];
