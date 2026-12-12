# Kökskollen – håll maten säker

Tvätta händerna, håll kylen kall och kolla temperaturen. Femton frågor om livsmedelshygien i tre nivåer.

![Kökskollen – håll maten säker](public/kort.png)

**Spela:** https://kokskollen.skolappar.org · **På Skolappar:** [skolappar.org/app/kokskollen](https://www.skolappar.org/app/kokskollen) · öppen källkod (MIT)

## Om appen

Kökskollen tränar livsmedelshygien i köket: handtvätt före och efter rå kyckling, egen skärbräda, kylskåpets 4 grader, frysens −18, var rå kyckling ska ligga, hur man tinar, och temperaturerna vid tillagning (70 grader), varmhållning (minst 60) och nedkylning (under 8 grader inom sex timmar).

Femton frågor i tre nivåer: Händer och bänk, Kylen och frysen, Temperaturen. Varje fråga har en ritad scen och tre svarskort. Rätt svar på första försöket ger en stjärna; fel svar kostar ingenting och efter två försök pulserar rätt kort. Förklaringen skrivs alltid som text och läses upp av en inspelad röst.

Fakta från Livsmedelsverket (förvaring och temperatur) och Folkhälsomyndigheten (handtvätt i 20 sekunder). Källhänvisning finns i appens vuxenruta tillsammans med Lgr22-punkterna.

Lgr22, hem- och konsumentkunskap åk 1–6: HKK.1-6.1.6 Hygien och livsmedelssäkerhet i samband med hantering, tillagning och förvaring av livsmedel, och HKK.1-6.3.5 Rutiner och metoder för rengöring.

## Läroplanen

Kökskollen följer Lgr22 och tränar det här centrala innehållet:

- **Hem- och konsumentkunskap, åk 1–6 – Mat och matlagning:** Hygien och livsmedelssäkerhet i samband med hantering, tillagning och förvaring av livsmedel. (HKK.1-6.1.6)
- **Hem- och konsumentkunskap, åk 1–6 – Levnadsvanor:** Rutiner och metoder för rengöring. (HKK.1-6.3.5)

## Om Skolappar

Kökskollen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kökskollen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
