---
title:
  en: Telematics integration gateways
  es: Gateways de integración telemática
  ca: Gateways d'integració telemàtica
summary:
  en: Services that take position data from a vehicle tracking platform and deliver it to each client's system in that client's own protocol, over TCP, UDP or HTTP.
  es: Servicios que toman las posiciones de una plataforma de rastreo vehicular y las entregan al sistema de cada cliente en su propio protocolo, por TCP, UDP o HTTP.
  ca: Serveis que agafen les posicions d'una plataforma de seguiment de vehicles i les lliuren al sistema de cada client en el seu propi protocol, per TCP, UDP o HTTP.
type: [backend]
stack: [csharp, dotnet, tcpudp, sqlserver, mstest]
year: "2025–"
order: 1
featured: true
private: true
caseStudy:
  context:
    en: The tracking platform exposes a single feed of vehicle positions and events. Every client (logistics operators, energy companies, public agencies) expects that data in its own format and over its own transport.
    es: La plataforma de rastreo expone un único flujo de posiciones y eventos. Cada cliente (operadores logísticos, empresas de energía, organismos públicos) espera esos datos en su propio formato y por su propio canal.
    ca: La plataforma de seguiment exposa un únic flux de posicions i esdeveniments. Cada client (operadors logístics, empreses d'energia, organismes públics) espera aquestes dades en el seu propi format i pel seu propi canal.
  role:
    en: Sole developer. Design, implementation, tests and handover to operations.
    es: Único desarrollador. Diseño, implementación, tests y traspaso a operaciones.
    ca: Únic desenvolupador. Disseny, implementació, tests i traspàs a operacions.
  approach:
    en:
      - Parse the platform's DB-forwarding uplinks (pipe-delimited) into an internal event model.
      - One formatter per client protocol, with checksums where the protocol asks for them (XOR, for example).
      - A last-position cache so receivers get consistent state after reconnecting.
      - Delivery over TCP, UDP or JSON/HTTP depending on the receiver.
      - MSTest unit tests for parsers and formatters.
    es:
      - Parseo de los uplinks de DB Forwarding de la plataforma (delimitados por pipes) a un modelo de eventos interno.
      - Un formateador por protocolo de cliente, con checksums donde el protocolo los pide (XOR, por ejemplo).
      - Caché de última posición para que el receptor tenga un estado coherente después de reconectarse.
      - Envío por TCP, UDP o JSON/HTTP según el receptor.
      - Tests unitarios con MSTest para parsers y formateadores.
    ca:
      - Parseig dels uplinks de DB Forwarding de la plataforma (delimitats per pipes) a un model d'esdeveniments intern.
      - Un formatador per protocol de client, amb checksums on el protocol els demana (XOR, per exemple).
      - Memòria cau de l'última posició perquè el receptor tingui un estat coherent després de reconnectar-se.
      - Enviament per TCP, UDP o JSON/HTTP segons el receptor.
      - Tests unitaris amb MSTest per a parsers i formatadors.
  outcome:
    en: Gateways running in production for logistics and energy clients. A new one for a public-sector platform is in development.
    es: Gateways funcionando en producción para clientes de logística y energía. Hay uno nuevo en desarrollo para una plataforma del sector público.
    ca: Gateways funcionant en producció per a clients de logística i energia. N'hi ha un de nou en desenvolupament per a una plataforma del sector públic.
---
