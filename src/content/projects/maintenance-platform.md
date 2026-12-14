---
title:
  en: Industrial maintenance platform
  es: Plataforma de mantenimiento industrial
  ca: Plataforma de manteniment industrial
summary:
  en: Backend that turns heat-exchanger maintenance worksheets from Excel files on shared folders into a database, used from tablets at the plant.
  es: Backend que pasa las planillas de mantenimiento de intercambiadores de calor, que vivían en Excel en carpetas compartidas, a una base de datos que se usa desde tablets en planta.
  ca: Backend que passa els fulls de manteniment d'intercanviadors de calor, que vivien en Excel en carpetes compartides, a una base de dades que es fa servir des de tauletes a la planta.
type: [backend, devops]
stack: [nestjs, typescript, typeorm, postgresql, s3, terraform, nodejs, linux]
year: "2026–"
order: 4
featured: true
private: true
caseStudy:
  context:
    en: Maintenance data for heat exchangers lived in Excel workbooks on the plant's Windows shared folders. Technicians work from tablets on site.
    es: Los datos de mantenimiento de los intercambiadores vivían en libros de Excel en carpetas compartidas de Windows en la planta. Los técnicos trabajan con tablets en planta.
    ca: Les dades de manteniment dels intercanviadors vivien en llibres d'Excel en carpetes compartides de Windows a la planta. Els tècnics treballen amb tauletes a la planta.
  role:
    en: Backend and infrastructure, end to end.
    es: Backend e infraestructura, de punta a punta.
    ca: Backend i infraestructura, de punta a punta.
  approach:
    en:
      - NestJS, TypeORM and PostgreSQL as the single source of truth. Excel files become generated outputs, not the data.
      - Equipment records upserted by tag, so re-importing never creates duplicates.
      - Files in S3-compatible storage.
      - A local Node agent (chokidar) syncs the plant's shared folders to the cloud, one way.
      - Infrastructure with Terraform, deployed to a cloud VPS.
    es:
      - NestJS, TypeORM y PostgreSQL como única fuente de verdad. Los Excel pasan a ser salidas generadas, no los datos.
      - Upsert de equipos por tag, para que reimportar nunca genere duplicados.
      - Archivos en almacenamiento compatible con S3.
      - Un agente local en Node (chokidar) sincroniza en un solo sentido las carpetas compartidas de la planta con la nube.
      - Infraestructura con Terraform, desplegada en un VPS.
    ca:
      - NestJS, TypeORM i PostgreSQL com a única font de veritat. Els Excel passen a ser sortides generades, no les dades.
      - Upsert d'equips per tag, perquè reimportar mai no generi duplicats.
      - Fitxers en emmagatzematge compatible amb S3.
      - Un agent local en Node (chokidar) sincronitza en un sol sentit les carpetes compartides de la planta amb el núvol.
      - Infraestructura amb Terraform, desplegada en un VPS.
---
