# Drugi krog testiranja: v2 in obstoječa spletna stran

Vsak udeleženec iste vrste nalog reši na obeh sistemih:

- **S**: obstoječa spletna stran, https://www.studentska-prehrana.si
- **V**: naš prototip v2, https://edu-dbomen.github.io/kam_na_bone/

Potrebujemo 4 do 6 zunanjih študentov, ki niso sodelovali v prvem krogu. Najbolje je testirati med delavniki, od 4. do 6. januarja, ker nekateri lokali med prazniki na spletni strani nimajo menija.

## 1. Pred testiranjem

- [ ] Popravek razdalje na zemljevidu je objavljen: v filtrih nastavi 3 km, na zemljevidu mora pisati »3 km«.
- [ ] Interspar Vič in Marjetica imata na spletni strani vpisan današnji meni. Če ga eden nima, izberi drug lokal, ki ima meni na obeh sistemih, na primer UFO ali Forum.
- [ ] Doplačila lokalov iz nalog so na obeh sistemih enaka.
- [ ] Za vsakega udeleženca odpri oba sistema v novem zasebnem oknu na telefonu. Na spletni strani se ne prijavi.

## 2. Vrstni red

Zamenjujemo vrstni red sistemov in nabor nalog, da vaja in poznavanje odgovorov ne dajeta prednosti enemu sistemu. Najbolje je imeti 4 udeležence. Pri petih ali šestih razpored ni več povsem uravnotežen.

| Udeleženec | Najprej | Nato |
| --- | --- | --- |
| P7 | S, nabor A | V, nabor B |
| P8 | V, nabor A | S, nabor B |
| P9 | S, nabor B | V, nabor A |
| P10 | V, nabor B | S, nabor A |
| P11 | S, nabor A | V, nabor B |
| P12 | V, nabor A | S, nabor B |

## 3. Uvod (preberi na glas)

> Hvala, da sodeluješ. Primerjamo dve spletni strani za iskanje lokalov s študentskimi boni. Preizkušamo strani, ne tebe, zato napačnih odgovorov ni. Na vsaki strani boš rešil/-a nekaj kratkih nalog. Merili bomo čas in si delali zapiske. Rezultate bomo v poročilu uporabili brez tvojega imena. Kadarkoli lahko nehaš. Se strinjaš s sodelovanjem?

> Med reševanjem na glas povej, kaj iščeš in kaj te zmede. Ko misliš, da je naloga rešena, reci »končano«. Predstavljaj si, da si na FRI.

Pred prototipom dodaj: »V prototipu je vedno ponedeljek, 7. decembra, zato imej ta dan za današnjega.«

Ne povej, kateri sistem smo naredili mi. Če udeleženec vpraša, mu odgovori po koncu.

Zapiši še: fakulteta, kako pogosto uporablja bone, ali pozna spletno stran in ali uporablja mobilno aplikacijo.

## 4. Naloge

Nalogo preberi na glas in jo pokaži na listu. Čas začni meriti, ko udeleženec nalogo razume, in ga ustavi, ko reče »končano«. Pred vsako nalogo se vrni na začetno stran in odstrani filtre.

### Nabor A

1. **T1:** Kaj je danes na meniju restavracije Interspar Vič? Izberi jed, ki bi jo jedel/-a.
2. **T2:** Prijatelj ne je mesa. Poišči lokal z brezmesno ponudbo, ki je od FRI oddaljen največ 3 km in ima doplačilo največ 2 €. V Marijanci sta jedla že včeraj, zato gresta tokrat drugam.
3. **T3:** Sošolka ti je priporočila lokal na naslovu Tržaška cesta 25, imena pa se ne spomni. Kateri lokal je to in kolikšno je doplačilo?

### Nabor B

1. **T1:** Kaj je danes na meniju restavracije Marjetica? Izberi jed, ki bi jo jedel/-a.
2. **T2:** Prijatelj ne je mesa. Poišči lokal z brezmesno ponudbo, ki je od FRI oddaljen največ 2 km in ima doplačilo največ 3 €. V Marijanci sta jedla že včeraj, zato gresta tokrat drugam.
3. **T3:** Sošolka ti je priporočila lokal na naslovu Poljanski nasip 2, imena pa se ne spomni. Kateri lokal je to in kolikšno je doplačilo?

### Samo na prototipu (oba nabora)

4. **T4:** V lokalu, ki si ga našel/-la v prejšnji nalogi, si jedel/-a in hrana ti je bila všeč. Oddaj mu dobro mnenje in ga dodaj med priljubljene.

T4 nima primerjave s spletno stranjo, zato jo v poročilu prikaži ločeno. Če T3 na prototipu ni rešena, za T4 povej ime lokala.

### Kdaj je naloga uspešna

| Naloga | Cilj | Pravilno na V | Pravilno na S |
| --- | --- | --- | --- |
| T1 A | 15 s | pove jed z današnjega menija lokala Interspar Vič | enako |
| T1 B | 15 s | pove jed z današnjega menija lokala Marjetica | enako |
| T2 A | 40 s | Dijaški dom Vič, Lipca - Indeks, Pr' Picopeku | ti trije ali Burek Olimpija Rimska, Fast Food Ajda, Fast Food Slast, Leonard, Namaste Grab & Go, Pizzeria Šestinka, Restavracija 123 Mega center 2, Šavirma, Znanstvena kavarna Mafija, Žito Bavarski dvor |
| T2 B | 40 s | Roza Slon Vič, UFO, Študentski dom Ljubljana | ti trije ali Dijaški dom Vič, Marjetica, Znanstvena kavarna Mafija |
| T3 A | 30 s | Menza FE, 3,01 € | enako |
| T3 B | 30 s | Restavracija PF, 3,43 € | enako |
| T4 | 45 s | mnenje je oddano in lokal je med priljubljenimi | - |

Na S je pravilnih lokalov pri T2 več, ker ima prototip le 100 lokalov, razdalje pa so tam ocenjene. Za S smo upoštevali zračno razdaljo od FRI in podatke z dne 30. 12. 2026.

**Pomoč:** ko udeleženec porabi dvakratni ciljni čas in se ne premakne naprej, mu daj en namig in zapiši »s pomočjo«. Pri trikratnem ciljnem času nalogo ustavi in zapiši »neuspešno« ter porabljeni čas.

## 5. Po nalogah

- **Po vsaki nalogi (SEQ):** »Kako težka ali lahka je bila naloga?« 1 = zelo težka, 7 = zelo lahka.
- **Po vsakem sistemu (SUS):** isti vprašalnik z desetimi trditvami kot v prvem krogu (list SUS v `usability-testing.xlsx`). Izpolni se takoj po zadnji nalogi na tem sistemu.

## 6. Končni pogovor

1. Katero od obeh strani bi uporabljal/-a in zakaj?
2. Kaj te je na prvi strani najbolj zmotilo? Kaj pa na drugi?
3. Kaj bi pri prototipu popravil/-a najprej?
4. Katera informacija ti je pri izbiri lokala manjkala?
5. Bi prototip uporabljal/-a namesto tega, kar uporabljaš zdaj? Zakaj?

## 7. Zapis rezultatov

Izid: **U** = uspešno, **P** = s pomočjo, **N** = neuspešno. Vpisuj samo to, kar se je na testiranju res zgodilo. Če meritev manjka, pusti polje prazno.

### Udeleženci

| | Datum | Fakulteta | Boni na teden | Pozna stran | Uporablja aplikacijo | Telefon |
| --- | --- | --- | --- | --- | --- | --- |
| P7 | | | | | | |
| P8 | | | | | | |
| P9 | | | | | | |
| P10 | | | | | | |
| P11 | | | | | | |
| P12 | | | | | | |

### Naloge

| Udeleženec | Sistem | Nabor | Naloga | Izid | Čas (s) | SEQ | Opažanja in citati |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P7 | S | A | T1 | | | | |
| P7 | S | A | T2 | | | | |
| P7 | S | A | T3 | | | | |
| P7 | V | B | T1 | | | | |
| P7 | V | B | T2 | | | | |
| P7 | V | B | T3 | | | | |
| P7 | V | B | T4 | | | | |
| P8 | V | A | T1 | | | | |
| P8 | V | A | T2 | | | | |
| P8 | V | A | T3 | | | | |
| P8 | V | A | T4 | | | | |
| P8 | S | B | T1 | | | | |
| P8 | S | B | T2 | | | | |
| P8 | S | B | T3 | | | | |
| P9 | S | B | T1 | | | | |
| P9 | S | B | T2 | | | | |
| P9 | S | B | T3 | | | | |
| P9 | V | A | T1 | | | | |
| P9 | V | A | T2 | | | | |
| P9 | V | A | T3 | | | | |
| P9 | V | A | T4 | | | | |
| P10 | V | B | T1 | | | | |
| P10 | V | B | T2 | | | | |
| P10 | V | B | T3 | | | | |
| P10 | V | B | T4 | | | | |
| P10 | S | A | T1 | | | | |
| P10 | S | A | T2 | | | | |
| P10 | S | A | T3 | | | | |
| P11 | S | A | T1 | | | | |
| P11 | S | A | T2 | | | | |
| P11 | S | A | T3 | | | | |
| P11 | V | B | T1 | | | | |
| P11 | V | B | T2 | | | | |
| P11 | V | B | T3 | | | | |
| P11 | V | B | T4 | | | | |
| P12 | V | A | T1 | | | | |
| P12 | V | A | T2 | | | | |
| P12 | V | A | T3 | | | | |
| P12 | V | A | T4 | | | | |
| P12 | S | B | T1 | | | | |
| P12 | S | B | T2 | | | | |
| P12 | S | B | T3 | | | | |

### SUS in končna izbira

| Udeleženec | SUS za S | SUS za V | Bi raje uporabljal/-a | Razlog |
| --- | --- | --- | --- | --- |
| P7 | | | | |
| P8 | | | | |
| P9 | | | | |
| P10 | | | | |
| P11 | | | | |
| P12 | | | | |

## 8. Kaj napisati v poročilo

- Za vsako nalogo primerjaj S in V: število uspešnih nalog, povprečni čas in SEQ. Dodaj povprečni SUS obeh sistemov in število udeležencev, ki bi raje uporabljali V.
- Rezultatov ne združuj s prvim krogom in v2 po času ne primerjaj z v1, ker so naloge in lokali drugačni.
- Napiši število udeležencev in da je vzorec premajhen za statistične zaključke.
- Omeni, da smo T3 izbrali zaradi težave iz prvega kroga (iskanje po naslovu), zato je ta naloga prototipu bolj pisana na kožo.
- Prototip ima 100 lokalov, spletna stran pa 351, zato je iskanje na prototipu lažje že zaradi manjšega nabora.
