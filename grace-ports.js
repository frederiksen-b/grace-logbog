
"use strict";
// GeoNames (CC BY; https://www.geonames.org/about.html), Denmark extract 23 December 2026.
// 215 records filtered to H.HBR, S.MAR and L.PRT + 13 separately sourced local references.
// Weather lookup reference points only, not for navigation.
const GracePorts=(()=>{
 const raw=[["Aabenraa Havn",55.04457,9.42764,"Aabenraa",[],"GeoNames"],["Aalborg",57.05271,9.95833,"Ålborg",[],"GeoNames"],["Aarhus Harbour",56.15716,10.22741,"Aarhus",["Arhus Havn","Århus Havn"],"GeoNames"],["Aarhus Lystbådehavn",56.16485,10.22153,"Aarhus",["Aarhus Lystbadehavn"],"GeoNames"],["Aarøsund Lystbådehavn",55.26276,9.70715,"Haderslev",["Aarosund Lystbadehavn"],"GeoNames"],["Agernæs Havn",55.19989,9.9867,"Assens",["Agernaes Havn"],"GeoNames"],["Agersø Havn",55.21667,11.2,"Slagelse",["Agerso Havn"],"GeoNames"],["Anholt Havn",56.71667,11.51667,"Norddjurs",[],"GeoNames"],["Arnager Bådehavn",55.05092,14.78073,"Bornholm",["Arnager Badehavn","Arnager Havn"],"GeoNames"],["Assens Havn",55.27044,9.88684,"Assens",[],"GeoNames"],["Aså Havn",57.14444,10.42482,"Brønderslev",["Asa Havn","Asaa Havn"],"GeoNames"],["Ballen Havn",55.81667,10.65,"Samsø",["Ballon Havn"],"GeoNames"],["Ballen Havn",55.04162,10.47297,"Svendborg",[],"GeoNames"],["Bogense Marina",55.56541,10.07957,"Nordfyns",[],"GeoNames"],["Bogø Havn",54.91233,12.05112,"Vordingborg",["Bogo Havn","Lindebro"],"GeoNames"],["Bojden Port",55.10423,10.08389,"Faaborg-Midtfyn",["Bojden Ferry Port","Bojden Harbour"],"GeoNames"],["Bornholm Port",55.09871,14.69049,"Bornholm",["Bornholm  Harbour","Bornholm Ferry Port"],"GeoNames"],["Bregnør Fiskerihavn",55.48333,10.6,"Kerteminde",["Bregnor Fiskerihavn","Bregnor Havn","Bregnör Havn"],"GeoNames"],["Brejning Marina",55.67417,9.69076,"Vejle",[],"GeoNames"],["Brøndby Harbour",55.60946,12.44279,"Brøndby",["Brondby Harbour"],"GeoNames"],["Bågø Fiskerihavn",55.29664,9.8041,"Assens",["Bago Fiskerihavn","Baago Havn","Baagø Havn"],"GeoNames"],["Bøgeskov Yachtharbour",55.36936,12.41558,"Stevns",["Bogeskov Yachtharbour"],"GeoNames"],["Bønnerup Fiskerihavn",56.53333,10.71667,"Norddjurs",["Bonnerup Fiskerihavn"],"GeoNames"],["Bønnerup Lystbådehavn",56.53133,10.71111,"Norddjurs",["Bonnerup Lystbadehavn"],"GeoNames"],["Copenhagen Port",55.68279,12.59364,"København",["Copenhagen Ferry Port","Copenhagen Harbour"],"GeoNames"],["Dageløkke Havn",55.06291,10.86293,"Langeland",["Dagelokke Havn"],"GeoNames"],["Dania Havn",56.68681,10.06491,"Mariagerfjord",[],"GeoNames"],["Dragør Havn",55.59348,12.67625,"Dragør",["Dragor Havn"],"GeoNames"],["Dyreborg Fiskerihavn",55.06667,10.21667,"Faaborg-Midtfyn",[],"GeoNames"],["Ebeltoft Ferry Harbour",56.15331,10.66644,"Syddjurs",[],"GeoNames"],["Ebeltoft Skudehavn",56.19108,10.66803,"Syddjurs",[],"GeoNames"],["Egense Marina",56.98269,10.30543,"Ålborg",[],"GeoNames"],["Egå Marina",56.20919,10.2893,"Aarhus",["Ega Marina"],"GeoNames"],["Ejby Harbour",55.69568,11.83738,"Lejre",[],"GeoNames"],["Endelave Havn",55.76667,10.28333,"Horsens",[],"GeoNames"],["Enstedværket Havn",55.01667,9.43333,"Aabenraa",["Enstedvaerket Havn"],"GeoNames"],["Errindlev Havn",54.64556,11.55011,"Lolland",[],"GeoNames"],["Esbjerg Ferry Terminal",55.4603,8.43843,"Esbjerg",[],"GeoNames"],["Esbjerg Port",55.46149,8.44056,"Esbjerg",["Esbjerg Ferry Port","Esbjerg Harbour"],"GeoNames"],["Faldsled Harbour",55.15274,10.14484,"Faaborg-Midtfyn",[],"GeoNames"],["Feggesund Bådehavn",56.96667,8.91667,"Morsø",["Feggesund Badehavn","Feggesund Baadehavn"],"GeoNames"],["Fejø Havn",54.94432,11.43595,"Lolland",["Fejo Havn","Dybets Havn","Dybvig Havn"],"GeoNames"],["Femø Havn",54.9721,11.51369,"Lolland",["Femo Havn","Faemo havn","Fæmø havn"],"GeoNames"],["Fiskerihavn",55.56667,9.75833,"Fredericia",[],"GeoNames"],["Fjællebroen Havn",55.05,10.38333,"Svendborg",["Fjaellebroen Havn"],"GeoNames"],["Fredericia Lystbådehavn",55.55451,9.72814,"Fredericia",["Fredericia Lystbadehavn"],"GeoNames"],["Frederikshavn Marina",57.42561,10.5304,"",[],"GeoNames"],["Frederikshavn Port",57.436,10.54543,"Frederikshavn",["Frederikshavn Ferry Port","Frederikshavn Harbour"],"GeoNames"],["Frederikssund Lystbådehavn",55.826667,12.06,"Frederikssund",["Frederikssund Havn"],"Frihavnsordningen 2024"],["Frederiksvaerk Port",55.96161,12.01302,"Halsnæs",[],"GeoNames"],["Frederiksværk Marina",55.96597,11.99965,"Halsnæs",["Frederiksvaerk Marina"],"GeoNames"],["Fur Fiskerihavn",56.81667,8.98333,"Skive",[],"GeoNames"],["Fur Havn",56.80342,9.02132,"Skive",[],"GeoNames"],["Fynshav Port",54.9914,9.98452,"Sønderborg",["Fynshav Ferry Port","Fynshav Harbour"],"GeoNames"],["Fåborg Havn",55.09399,10.2393,"Faaborg-Midtfyn",["Faborg Havn"],"GeoNames"],["Gamle Havn",55.50829,9.72584,"Middelfart",[],"GeoNames"],["Gammel Havn",55.56667,9.76667,"Fredericia",[],"GeoNames"],["Gammelhavn",55.03333,9.43333,"Aabenraa",[],"GeoNames"],["Gedser Port",54.57359,11.92798,"Guldborgsund",["Gedser Ferry Port","Gedser Harbour"],"GeoNames"],["Glyngøre Havn",56.76667,8.86667,"Skive",["Glyngore Havn"],"GeoNames"],["Grenaa Marina",56.40545,10.92436,"Norddjurs",[],"GeoNames"],["Grenaa Port",56.40855,10.9244,"Norddjurs",["Grenaa Ferry Port","Grenaa Harbour"],"GeoNames"],["Grenå Havn",56.41667,10.93333,"Norddjurs",["Grena Havn","Grenaa Havn"],"GeoNames"],["Gronlandshaven",57.04754,10.05608,"Ålborg",[],"GeoNames"],["Gråsten Havn",54.91667,9.6,"Sønderborg",["Grasten Havn","Graasten Havn"],"GeoNames"],["Gudhjem Havn",55.21356,14.9712,"Bornholm",["Gudhjem Sydlige Havn"],"GeoNames"],["Hadsund Fiskerihavn",56.71699,10.12579,"Mariagerfjord",[],"GeoNames"],["Hadsund lystbådhavn",56.70972,10.10595,"Mariagerfjord",["Hadsund lystbadhavn"],"GeoNames"],["Hadsund trafikhavn",56.71358,10.11403,"Mariagerfjord",[],"GeoNames"],["Hals Havn",56.99071,10.30801,"Ålborg",[],"GeoNames"],["Halsskov Færgehavn",55.35,11.11667,"Slagelse",["Halsskov Faergehavn"],"GeoNames"],["Hammer Havn",55.27766,14.75595,"Bornholm",["Hammerhavnen"],"GeoNames"],["Hansens Havn",55.50833,9.74167,"Middelfart",[],"GeoNames"],["Hanstholm Havn",57.11667,8.6,"Thisted",["Projekteret Havn"],"GeoNames"],["Hasle Havn",55.18751,14.70134,"Bornholm",["Haslehavnen"],"GeoNames"],["Havnebyen",55.96667,11.36667,"Odsherred",["Odden Havn"],"GeoNames"],["Hejlsminde havn",55.36133,9.60059,"Kolding",[],"GeoNames"],["Hellerup Lystbådehavn",55.73204,12.58177,"Gentofte",["Hellerup Lystbadehavn","Hellerup Lystbaadehavn"],"GeoNames"],["Helsingor Port",56.03303,12.61425,"Helsingør",["Helsingor Ferry Port","Helsingor Harbour"],"GeoNames"],["Helsingør Nordhavn",56.04323,12.61595,"Helsingør",["Helsingor Nordhavn","Nordhavn"],"GeoNames"],["Helsingør North Harbor",56.04182,12.61355,"Helsingør",["Helsingor North Harbor"],"GeoNames"],["Helsingør Statshavn",56.03333,12.61667,"Helsingør",["Helsingor Statshavn"],"GeoNames"],["Hirsholm Havn",57.48333,10.61667,"Frederikshavn",[],"GeoNames"],["Hirtshals Port",57.59006,9.97842,"Hjørring",["Hirtshals Ferry Port","Hirtshals Harbour"],"GeoNames"],["Hjarbæk Havn",56.53333,9.31667,"Viborg",["Hjarbaek Havn"],"GeoNames"],["Holbæk Bådelaug",55.720695,11.72322,"Holbæk",[],"Frihavne.dk"],["Holbæk Marina",55.723333,11.76,"Holbæk",["Holbaek Marina"],"GeoNames / Frihavne.dk"],["Holstebro-Struer Havn",56.49567,8.59105,"Struer",["Struer Harbour"],"GeoNames"],["Hornbæk Havn",56.09392,12.45725,"Helsingør",["Hornbaek Havn"],"GeoNames"],["Horsens Harbour",55.85695,9.87422,"Horsens",[],"GeoNames"],["Hou Marina",57.0567,10.37618,"Ålborg",[],"GeoNames"],["Hov Havn",55.91667,10.26667,"Odder",[],"GeoNames"],["Hundested Færgehavn",55.96563,11.84451,"Halsnæs",["Hundested Ferry Port","Hundested Faergehavn"],"GeoNames"],["Hundested Havn",55.965,11.845,"Halsnæs",["Hundested","Hundested Lystbådehavn"],"Havneguide.dk"],["Hundige Havn",55.59336,12.35421,"Greve",[],"GeoNames"],["Hvalpsund Fiskerihavn",56.70105,9.19328,"Vesthimmerland",[],"GeoNames"],["Hvalpsund Færgehavn",56.70069,9.19221,"Vesthimmerland",["Hvalpsund Faergehavn"],"GeoNames"],["Hvide Sande Bådehavn",56.0,8.11667,"Ringkøbing-Skjern",["Hvide Sande Badehavn","Hvide Sande Baadehavn","Hvide Sande Fiskerihavn"],"GeoNames"],["Hvidovre Lystbådehavn",55.62567,12.5009,"Hvidovre",["Hvidovre Lystbadehavn"],"GeoNames"],["Hårbølle Fiskerihavn",54.89018,12.1323,"Guldborgsund",["Harbolle Fiskerihavn"],"GeoNames"],["Højer Havn",54.95,8.68333,"Tønder",["Hojer Havn"],"GeoNames"],["Høllet",56.6663,9.95344,"Mariagerfjord",["Hollet"],"GeoNames"],["Hørby Lystbådehavn",55.734,11.707333,"Holbæk",["Hørby Havn","Hørby Bådelaug"],"Dansk Fyrliste 2022"],["Inderhavnen",55.67277,12.58312,"København",["Havnen","Inderhavn","Inre Hamnen"],"GeoNames"],["Jegindø Fiskerihavn",56.65,8.63333,"Struer",["Jegindo Fiskerihavn"],"GeoNames"],["Juelsminde Harbour",55.71531,10.01588,"Hedensted",[],"GeoNames"],["Jyllinge Lystbådehavn",55.745,12.096667,"Roskilde",["Jyllinge Havn","Jyllinge"],"Frihavne.dk"],["Kalundborg Port",55.67793,11.08542,"Kalundborg",["Kalundborg Ferry Port","Kalundborg Harbour"],"GeoNames"],["Kalvehave Havn",55.0,12.16667,"Vordingborg",[],"GeoNames"],["Kaløvig Boat Harbour",56.2438,10.34187,"Aarhus",["Kalovig Boat Harbour"],"GeoNames"],["Karrebæksminde Inderhavn",55.178333,11.65465,"Næstved",["Karrebæksminde Inderhavnen","Karrabæksminde Inderhavn","Karrebæksminde","Karrebæksminde Havn","Karrabæksminde","Karrabæksminde Havn"],"BoatView"],["Karrebæksminde Yderhavn",55.176117,11.646,"Næstved",["Karrebæksminde Yderhavnen","Karrabæksminde Yderhavn","Karrebæksminde","Karrebæksminde Havn","Karrabæksminde","Karrabæksminde Havn"],"BoatView"],["Kastelshavn",55.56667,9.76667,"Fredericia",[],"GeoNames"],["Kastrup Lystbådehavn",55.64308,12.65076,"",["Kastrup Lystbadehavn"],"GeoNames"],["Kerteminde Havn og Marina",55.451667,10.668333,"Kerteminde",["Kerteminde Marina","Kerteminde Havn","Kerteminde"],"Marinaguide.dk"],["Kirkehavn",55.17213,11.15964,"Slagelse",["Omo Havn","Omø Havn"],"GeoNames"],["Koge Port",55.45639,12.19393,"Køge",["Koge Ferry Port","Koge Harbour"],"GeoNames"],["Kolby Kas Port",55.79622,10.52998,"Samsø",["Kolby Kas Ferry Port","Kolby Kas Harbour"],"GeoNames"],["Kongebro Lystbådehavn",55.51167,9.7114,"Middelfart",["Kongebro Lystbadehavn","Kongebro Lystbaadehavn"],"GeoNames"],["Kongsdal havn",56.68399,10.07253,"Mariagerfjord",[],"GeoNames"],["Korsør Havn",55.335,11.13898,"Slagelse",["Korsor Havn"],"GeoNames"],["Kramnitse Gab",54.706,11.24944,"Lolland",[],"GeoNames"],["Krik Havn",56.76667,8.26667,"Thisted",["Lossebro"],"GeoNames"],["Kulhus Havn",55.93333,11.91667,"Frederikssund",[],"GeoNames"],["Kulhuse Færgehavn",55.93732,11.90525,"Frederikssund",["Kulhuse Ferry Port","Kulhuse Faergehavn"],"GeoNames"],["Kulhuse Havn",55.93663,11.90652,"Frederikssund",["Kulhuse Port"],"GeoNames"],["Kyndbyværkets Havn",55.81151,11.87652,"Frederikssund",["Kyndbyvaerkets Havn","Isefjordsvaerkets Havn","Isefjordsværkets Havn","Kyndby Havn"],"GeoNames"],["Køge Marina",55.47029,12.19487,"Køge",["Koge Marina"],"GeoNames"],["Langø Havn",54.81667,11.01667,"Lolland",["Lango Havn"],"GeoNames"],["Langør",55.91667,10.65,"Samsø",["Langor","Langor Havn","Langør Havn"],"GeoNames"],["Lindø Havn",55.46667,10.5334,"Kerteminde",["Lindo Havn"],"GeoNames"],["Livø Havn",56.88333,9.1,"Vesthimmerland",["Livo Havn"],"GeoNames"],["Lundeborg Havn",55.13942,10.78561,"Svendborg",[],"GeoNames"],["Lynæs Havn",55.94271,11.86614,"Halsnæs",["Lynæs Port","Lynaes Port","Lynaes Havn"],"GeoNames"],["Margretheholms Havn",55.68796,12.6178,"København",[],"GeoNames"],["Marina Minde",54.89816,9.61887,"Sønderborg",[],"GeoNames"],["Marselisborg Marina",56.13871,10.21523,"Aarhus",[],"GeoNames"],["Mommark Færgehavn",54.93333,10.05,"Sønderborg",["Mommark Faergehavn","Mummark Ferry Harbour"],"GeoNames"],["Mommark Marina",54.93242,10.04335,"Sønderborg",[],"GeoNames"],["Mosede Fiskerihavn",55.56667,12.28333,"Greve",[],"GeoNames"],["Mullerup Havn",55.49347,11.17424,"Kalundborg",[],"GeoNames"],["Nappedam Harbour",56.27714,10.49523,"Syddjurs",[],"GeoNames"],["Nivå Havn",55.93923,12.52682,"Fredensborg",["Niva Havn"],"GeoNames"],["Nordhavnen",55.70882,12.60751,"København",[],"GeoNames"],["Nordhavnen",55.71145,12.60574,"København",[],"GeoNames"],["Nordre Arbejdshavn",56.71667,8.25,"Thisted",[],"GeoNames"],["Norsminde Harbour",56.0228,10.26338,"Odder",[],"GeoNames"],["Norsminde Havn",56.01667,10.26667,"",[],"GeoNames"],["Ny Havn",55.50833,9.73333,"Middelfart",[],"GeoNames"],["Nyhavn",55.05,9.43333,"Aabenraa",[],"GeoNames"],["Nykøbing Sj Lystbådehavn",55.91345,11.67675,"Odsherred",["Nykøbing Sj","Nykøbing Sjælland Lystbådehavn","Nykøbing Sjælland Havn","Nykøbing Sj Havn"],"Boat Almanac"],["Nyord Havn",55.03843,12.19367,"Vordingborg",[],"GeoNames"],["Nørre-Kås Bådehavn",55.1045,14.6928,"Bornholm",["Norre-Kas Badehavn","Norre-Kaas","Norre-Kaas Baadehavn","Nørre-Kaas","Nørre-Kaas Baadehavn"],"GeoNames"],["Odden Færgehavn",55.97316,11.2994,"",["Odden Faergehavn"],"GeoNames"],["Oddesund Nordlige Havn",56.58333,8.55,"Struer",[],"GeoNames"],["Ommel-Kragnæs Havn",54.86667,10.48333,"Ærø",["Ommel-Kragnaes Havn"],"GeoNames"],["Orehoved Havn",54.95736,11.85511,"Guldborgsund",[],"GeoNames"],["Orø Havn",55.755,11.8,"Holbæk",["Brønde Havn","Orø","Orø Bådelaug"],"Havneguide.dk"],["Petersværft Havn",54.96951,12.07586,"Vordingborg",["Petersvaerft Havn"],"GeoNames"],["Port of Skagen",57.43,10.355,"Frederikshavn",[],"GeoNames"],["Prøvestenshavn",55.67804,12.63783,"København",["Provestenshavn"],"GeoNames"],["Reersø Fiskerihavn",55.51667,11.13333,"Kalundborg",["Reerso Fiskerihavn"],"GeoNames"],["Ringkøbing Havn",56.08333,8.23333,"Ringkøbing-Skjern",["Ringkobing Havn"],"GeoNames"],["Rodby Faerge Port",54.65708,11.35767,"Lolland",["Rodby Faerge Ferry Port","Rodby Faerge Harbour"],"GeoNames"],["Rungsted Havn",55.88439,12.54609,"Hørsholm",[],"GeoNames"],["Rødvig Harbour",55.25317,12.37498,"Stevns",["Rodvig Harbour"],"GeoNames"],["Rømø Havn",55.08672,8.56749,"Tønder",["Romo Havn"],"GeoNames"],["Rønnerhavnen",57.46441,10.53715,"",["Ronnerhavnen"],"GeoNames"],["Rørvig Havn",55.94511,11.76606,"Odsherred",["Rorvig Havn"],"GeoNames"],["Røsnæs Fiskerihavn",55.75,10.95,"Kalundborg",["Rosnaes Fiskerihavn"],"GeoNames"],["Saelvig Port",55.86328,10.54962,"Samsø",["Saelvig Ferry Port","Saelvig Harbour"],"GeoNames"],["Saltholm Havn",55.66696,12.74307,"Tårnby",[],"GeoNames"],["Sandvig Havn",55.0605,12.12363,"Vordingborg",[],"GeoNames"],["Sejerø Havn",55.88333,11.13333,"Kalundborg",["Sejero Havn","Sejro Havn","Sejrö Havn"],"GeoNames"],["Skovballe Havn",54.96591,10.5428,"Svendborg",[],"GeoNames"],["Skovshoved Havn",55.76066,12.60093,"Gentofte",[],"GeoNames"],["Skærbæk Fiskerihavn",55.51232,9.62896,"Fredericia",["Skaerbaek Fiskerihavn"],"GeoNames"],["Skærbæk marina",55.51345,9.62771,"Fredericia",["Skaerbaek marina"],"GeoNames"],["Skærbækværket",55.51108,9.61325,"Fredericia",["Skaerbaekvaerket"],"GeoNames"],["Sletten Havn",55.95374,12.5357,"Fredensborg",[],"GeoNames"],["Snaptun Fiskerihavn",55.81667,10.05,"Hedensted",[],"GeoNames"],["Snekkersten Havn",56.00836,12.58844,"Helsingør",[],"GeoNames"],["Spodsbjerg Havn",54.93333,10.83333,"Langeland",["Spodsbjaerg Havn","Spodsbjærg Havn"],"GeoNames"],["Spodsbjerg Port",54.93455,10.83286,"Langeland",["Spodsbjerg Ferry Port","Spodsbjerg Harbour"],"GeoNames"],["Stinesminde Havn",56.67114,9.97109,"Mariagerfjord",[],"GeoNames"],["Strandby Bådehavn",57.49406,10.50722,"Frederikshavn",["Strandby Badehavn","Strandby Baadehavn"],"GeoNames"],["Strandby Lystbådehavn",57.49145,10.50413,"Frederikshavn",["Strandby Lystbadehavn"],"GeoNames"],["Strib Havn",55.5387,9.76322,"Middelfart",[],"GeoNames"],["Strynø Bådehavn",54.90345,10.62728,"Langeland",["Stryno Badehavn","Stryno Baadehavn","Strynø Baadehavn"],"GeoNames"],["Sundby Sejlforenings Havn",55.66667,12.63333,"København",[],"GeoNames"],["Sundsøre Færgehavn",56.7086,9.17496,"Skive",["Sundsore Faergehavn"],"GeoNames"],["Svaneke havn",55.13611,15.14458,"Bornholm",[],"GeoNames"],["Svanemøllehavnen",55.71797,12.58913,"København",["Svanemollehavnen"],"GeoNames"],["Sydhavn",55.03333,9.43333,"Aabenraa",[],"GeoNames"],["Sydhavnen",55.64783,12.53566,"København",["Sonderhavn","Sønderhavn"],"GeoNames"],["Sæby Havn",57.33391,10.53091,"Frederikshavn",["Saeby Havn"],"GeoNames"],["Søfronten Lystbådehavn",55.1772,11.642067,"Næstved",["Søfronten Marina","Karrebæksminde Søfronten","Karrebæksminde","Karrebæksminde Havn","Karrabæksminde","Karrabæksminde Havn"],"Waterway Guide"],["Sølager Ferry Port",55.94441,11.90243,"Halsnæs",["Solager Ferry Port","Solager Faerge","Sølager Færge"],"GeoNames"],["Sønderballe Strand Lystbådehavn",55.12983,9.48154,"Haderslev",["Sonderballe Strand Lystbadehavn"],"GeoNames"],["Søndre Arbejdshavn",56.684,8.22618,"Lemvig",["Sondre Arbejdshavn"],"GeoNames"],["Søndre Frihavn",55.70508,12.60137,"København",["Sondre Frihavn","Freeport of Copenhagen","Kobenhavns Frihavn","Københavns Frihavn"],"GeoNames"],["Tars Port",54.93497,10.83229,"Langeland",["Tars Ferry Port","Tars Harbour"],"GeoNames"],["Teglkås Bådehavn",55.22263,14.71152,"Bornholm",["Teglkas Badehavn","Teglkaas Baadehavn"],"GeoNames"],["Thorsminde Fiskerihavn",56.37153,8.1207,"Holstebro",[],"GeoNames"],["Thyborøn Havn",56.69998,8.224,"Lemvig",["Thyboron Havn","Tyboron Havn","Tyborön Havn"],"GeoNames"],["Torsminde Slusehavn",56.36667,8.11667,"Holstebro",["Thorsminde Sluse","Thorsminde Slusehavn"],"GeoNames"],["Tuborg Havn",55.72605,12.58548,"Gentofte",[],"GeoNames"],["Tunø Havn",55.95,10.45,"Odder",["Tuno Havn"],"GeoNames"],["Tårs Fiskerihavn",54.88333,11.03333,"Lolland",["Tars Fiskerihavn","Taars Fiskerihavn"],"GeoNames"],["Udbyhøj Fiskerihavn",56.61667,10.31667,"Randers",["Udbyhoj Fiskerihavn"],"GeoNames"],["Urne Fiskerihavn",54.95,11.28333,"Lolland",[],"GeoNames"],["Varbjerg Havn",55.51665,9.9522,"Middelfart",[],"GeoNames"],["Vedbæk Fiskerihavn",55.85,12.56667,"Rudersdal",["Vedbaek Fiskerihavn","Vedbaek Havn","Vedbæk Havn"],"GeoNames"],["Venø Fiskerihavn",56.55,8.61667,"Struer",["Veno Fiskerihavn"],"GeoNames"],["Vesterby Havn",54.93569,11.37251,"Lolland",[],"GeoNames"],["Vesthavn",55.56667,9.75,"Fredericia",[],"GeoNames"],["Vive havn",56.69884,10.04422,"Mariagerfjord",[],"GeoNames"],["Voerså Havn",57.20369,10.49448,"Frederikshavn",["Voersa Havn"],"GeoNames"],["Vordingborg Nordhavn",55.00439,11.91496,"Vordingborg",["Vordingborg Havn"],"GeoNames"],["Vordingborg Sydhavn",55.0,11.88333,"Vordingborg",[],"GeoNames"],["Wedellsborg Bådehavn",55.35,9.81667,"Middelfart",["Wedellsborg Badehavn","Wedellsborg Baadehavn"],"GeoNames"],["Yderhavnen",55.69457,12.60421,"København",["Yderhavn"],"GeoNames"],["Ålbæk Havn",57.59199,10.43027,"Frederikshavn",["Albaek Havn","Aalbaek Havn","Aalbæk Havn"],"GeoNames"],["Århus",56.15084,10.24006,"",["Arhus"],"GeoNames"],["Årsdale Havn",55.10781,15.14643,"Bornholm",["Arsdale Havn","Aarsdale Havn"],"GeoNames"],["Øster-Hurup Fiskerihavn",56.80525,10.28173,"Mariagerfjord",["Oster-Hurup Fiskerihavn"],"GeoNames"],["Roskilde Marina",55.65216667,12.07616667,"Roskilde",["Roskilde Havn","Roskilde Lystbådehavn","Roskilde"],"hafen.guide (Roskilde Havn)"],["Holbæk Havn",55.72,11.70833,"Holbæk",["Holbæk Gl. Havn","Holbæk Gl Havn","Holbæk gamle havn"],"Havneguide.dk"]];
 function norm(s){
  return String(s??'').trim().toLocaleLowerCase('da-DK').replace(/æ/g,'ae').replace(/ø/g,'oe').replace(/å/g,'aa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 }
 function stem(s){
  return norm(s).replace(/\b(lystbaadehavn|lystbaadehavnen|fiskerihavn|faergehavn|baadehavn|baadelaug|marina|harbour|haven|port|havn|havnen)\b/g,' ').replace(/\s+/g,' ').trim();
 }
 // Isefjord search tag: the original register entries retain their stable IDs.
 const isefjordBaseIds=new Set([33,85,86,92,93,102,123,124,125,126,133,150,157,168,197,227]);
 // Existing custom waypoints/harbours may lack an area label in older backups.
 // Use a conservative approximate coastal outline solely as a search aid, not for navigation or warnings.
 const isefjordOutline=[[11.735,55.98],[11.855,55.98],[11.919,55.947],[11.925,55.932],[11.916,55.899],[11.903,55.853],[11.889,55.808],[11.882,55.762],[11.866,55.70],[11.815,55.639],[11.75,55.635],[11.71,55.675],[11.665,55.705],[11.66,55.751],[11.60,55.789],[11.56,55.854],[11.60,55.89],[11.67,55.93],[11.715,55.954]];
 function isIsefjordRegisterPlace(id,name,area,lat,lon){
  if(isefjordBaseIds.has(Number(id))&&/^\d+$/.test(String(id)))return true;
  if(!String(id).startsWith('custom-'))return false;
  const text=norm(name+' '+area);
  if(/\b(isefjord(?:en)?|holbaek fjord|lammefjord(?:en)?)\b/.test(text))return true;
  if(/\broskilde fjord\b/.test(text))return false;
  if(!Number.isFinite(lat)||!Number.isFinite(lon))return false;
  let inside=false;
  for(let i=0,j=isefjordOutline.length-1;i<isefjordOutline.length;j=i++){
   const [xi,yi]=isefjordOutline[i],[xj,yj]=isefjordOutline[j];
   if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)inside=!inside;
  }
  return inside;
 }
 function withIsefjordAlias(aliases,id,name,area,lat,lon){
  const values=[...new Set(aliases.map(a=>a.trim()).filter(Boolean))];
  if(!isIsefjordRegisterPlace(id,name,area,lat,lon))return values;
  return [...values.filter(a=>norm(a)!=='isefjord'),'Isefjord'];
 }
 const counts=new Map(),areaCounts=new Map();
 for(const x of raw){const k=norm(x[0]),a=k+'|'+norm(x[3]);counts.set(k,(counts.get(k)??0)+1);areaCounts.set(a,(areaCounts.get(a)??0)+1);}
 const baseRecords=raw.map((r,i)=>{
  const [name,lat,lon,area,originalAliases,source]=r,aliases=withIsefjordAlias(originalAliases,i,name,area,lat,lon);
  const legacyLabel=counts.get(norm(name))>1?name+' · '+(area||'')+(areaCounts.get(norm(name)+'|'+norm(area))>1||!area?' ('+lat.toFixed(4)+'° N, '+lon.toFixed(4)+'° Ø)':''):name;
  const label=displayPlaceCoordinates(legacyLabel,{lat,lon},'dmm');
  return {id:i,name,label,legacyLabel,lat,lon,area,aliases,source,placeType:'harbour',keys:[...new Set([name,...aliases].map(norm))],stems:[...new Set([name,...aliases].map(stem).filter(Boolean))]};
 });
 const records=[...baseRecords];let changes=[],all=[...baseRecords];
 function cleanChanges(input){
  if(!Array.isArray(input)||input.length>3000)throw Error('Ugyldige havneændringer.');
  const used=new Set(),baseIds=new Set(baseRecords.map(r=>String(r.id)));
  return input.map(c=>{
   if(!c||typeof c!=='object'||typeof c.id!=='string'||used.has(c.id)||(!baseIds.has(c.id)&&!/^custom-[a-zA-Z0-9-]{1,80}$/.test(c.id)))throw Error('Ugyldigt havne-ID.');used.add(c.id);
   const name=typeof c.name==='string'?c.name.trim():'',area=typeof c.area==='string'?c.area.trim():'';
   if(!name||name.length>160||area.length>120||!Array.isArray(c.aliases)||c.aliases.length>31||c.aliases.length===31&&!c.aliases.some(a=>norm(a)==='isefjord')||c.aliases.some(a=>typeof a!=='string'||a.length>120))throw Error('Kontrollér havnens navn, område og alternative navne.');
   const pos=c.lat==null&&c.lon==null&&c.id.startsWith('custom-')?{lat:null,lon:null}:GraceLog.cleanHarbourPosition({lat:c.lat,lon:c.lon});
   const types=['unknown','harbour','anchorage','waypoint','other'];
   if(c.placeType!==undefined&&!types.includes(c.placeType))throw Error('Ugyldig stedtype.');
   return {id:c.id,name,area,aliases:withIsefjordAlias(c.aliases,c.id,name,area,pos.lat,pos.lon),...pos,deleted:c.deleted===true,...(c.placeType!==undefined?{placeType:c.placeType}:{})};
  });
 }
 // Identical custom places sometimes have independent IDs after an import or
 // offline sync. Only group the same name at the same displayed DMM position;
 // conflicting nonempty areas or types are kept separate. Raw records survive.
 function duplicatePlaceGroups(items){
  const groups=new Map();
  for(const p of items){
   if(!String(p.id).startsWith('custom-')||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))continue;
   const key=JSON.stringify([GraceLog.nameKey(p.name),Math.round(p.lat*60000),Math.round(p.lon*60000),!!p.deleted]);
   const list=groups.get(key)??[];list.push(p);groups.set(key,list);
  }
  for(const group of groups.values()){
   if(group.length<2)continue;
   const areas=new Set(group.map(p=>norm(p.area)).filter(Boolean)),types=new Set(group.map(p=>p.placeType).filter(t=>t&&t!=='unknown'));
   if(areas.size>1||types.size>1)continue;
   const aliases=[...new Set(group.flatMap(p=>p.aliases))];if(aliases.length>30)continue;
   group.sort((a,b)=>Number(!!b.area)-Number(!!a.area)||Number(b.placeType!=='unknown')-Number(a.placeType!=='unknown')||b.aliases.length-a.aliases.length||String(a.id).localeCompare(String(b.id)));
   const [primary,...duplicates]=group;
   primary.aliases=aliases;primary.placeType=[...types][0]??primary.placeType;
   primary.duplicateIds=duplicates.map(p=>p.id);
   for(const p of duplicates)p.duplicateOf=primary.id;
   primary.keys=[...new Set(group.flatMap(p=>[p.name,p.label,p.legacyLabel,...p.keys]).map(norm))];
   primary.stems=[...new Set(group.flatMap(p=>p.stems))];
  }
 }
 function applyChanges(input){
  const next=cleanChanges(input),by=new Map(next.map(c=>[c.id,c]));
  const edited=(c,b)=>{const aliases=[...new Set([...c.aliases,...(b?[b.name,b.label,b.legacyLabel,...b.aliases]:[])])];return {...c,id:b?b.id:c.id,placeType:c.placeType??b?.placeType??'unknown',aliases:c.aliases,source:b?'Tilpasset register':'Egen havn',edited:true,keys:[...new Set([c.name,...aliases].map(norm))],stems:[...new Set([c.name,...aliases].map(stem).filter(Boolean))]};};
  const items=[...baseRecords.map(b=>by.has(String(b.id))?edited(by.get(String(b.id)),b):{...b}),...next.filter(c=>c.id.startsWith('custom-')).map(c=>edited(c,null))];
  const visible=items.filter(r=>!r.deleted),byName=new Map();
  for(const r of visible){
   const key=norm(r.name),group=byName.get(key)??{count:0,edited:false};
   group.count++;group.edited ||= !!r.edited;byName.set(key,group);
  }
  for(const r of items){
   const group=byName.get(norm(r.name));
   if(!r.edited&&!group?.edited)continue;
   const descriptor=[r.area,Number.isFinite(r.lat)?portCoordinatesText(r,false,'dmm'):''].filter(Boolean).join(' · ');
   r.legacyLabel=group?.count>1&&descriptor?r.name+' · '+descriptor:r.name;
   r.label=displayPlaceCoordinates(r.legacyLabel,Number.isFinite(r.lat)?r:null,'dmm');
  }
  duplicatePlaceGroups(items);
  // Preserve old labels (including coordinate/area suffixes) for trip matching,
  // but do not show redundant descriptors when just one real place remains.
  for(const p of items.filter(r=>r.duplicateIds?.length)){
   if(!items.some(r=>r!==p&&!r.deleted&&!r.duplicateOf&&norm(r.name)===norm(p.name))){
    p.keys=[...new Set([...p.keys,norm(p.label),norm(p.legacyLabel)])];
    p.label=p.legacyLabel=p.name;
   }
  }
  changes=next;all=items;records.splice(0,records.length,...visible.filter(p=>!p.duplicateOf));
 }
 function getChanges(){return JSON.parse(JSON.stringify(changes));}
 function allRecords(){return all;}
 function displayedRecords(){return all.filter(p=>!p.duplicateOf);}
 function canonicalRecord(id){const p=all.find(p=>String(p.id)===String(id));return p?.duplicateOf?all.find(r=>r.id===p.duplicateOf):p;}
 // Explicit operations on the one displayed place also apply to its grouped
 // copies, so hidden/edited copies do not reappear. Do not remove either ID.
 function synchronizeDuplicateEdit(next,selected){
  const primary=canonicalRecord(selected);
  if(!primary?.duplicateIds?.length)return next;
  const edited=next.find(p=>p.id===String(primary.id));if(!edited)return next;
  return next.map(p=>primary.duplicateIds.includes(p.id)?{...edited,id:p.id}:p);
 }
 function isHidden(q){const n=norm(q);return !!n&&!resolve(q)&&all.some(r=>r.deleted&&(norm(r.label)===n||norm(r.legacyLabel)===n||r.keys.includes(n)));}
 function matches(q){
  const n=norm(q);if(!n)return [];
  const exact=records.filter(r=>norm(r.label)===n||norm(r.legacyLabel)===n);
  if(exact.length===1)return exact;
  const names=records.filter(r=>r.keys.includes(n));
  if(names.length)return names;
  // A short name such as Rørvig may resolve only if unambiguous.
  const short=stem(n);
  return short?records.filter(r=>r.stems.includes(short)):[];
 }
 function resolve(q){const found=matches(q);return found.length===1?found[0]:null;}
 function suggest(q){
  const n=norm(q);if(n.length<2)return [];
  const m=matches(q);if(m.length)return m;
  return records.filter(r=>GraceLog.matchesSearch([r.name,r.area,r.label,...r.aliases].join(' '),n,norm)).sort((a,b)=>Number(!a.keys.some(k=>k.startsWith(n)))-Number(!b.keys.some(k=>k.startsWith(n)))||a.name.localeCompare(b.name,'da-DK')).slice(0,8);
 }
 function same(a,b){
  if(!norm(a)||!norm(b))return false;
  if(norm(a)===norm(b))return true;
  const x=resolve(a),y=resolve(b);return !!x&&!!y&&x.id===y.id;
 }
 function position(q){const p=resolve(q);return Number.isFinite(p?.lat)&&Number.isFinite(p?.lon)?{lat:p.lat,lon:p.lon}:null;}
 function nearby(pos,extra=[],includeRegister=true){
  const all=includeRegister?[...extra,...records]:extra;
  const seen=new Set(),out=[];
  for(const p of all){
   const key=norm(p.label);if(!key||seen.has(key)||!Number.isFinite(p.lat)||!Number.isFinite(p.lon))continue;seen.add(key);
   const distance=GraceDmi.km(pos,p);
   if(Number.isFinite(distance)&&distance<=10)out.push({...p,distance});
  }
  return out.sort((a,b)=>a.distance-b.distance).slice(0,5);
 }
 function harbourCandidates(pos,accuracy){
  if(!Number.isFinite(accuracy)||accuracy<0||accuracy>150)return [];
  return nearby(pos,records.filter(p=>p.placeType==='harbour'),false).filter(p=>p.distance+accuracy/1000<=0.5);
 }
 return {harbourCandidates,records,norm,stem,matches,resolve,suggest,same,position,nearby,cleanChanges,applyChanges,getChanges,allRecords,displayedRecords,canonicalRecord,synchronizeDuplicateEdit,isHidden};
})();
