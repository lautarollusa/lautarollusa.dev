---
title:
  en: "Incident: Auth0 retires TLS 1.2 CBC suites"
  es: "Incidente: Auth0 retira los suites CBC de TLS 1.2"
  ca: "Incident: Auth0 retira els suites CBC de TLS 1.2"
summary:
  en: A legacy .NET gateway on Windows Server 2008 R2 lost authentication when Auth0 retired CBC cipher suites. A Group Policy fix then took SQL Server down. Diagnosed, rolled back and documented.
  es: Un gateway .NET legacy sobre Windows Server 2008 R2 dejó de autenticar cuando Auth0 retiró los cipher suites CBC. Un arreglo por Group Policy después tiró SQL Server. Diagnóstico, rollback y documentación.
  ca: Un gateway .NET antic sobre Windows Server 2008 R2 va deixar d'autenticar quan Auth0 va retirar els cipher suites CBC. Un arranjament per Group Policy després va fer caure SQL Server. Diagnosi, rollback i documentació.
type: [devops]
stack: [windowsserver, dotnet, sqlserver, oauth]
year: "2026"
order: 3
featured: true
private: true
caseStudy:
  context:
    en: A production gateway on .NET Framework 4.5.1 and Windows Server 2008 R2 authenticates against Auth0. When Auth0 retired CBC cipher suites from TLS 1.2, the handshake started failing. A Schannel registry override pushed through Group Policy to fix it broke SQL Server on the same host.
    es: Un gateway en producción, sobre .NET Framework 4.5.1 y Windows Server 2008 R2, autentica contra Auth0. Cuando Auth0 retiró los cipher suites CBC de TLS 1.2, el handshake empezó a fallar. Un override de Schannel en el registro, aplicado por Group Policy para arreglarlo, rompió SQL Server en el mismo servidor.
    ca: Un gateway en producció, sobre .NET Framework 4.5.1 i Windows Server 2008 R2, s'autentica contra Auth0. Quan Auth0 va retirar els cipher suites CBC de TLS 1.2, el handshake va començar a fallar. Un override de Schannel al registre, aplicat per Group Policy per arreglar-ho, va trencar SQL Server al mateix servidor.
  role:
    en: Owned the incident from diagnosis to the written report.
    es: Llevé el incidente desde el diagnóstico hasta el informe escrito.
    ca: Vaig portar l'incident des de la diagnosi fins a l'informe escrit.
  approach:
    en:
      - Tied the failure to Auth0's cipher-suite retirement.
      - Rolled back the faulty Schannel override and got SQL Server back.
      - Confirmed live HTTP 200 responses from Auth0 after the rollback.
      - Prepared a stunnel proxy as a fallback path, in case it was needed.
      - Wrote the incident report and the update for the team.
    es:
      - Relacioné la falla con el retiro de cipher suites de Auth0.
      - Hice rollback del override de Schannel defectuoso y recuperé SQL Server.
      - Confirmé respuestas HTTP 200 reales de Auth0 después del rollback.
      - Dejé preparado un proxy con stunnel como plan B, por si hacía falta.
      - Escribí el informe del incidente y la comunicación para el equipo.
    ca:
      - Vaig relacionar la fallada amb la retirada de cipher suites d'Auth0.
      - Vaig fer rollback de l'override de Schannel defectuós i vaig recuperar SQL Server.
      - Vaig confirmar respostes HTTP 200 reals d'Auth0 després del rollback.
      - Vaig deixar preparat un proxy amb stunnel com a pla B, per si calia.
      - Vaig escriure l'informe de l'incident i la comunicació per a l'equip.
  outcome:
    en: Service restored, stunnel fallback not needed, and the incident documented for the team.
    es: Servicio restablecido, sin necesidad del plan B con stunnel, e incidente documentado para el equipo.
    ca: Servei restablert, sense necessitat del pla B amb stunnel, i incident documentat per a l'equip.
---
