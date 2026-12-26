# Grace Logbog på GitHub Pages

Dette er den statiske iPhone-prøve. Pak ZIP-filen ud, og læg filerne direkte i roden af et offentligt GitHub-repository. Vælg **Settings → Pages → Deploy from a branch**, og brug **main** og **/ (root)**. GitHub viser derefter adressen under Pages.

Åbn adressen på iPhone i Safari. Vælg **Del → Føj til hjemmeskærm**, slå **Åbn som webapp** til, og start appen fra ikonet.

1. Åbn **Sikkerhedskopiering** med internet, og vent på, at appfilerne er gemt til brug uden internet.
2. Slå flytilstand til, luk appen, og genåbn den fra ikonet. Gem en prøvesejlads og kontrollér efter endnu en genåbning, at den stadig ligger der.
3. Gem en JSON-sikkerhedskopi fra pc-versionen. Overfør den til iPhonen og importér fra webappens ikon. Gem også en prøvebackup fra webappen, og test GPS, mens du har mulighed for at sammenligne positionen.
4. Indtast bådens oplysninger under **Nødkommunikation → Bådens oplysninger til nødskabelonerne**. Kontrollér de viste oplysninger. Bådprofilen gemmes på enheden og indtastes igen ved skift af enhed.

Den offentlige kode indeholder tom logbog, tomt stamkort og ingen forudfyldt besætning. Gem JSON-sikkerhedskopier og private logbogsdata separat fra repository. Sejladser på pc og telefon synkroniseres ikke automatisk. Nye vejr- og bølgeopslag kræver internet.

Når en ny webappversion publiceres, skal versionen i `cacheName` i `sw.js` ændres sammen med appfilerne. Den nye version aktiveres, når den gamle version er lukket.
