---
title:
  en: "Booklib: semantic search over my tech library"
  es: "Booklib: búsqueda semántica en mi biblioteca técnica"
  ca: "Booklib: cerca semàntica a la meva biblioteca tècnica"
summary:
  en: Indexes my technical books (PDF and EPUB) and exposes semantic search through an MCP server, so Claude Code can look things up in them while I code.
  es: Indexa mis libros técnicos (PDF y EPUB) y expone búsqueda semántica con un servidor MCP, para que Claude Code los consulte mientras programo.
  ca: Indexa els meus llibres tècnics (PDF i EPUB) i exposa cerca semàntica amb un servidor MCP, perquè Claude Code els consulti mentre programo.
type: [backend]
stack: [python, mcp]
year: "2026"
order: 5
caseStudy:
  context:
    en: I keep a library of 50 to 200 technical books. I wanted my coding assistant to answer from those books, not only from what it already knows.
    es: Tengo una biblioteca de entre 50 y 200 libros técnicos. Quería que mi asistente de código respondiera con esos libros, no solo con lo que ya sabe.
    ca: Tinc una biblioteca d'entre 50 i 200 llibres tècnics. Volia que el meu assistent de codi respongués amb aquests llibres, no només amb el que ja sap.
  role:
    en: Personal project.
    es: Proyecto personal.
    ca: Projecte personal.
  approach:
    en:
      - Python pipeline that reads PDF and EPUB files and builds a semantic index.
      - An MCP server exposes the search to Claude Code.
    es:
      - Pipeline en Python que lee PDF y EPUB y arma un índice semántico.
      - Un servidor MCP expone la búsqueda a Claude Code.
    ca:
      - Pipeline en Python que llegeix PDF i EPUB i construeix un índex semàntic.
      - Un servidor MCP exposa la cerca a Claude Code.
  outcome:
    en: Working locally and used daily from Claude Code.
    es: Funciona en local y lo uso a diario desde Claude Code.
    ca: Funciona en local i el faig servir cada dia des de Claude Code.
---
