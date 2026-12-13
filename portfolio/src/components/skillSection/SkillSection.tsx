import React from 'react';
import { SectionTitle } from '../common/Common';
import {
  SiPython,
  SiFastapi,
  SiDocker,
  SiLangchain,
  SiPostgresql,
  SiGit,
  SiTypescript,
} from 'react-icons/si';
import {
  FaBrain,
  FaRobot,
  FaDatabase,
  FaServer,
  FaCode,
  FaCloud,
  FaCogs,
  FaTerminal,
  FaSearch,
  FaLayerGroup,
} from 'react-icons/fa';
import { RiOpenaiFill } from 'react-icons/ri';

const skillsRow1 = [
  { name: 'LLMs', icon: <FaBrain />, color: '#a855f7' },
  { name: 'RAG', icon: <FaDatabase />, color: '#38bdf8' },
  { name: 'AI Agents', icon: <FaRobot />, color: '#f59e0b' },
  { name: 'Prompt Engineering', icon: <FaCode />, color: '#10b981' },
  { name: 'Tool Calling', icon: <FaCogs />, color: '#3b82f6' },
  { name: 'MCP', icon: <FaCogs />, color: '#ec4899' },
  { name: 'LoRA/PEFT', icon: <FaBrain />, color: '#f97316' },
  { name: 'LangChain', icon: <SiLangchain />, color: '#10b981' },
  { name: 'LangGraph', icon: <FaBrain />, color: '#a855f7' },
  { name: 'LlamaIndex', icon: <FaLayerGroup />, color: '#f59e0b' },
  { name: 'LLM APIs', icon: <RiOpenaiFill />, color: '#ffffff' },
  { name: 'Hugging Face', icon: <FaRobot />, color: '#ffd21e' },
  { name: 'FAISS', icon: <FaServer />, color: '#3b82f6' },
  { name: 'ChromaDB', icon: <FaDatabase />, color: '#ff6f61' },
  { name: 'pgvector', icon: <SiPostgresql />, color: '#4169e1' },
  { name: 'Hybrid Retrieval', icon: <FaSearch />, color: '#38bdf8' },
  { name: 'Reranking', icon: <FaLayerGroup />, color: '#06b6d4' },
];

const skillsRow2 = [
  { name: 'DeepEval', icon: <FaCode />, color: '#8b5cf6' },
  { name: 'RAGAS', icon: <FaBrain />, color: '#ec4899' },
  { name: 'LangSmith', icon: <FaCode />, color: '#10b981' },
  { name: 'Langfuse', icon: <FaTerminal />, color: '#60a5fa' },
  { name: 'AWS (Bedrock, Lambda)', icon: <FaCloud />, color: '#ff9900' },
  { name: 'Docker', icon: <SiDocker />, color: '#2496ed' },
  { name: 'CI/CD', icon: <FaCogs />, color: '#22c55e' },
  { name: 'Git', icon: <SiGit />, color: '#f05032' },
  { name: 'Python', icon: <SiPython />, color: '#3776ab' },
  { name: 'FastAPI', icon: <SiFastapi />, color: '#05998b' },
  { name: 'REST APIs', icon: <FaServer />, color: '#38bdf8' },
  { name: 'SQL', icon: <FaDatabase />, color: '#4169e1' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178c6' },
  { name: 'Data Structures & Algorithms', icon: <FaCode />, color: '#a855f7' },
  { name: 'Claude Code', icon: <FaTerminal />, color: '#d97757' },
  { name: 'Cursor', icon: <FaTerminal />, color: '#ffffff' },
  { name: 'OpenCode', icon: <FaTerminal />, color: '#38bdf8' },
  { name: 'Google Antigravity', icon: <FaRobot />, color: '#4285f4' },
];

export const SkillSection: React.FC = () => {
  return (
    <section className="skill-section">
      <SectionTitle>My Skills</SectionTitle>

      <div className="marquee-container">
        <div className="marquee">
          {[...skillsRow1, ...skillsRow1, ...skillsRow1].map((s, idx) => (
            <div key={`r1-${idx}`} className="skill-pill">
              <span className="skill-icon" style={{ color: s.color }}>
                {s.icon}
              </span>
              <span className="skill-name" style={{ textTransform: 'none' }}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-container" style={{ marginTop: '12px' }}>
        <div className="marquee reverse">
          {[...skillsRow2, ...skillsRow2, ...skillsRow2].map((s, idx) => (
            <div key={`r2-${idx}`} className="skill-pill">
              <span className="skill-icon" style={{ color: s.color }}>
                {s.icon}
              </span>
              <span className="skill-name" style={{ textTransform: 'none' }}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
