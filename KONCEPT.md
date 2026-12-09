# Kökskollen – håll maten säker

## Mål
En sak: barnet ska kunna tre saker om mat och hygien i köket – tvätta händerna, förvara kallt och
hålla rätt temperatur. Appen dömer aldrig; fel svar ger en ledtråd och ett nytt försök.

## Målgrupp
Åk 4–6 (ca 10–12 år), men läsbar från ca 9 år. HKK 1–6 var helt oanvänt i katalogen.

## Kärnmekanik (touch först)
En ritad scen (handfat, kylskåp, stekpanna, termometer) + tre svarskort. Ett tryck svarar. Rätt svar
på första försöket ger en stjärna; fel svar kostar ingenting och efter två fel pulserar rätt kort.
Förklaringen skrivs och läses upp. 15 frågor i tre nivåer om fem.

## 5-minuterssession
Nivå 1 Händer och bänk → Nivå 2 Kylen och frysen → Nivå 3 Temperaturen. Varje nivå avslutas med en
Kotten som hejar; efter sista nivån firar Kotten och barnet ser hur många av 15 stjärnor det fick.

## Belöning barnet kan berätta om
"Jag fick 13 stjärnor och vet att kycklingen ska bli 70 grader inuti."

## Vad barnet lär
HKK.1-6.1.6 Hygien och livsmedelssäkerhet i samband med hantering, tillagning och förvaring av
livsmedel. HKK.1-6.3.5 Rutiner och metoder för rengöring.

## Varför iPad
Allt ritas i kod (SVG), ingen bild behöver laddas, inget scroll. Stora kort, en fråga i taget.

## Faktaunderlag
Livsmedelsverket: kyl 4 °C, frys −18 °C, kyckling/köttfärs 70 °C, varmhållning minst 60 °C,
kallhållning högst 8 °C, nedkylning till under 8 °C inom sex timmar, bakterierna trivs 8–60 °C.
Folkhälsomyndigheten: tvätta händerna med tvål och vatten i ca 20 sekunder.

## Testplan (mätbart)
- Spelbar med bara fingrar: hela sessionen via Input.dispatchTouchEvent.
- Allt ryms: scrollHeight−innerHeight = 0 och scrollWidth−innerWidth = 0 vid 1024×768, 768×1024,
  390×844, 1440×900, mätt efter att startskärmen stängts.
- Svensk text i barnets nivå, återkoppling och nytt försök, ingen inloggning/reklam/länk ut.
- Varje replik har en mp3 (verify.cjs), 0 förekomster av speechSynthesis.
- Fakta stämmer med Livsmedelsverket (kontrollerat mot deras temperaturartikel).
- Kottens hörn tomt på start, mitt i spelet och på slutet.

## Validering före bygge
Go/no-go mot tre frågor: (a) frivilligt 5 minuter – ja, 15 korta frågor med ritade scener och en
stjärna per rätt svar på första försöket; (b) verkligt kunskapskrav – ja, HKK.1-6.1.6 och
HKK.1-6.3.5, båda ur Lgr22 och oanvända i katalogen; (c) teknisk risk – låg, ren SVG utan fysik.
Tre designbeslut efter genomgången: förklaringen skrivs alltid som text (inte bara röst), rätt svar
på skärbrädefrågan är "egen bräda" i stället för "diska emellan", och ingen klocka någonstans.
