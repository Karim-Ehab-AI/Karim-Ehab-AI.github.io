import React from "react";
import {
  SiFastapi,
  SiMicrosoftazure,
  SiOpenai,
  SiPytorch,
  SiMlflow,
  SiPydantic,
  SiPostgresql,
  SiBentoml,
  SiNgrok,
  SiNeo4J,
  SiPytest,
} from "react-icons/si";

import Python from "../../Assets/TechIcons/Python.svg";
import Gemini from "../../Assets/TechIcons/Gemini.svg";
import Groq from "../../Assets/TechIcons/Groq.png";
import Langchain from "../../Assets/TechIcons/Langchain.svg";
import Langgraph from "../../Assets/TechIcons/Langgraph.svg";
import CrewAI from "../../Assets/TechIcons/CrewAI.svg";
import Qdrant from "../../Assets/TechIcons/Qdrant.svg";
import Pinecone from "../../Assets/TechIcons/Pinecone.png";
import FAISS from "../../Assets/TechIcons/FAISS.svg";
import Ragas from "../../Assets/TechIcons/Ragas.png";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import Redis from "../../Assets/TechIcons/Redis.svg";
import Docker from "../../Assets/TechIcons/Docker.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Postman from "../../Assets/TechIcons/Postman.svg";
import Ollama from "../../Assets/TechIcons/Ollama.png";
import vLLM from "../../Assets/TechIcons/vLLM.png";

function Techstack() {
  const categories = [
    {
      label: "AI, LLMs & Agents",
      items: [
        { name: "OpenAI", icon: <SiOpenai color="#eef0f5" /> },
        { name: "Gemini", icon: <img src={Gemini} alt="Gemini" /> },
        { name: "Groq", icon: <img src={Groq} alt="Groq" /> },
        { name: "LangChain", icon: <img src={Langchain} alt="LangChain" /> },
        { name: "LangGraph", icon: <img src={Langgraph} alt="LangGraph" /> },
        { name: "CrewAI", icon: <img src={CrewAI} alt="CrewAI" /> },
        { name: "Ollama", icon: <img src={Ollama} alt="Ollama" /> },
        { name: "vLLM", icon: <img src={vLLM} alt="vLLM" /> },
        { name: "Ragas", icon: <img src={Ragas} alt="RAGAS" /> },
      ],
    },
    {
      label: "Retrieval & Databases",
      items: [
        { name: "Qdrant", icon: <img src={Qdrant} alt="Qdrant" /> },
        { name: "Pinecone", icon: <img src={Pinecone} alt="Pinecone" /> },
        { name: "FAISS", icon: <img src={FAISS} alt="FAISS" /> },
        { name: "Neo4j", icon: <SiNeo4J color="#018BFF" /> },
        { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
        { name: "MongoDB", icon: <img src={Mongo} alt="MongoDB" /> },
        { name: "Redis", icon: <img src={Redis} alt="Redis" /> },
      ],
    },
    {
      label: "Backend & ML Engineering",
      items: [
        { name: "Python", icon: <img src={Python} alt="Python" /> },
        { name: "FastAPI", icon: <SiFastapi color="#009688" /> },
        { name: "PyTorch", icon: <SiPytorch color="#EE4C2C" /> },
        { name: "Pydantic", icon: <SiPydantic color="#E92063" /> },
        { name: "Pytest", icon: <SiPytest color="#0A9EDC" /> },
        { name: "BentoML", icon: <SiBentoml color="#6366F1" /> },
      ],
    },
    {
      label: "Cloud & DevOps",
      items: [
        { name: "Azure", icon: <SiMicrosoftazure color="#0089D6" /> },
        { name: "Docker", icon: <img src={Docker} alt="Docker" /> },
        { name: "MLflow", icon: <SiMlflow color="#0194E2" /> },
        { name: "Git", icon: <img src={Git} alt="Git" /> },
        { name: "Postman", icon: <img src={Postman} alt="Postman" /> },
        { name: "ngrok", icon: <SiNgrok color="#eef0f5" /> },
      ],
    },
  ];

  return (
    <div className="tech-categories">
      {categories.map((category) => (
        <div key={category.label}>
          <div className="tech-category-label">{category.label}</div>
          <div className="tech-grid">
            {category.items.map((skill) => (
              <div className="tech-chip" key={skill.name}>
                <span className="tech-chip-icon">{skill.icon}</span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Techstack;
