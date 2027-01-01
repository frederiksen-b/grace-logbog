# Tekstkontrol – version 3.9.104

Den eksisterende godkendte regel om korte brugerrettede sætninger anvendes også på den tidligere apptekst. Princippernes ID'er, acceptkriterier og godkendelser er uændrede.

## Ændringer gennemgået i kildekoden

- Sammenligningsgrafens fortolkning: separate sætninger for begge afvigelsesretninger på dansk og engelsk. Samme måletal, antal timer, tolerancer og kilde.
- Tilgængelige grafbeskrivelser: komma og punktum i stedet for semikolon mellem serier og måneder.
- Gendannelsesdialog: særskilte linjer for de samme advarsler. Bekræftelse og gemmelogik uændret.
- Historisk rutestatistik: ERA5-kilde, dataperiode, median, maksimum og begrænsninger bevares. Kortere sætninger. Beskrivelsen er et selvstændigt oversætteligt tekstelement ved siden af kildelinket. Eksterne sikkerhedsoplysninger og rutevalg ændres ikke.
- Synkronisering: delvis Firebase-adgang angives fortsat udtrykkeligt. Samme tidspunkt, konflikt- og adgangslogik. Visningslaget normaliserer den eksisterende faste status fra synkroniseringsmodulet på dansk og engelsk. Selve synkroniseringsmodulet ændres ikke.

## Afgrænsning, kontrolmetode og undtagelser

Kør `node tools/copy-audit.cjs`. Den statiske kontrol gennemgår HTML-tekst og brugerrettede attributter, JavaScript-strenge og skabelonstrenge, CSS-genereret tekst og relevante manifestfelter i appens rod. Den anvender Node 24's medfølgende JavaScript-parser i et isoleret udviklingsprogram og Pythons standard-HTML-parser. Den læser ikke logbogsregistreringer eller eksternt hentede tekster, ændrer ikke filer og skal fejle ved uafklarede forekomster. Den kan ikke bevise alle kombinationer af dynamiske tekster eller læsbarheden på enhver fysisk enhed. Kildegennemgang og browserregression supplerer den.

Præcise tekniske undtagelser: aliasfelternes skilletegn, to CSV-MIME-typer, CSV-kolonneafgrænsning og den kopierbare Firestore-regelskabelon. Den ene faste ældre statusstreng fra synkroniseringsmodulet er særskilt registreret som en snæver visningsundtagelse og testes i begge sprog. HTML-tegnreferencer og programsyntaks er ikke tekstens tegnsætning. Undtagelserne må kun udvides efter konkret begrundelse. Brugerens egne noter, stednavne og målinger ændres aldrig af tekstkontrollen.

Kildeændringerne og de nye tests er læst på dansk og engelsk. Ingen brugerbackup, privat samtaletekst, private registre eller konfigurering af adgangsregler er tilføjet. Den samlede testkørsel er selvstændig evidens for funktionerne. Fysiske enheder, produktionstilladelse og Pages-publicering skal fortsat håndteres som særskilte kontroller.
