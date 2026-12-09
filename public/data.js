/* Kökskollen – data. Fakta från Livsmedelsverket (förvaring, temperatur) och
   Folkhälsomyndigheten (handtvätt). Källan anges i appens vuxenruta. */
window.KOKS = {
  TITEL: "Kökskollen – håll maten säker",
  RATT: "Rätt!",
  FEL1: "Nästan. Tänk en gång till.",
  FEL2: "Titta på det som pulserar.",
  LEDT: "Läs förklaringen och tryck på det rätta kortet.",
  NIVA_KLAR: "Snyggt! Nu går vi vidare.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du kan hålla maten säker i köket.",
  SLUT_KNAPP: "Spela igen",

  NIVAER: [
    { intro: "Nivå ett. Händer och bänk.", n: "Händer och bänk" },
    { intro: "Nivå två. Kylen och frysen.", n: "Kylen och frysen" },
    { intro: "Nivå tre. Temperaturen.", n: "Temperaturen" }
  ],

  UPPGIFTER: [
    /* ---------- Nivå 1 ---------- */
    {
      id: "handforst", niva: 0, scen: "handfat",
      fraga: "Du ska laga mat. Vad gör du allra först?",
      alt: ["Tvätta händerna med tvål och vatten", "Torka händerna på byxorna", "Bara skölja fingertopparna"],
      ratt: 0,
      forklaring: "Tvätta händerna med tvål och vatten innan du lagar mat. Då kommer inte bakterierna från händerna ner i maten."
    },
    {
      id: "efterkyckling", niva: 0, scen: "kycklinghand",
      fraga: "Du har tagit i rå kyckling. Vad gör du innan du tar i salladen?",
      alt: ["Tvätta händerna med tvål igen", "Torka av händerna på en handduk", "Ingenting, kycklingen är ju klar"],
      ratt: 0,
      forklaring: "Rå kyckling kan bära på bakterier. Tvätta händerna med tvål innan du rör något annat, till exempel salladen."
    },
    {
      id: "skarbrada", niva: 0, scen: "tvaBrador",
      fraga: "Du ska skära grönsaker och sedan rå kyckling. Hur gör du?",
      alt: ["Använder en skärbräda till kycklingen och en annan till grönsakerna", "Skär kycklingen först och grönsakerna på samma bräda", "Sköljer brädan lite snabbt mellan"],
      ratt: 0,
      forklaring: "Använd en egen skärbräda till rå kyckling. Bakterierna från kycklingen ska inte hamna på grönsaker som äts råa."
    },
    {
      id: "bänken", niva: 0, scen: "smuligBank",
      fraga: "Bänken är full av smulor och spill. Vad gör du innan du lagar mat?",
      alt: ["Torkar av bänken först", "Lägger maten ovanpå smulorna", "Väntar till efter maten"],
      ratt: 0,
      forklaring: "Torka av bänken innan du lagar mat. Rent under maten betyder att bakterierna inte får något att leva på."
    },
    {
      id: "tjugo", niva: 0, scen: "tvattKlocka",
      fraga: "Hur länge ska du tvåla in händerna?",
      alt: ["I ungefär 20 sekunder", "I ungefär 2 sekunder", "Tills det känns blött"],
      ratt: 0,
      forklaring: "Tvåla in händerna i ungefär 20 sekunder och skölj sedan. Det tar ungefär lika lång tid som att sjunga klart en kort sång."
    },

    /* ---------- Nivå 2 ---------- */
    {
      id: "kylfyra", niva: 1, scen: "kylskap",
      fraga: "Vilken temperatur ska kylskåpet ha?",
      alt: ["4 grader", "12 grader", "20 grader"],
      ratt: 0,
      forklaring: "Ett kylskåp ska hålla ungefär 4 grader. Då håller maten ungefär dubbelt så länge som vid 8 grader."
    },
    {
      id: "frys", niva: 1, scen: "frys",
      fraga: "Vilken temperatur ska frysen ha?",
      alt: ["Minus 18 grader", "Minus 2 grader", "Plus 4 grader"],
      ratt: 0,
      forklaring: "Frysen ska hålla minus 18 grader eller kallare. Då stannar bakterierna nästan helt."
    },
    {
      id: "kycklinglagst", niva: 1, scen: "kylhyllor",
      fraga: "Var i kylskåpet ska den råa kycklingen ligga?",
      alt: ["Längst ner", "Överst", "I dörren"],
      ratt: 0,
      forklaring: "Rå kyckling ska ligga längst ner i kylskåpet, i en sluten bunke. Då kan inte saften droppa ner på annan mat."
    },
    {
      id: "tina", niva: 1, scen: "tina",
      fraga: "Hur tinar du fryst kött på säkrast sätt?",
      alt: ["I kylskåpet", "På bänken över natten", "I varmt vatten på spisen"],
      ratt: 0,
      forklaring: "Tina i kylskåpet. På bänken blir köttet snabbt varmt utanpå, och där trivs bakterierna."
    },
    {
      id: "mjolken", niva: 1, scen: "mjolkSol",
      fraga: "Mjölken har stått framme i solen en hel dag. Vad gör du?",
      alt: ["Häller ut den", "Ställer in den i kylen", "Dricker den snabbt"],
      ratt: 0,
      forklaring: "Kylvaror ska inte stå framme mer än några timmar. En hel dag i solen är för länge, så mjölken ska hällas ut."
    },

    /* ---------- Nivå 3 ---------- */
    {
      id: "sjuttio", niva: 2, scen: "stektermometer",
      fraga: "Till vilken temperatur ska kycklingen vara genomstekt?",
      alt: ["70 grader", "40 grader", "100 grader"],
      ratt: 0,
      forklaring: "Kyckling och köttfärs ska bli minst 70 grader inuti. Då har de flesta farliga bakterierna dött."
    },
    {
      id: "varmhall", niva: 2, scen: "varmhall",
      fraga: "Varm mat ska hållas varm. Hur varmt?",
      alt: ["Minst 60 grader", "Minst 30 grader", "Minst 10 grader"],
      ratt: 0,
      forklaring: "Varm mat ska hållas vid minst 60 grader. Under det blir maten snabbt en plats där bakterierna förökar sig."
    },
    {
      id: "kallhall", niva: 2, scen: "kallhall",
      fraga: "Kall mat ska hållas kall. Hur kallt?",
      alt: ["Högst 8 grader", "Högst 20 grader", "Högst 40 grader"],
      ratt: 0,
      forklaring: "Kall mat ska hålla högst 8 grader. Blir den varmare ökar risken för bakterier mycket."
    },
    {
      id: "zonen", niva: 2, scen: "termometerZon",
      fraga: "Var någonstans växer bakterierna allra snabbast?",
      alt: ["Mellan 8 och 60 grader", "Under 0 grader", "Över 100 grader"],
      ratt: 0,
      forklaring: "Mellan 8 och 60 grader går det snabbast för bakterierna. Därför ska maten antingen vara kallare eller varmare."
    },
    {
      id: "rester", niva: 2, scen: "rester",
      fraga: "Du har fått mat över. Hur svalnar du den säkrast?",
      alt: ["Snabbt, och ställer in den i kylen", "Låter den stå framme till nästa dag", "Ställer in den varm i kylen i en öppen kastrull"],
      ratt: 0,
      forklaring: "Låt maten svalna snabbt och ställ in den i kylen. Den ska bli under 8 grader inom ungefär sex timmar."
    }
  ]
};
