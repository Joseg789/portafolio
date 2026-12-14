import n8n from "devicon/icons/n8n/n8n-original.svg";
import agent from "../components/icons/agent.svg";
import mcp from "../components/icons/mcp.svg";
import llm from "../components/icons/llm.svg";
import prompt from "../components/icons/prompt.svg";
import rag from "../components/icons/rag.svg";
import html from "devicon/icons/html5/html5-original.svg";
import react from "devicon/icons/react/react-original.svg";
import typescript from "devicon/icons/typescript/typescript-original.svg";
import javascript from "devicon/icons/javascript/javascript-original.svg";
import nextjs from "devicon/icons/nextjs/nextjs-original.svg";
import css3 from "devicon/icons/css3/css3-original.svg";
import tailwindcss from "devicon/icons/tailwindcss/tailwindcss-original.svg";
import bootstrap from "devicon/icons/bootstrap/bootstrap-original.svg";
import shadcn from "../components/icons/shadcn.svg";
import nodejs from "devicon/icons/nodejs/nodejs-original.svg";
import express from "devicon/icons/express/express-original.svg";
import mongodb from "devicon/icons/mongodb/mongodb-original.svg";
import sql from "../components/icons/sql.svg";
import postgresql from "devicon/icons/postgresql/postgresql-original.svg";
import nestjs from "devicon/icons/nestjs/nestjs-original.svg";
import django from "devicon/icons/django/django-plain.svg";
import prisma from "devicon/icons/prisma/prisma-original.svg";
import git from "devicon/icons/git/git-original.svg";
import github from "devicon/icons/github/github-original.svg";
import vitejs from "devicon/icons/vitejs/vitejs-original.svg";
import docker from "devicon/icons/docker/docker-original.svg";
import amazonwebservices from "devicon/icons/amazonwebservices/amazonwebservices-original.svg";
import figma from "devicon/icons/figma/figma-original.svg";
import linux from "devicon/icons/linux/linux-original.svg";
import vitest from "devicon/icons/vitest/vitest-original.svg";

export const technologyLogos = {
  "Agentes de IA": { src: agent },
  MCP: { src: mcp },
  LLM: { src: llm },
  Prompts: { src: prompt },
  RAG: { src: rag },
  n8n: { src: n8n },
  HTML: { src: html },
  React: { src: react },
  TypeScript: { src: typescript },
  JavaScript: { src: javascript },
  "Next.js": { src: nextjs },
  CSS: { src: css3 },
  Tailwind: { src: tailwindcss },
  Bootstrap: { src: bootstrap },
  "shadcn/ui": { src: shadcn },
  "Node.js": { src: nodejs },
  Express: { src: express, variant: "white" },
  MongoDB: { src: mongodb },
  SQL: { src: sql },
  PostgreSQL: { src: postgresql },
  NestJS: { src: nestjs },
  Django: { src: django, variant: "mint" },
  Prisma: { src: prisma, variant: "white" },
  Git: { src: git },
  GitHub: { src: github, variant: "white" },
  Vite: { src: vitejs },
  Docker: { src: docker },
  AWS: { src: amazonwebservices, variant: "aws" },
  Figma: { src: figma },
  Linux: { src: linux },
  Vitest: { src: vitest },
} as const;

export type Technology = keyof typeof technologyLogos;
