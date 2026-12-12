# Kökskollen – håll maten säker

Kökskollen – håll maten säker is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://kokskollen.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/kokskollen

> Tvätta händerna, håll kylen kall och kolla temperaturen. Femton frågor om livsmedelshygien i tre nivåer.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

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

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
