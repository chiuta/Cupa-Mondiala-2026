# Simulator Certaminis Mundani MMXXVI (non officialis)

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 8.4.1 (prior: v8.3.7) · **Ultimo renovatum:** 2026-11-22

**Condicio:** stabilis · **Sine rete:** plene (nulla rete opus est; omnia data, etiam tabularium eventuum verorum, in unico fasciculo insunt)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Simulator fictus Certaminis Mundani MMXXVI (48 manipuli, 104 certamina) in uno fasciculo HTML, sine servitore et sine ratione. **Cum FIFA non coniungitur nec praedictio est. Eventus simulatoris conficti sunt; distincta pagella «Tabularium verum» (v8.1.0) eventus veros certaminis comprobatos continet, aperte signatos ✅ VERUM.**

**Applicatio in rete:** https://chiuta.github.io/Cupa-Mondiala-2026/

![Imago tabulae](screenshot.en.png)

## Quid sit

Ludus/experimentum simulationis: applicatio casu certamen integrum generat (greges, tertia loca, duo et triginta, sedecim, quartae partes finalis, semifinales, certamen de tertio loco et finale), cum eventibus, goliferis cum minuto, chartis, suspensionibus et statisticis certaminum. Forma (12 greges quaternorum, primi duo et optimi 8 tertii, 32 manipuli in gradu eliminationis) et greges verum certamen a die undecimo Iunii ad diem undevicesimum Iulii MMXXVI sequuntur; **eventus simplici exemplari conficti sunt** (vires subiectivae 1–5 pro unoquoque manipulo, goli secundum distributionem Poissonianam, semen). Verum certamen finitum est; nihil in applicatione refert quid revera in campo acciderit.

## Tabularium verum (v8.1.0)

Verum certamen die undevicesimo Iulii MMXXVI finitum est (Hispania Argentinam 1–0 post tempus additum in stadio MetLife vicit; Ferran Torres, 106'; Anglia Galliam 6–4 in certamine de tertio loco vicit). Pagella **📖 Tabularium verum** tabulas gregum veras (ex 72 eventibus gregum computatas), verum iter a duobus et triginta ad finale, diem et fontes ostendit, signata ✅ VERUM; omnes aliae pagellae manent simulatio FICTA «quid si», et tabularium verum victorem cum simulatione tua praesenti confert. Comprobatum in rete die 2026-10-27: eventus et tabulae gregum ex paginis Vicipaediae «2026 FIFA World Cup Group A–L» et ex CBS Sports; eventus eliminationis ex worldcupmatchtime.com, cum Vicipaedia et ephemeridibus collati. **Grex F uno tantum fonte (CBS Sports) nititur et «comprobandus» notatur.** Golifer, chartae et statistica certaminum veri certaminis non includuntur. Textus interfaciei tabularii Romanice et Anglice exstant; aliae 6 linguae textum Anglicum ostendunt (a loquentibus nativis non comprobatum).

Renovatio 8.3.0: **modus tabularii** — a die vicesimo Iulii MMXXVI (finale verum die undevicesimo fuit) pagina in pagella «Tabularium verum» (eventus veri) aperitur; vexillum «Aperi simulatorem» et «Redi ad tabularium» offert, electio memoriae mandatur, et `?mode=sim` simulatorem cogit. Nulli eventus confinguntur: tabularium data iam in pagina exstantia adhibet.

Renovatio 8.2.0: grex F nunc pluribus fontibus confirmatur (eventus et tabula finalis quattuor, dies et stadia certaminum 2–3), et sex eius certamina diem et stadium ostendunt. Dies/stadia, golifer et chartae aliorum gregum adhuc non ostenduntur (a 2+ fontibus non confirmata).

## Facultates

- **Multicertamen (v8.0.0):** in modo Seriei (Batch) 10–5000 certamina age (cum semine repetibili, si vis) et vide, pro unoquoque manipulo, centesimam partem certaminum in quibus ad duo et triginta, ad sedecim, ad quartas partes finalis, ad semifinales, ad finale et ad titulum pervenit, cum margine specimenis 95%. Valoribus praestitutis vel Editoris virium utitur. Aperte FICTUM — non praenuntiatio; exportatio in CSV et exemplum primorum 10.
In codice et in navigatro (headless Chromium) comprobatum:
- Simulatio integra uno ictu (bottone «Age» vel littera R), cum semine ostenso; «Itera» ex historia eandem simulationem refacit (idem semen et eaedem vires).
- «Coge»: manipulum eligis qui certamen simulatum vincere debet (bonum virium accipit, et eventus eliminationis eius disponuntur). Est casus «quid si», sine pondere statistico.
- Summarium simulationis praesentis (victor, secundus, tertius, optimus golifer) in vexillo «Greges» et «Finales», cum bottone «📋 Exscribe summarium»: textum simplicem exscribit qui simulationem fictam esse declarat (inscriptio paginae additur tantum cum pagina per http/https praebetur).
- Greges cum ordinibus et regulis aequalitatis dirimendae (puncta, congressus inter se, differentia golorum, goli, ludus honestus ex chartis simulatis, deinde sortitio cum semine), ordo tertiorum, schema eliminationis cum numeratione certaminum officiali (M73–M104) et diagramma SVG.
- Distributio tertiorum in duo et triginta secundum tabulam 495 combinationum (Appendix C regulationum), ex fontibus publicis transcriptam (vide «Fines»).
- Golifer cum minuto (etiam tempus additum, poena maxima, ictus liber, autogolum), chartae flavae/rubrae, suspensiones (2 flavae = 1 certamen; rubra = 1 certamen; flavae post greges et post quartas partes finalis delentur), ordo optimorum goliferorum.
- Probabilitates pro certaminibus eliminationis ostensae: ex eodem exemplari Poissoniano quo simulatio utitur computatae (praenuntiationes non sunt).
- Historia (maxime 50 simulationes, in navigatro) cum cribratione, titulis, comparatione 2–4 simulationum, statisticis aggregatis, statisticis per manipulum et per congressus singulos, statisticis per stadium.
- Series (Batch): 50 / 200 / 500 / 1000 simulationes; frequentias exemplaris ostendit (non probabilitates veras certaminis).
- Editor virium (1–5 pro unoquoque manipulo) cum praestitutis et praestitutis propriis localiter servatis.
- Exportatio / importatio historiae in JSON; nexus communicationis `#s=…` (simulatio in inscriptionem compressa).
- Horae certaminum in ET et in tempore Romanico (ET + 7 horae), modus compactus, res gestae, impressio, compendia claviaturae (e ductu debilitari possunt).

## Quomodo utaris

1. Paginam aperi; prima in oneratione simulatio sponte generatur.
2. «🎲 Age» (vel R) preme ut nova fiat; si vis, prius manipulum sub «Coge» elige.
3. Gradus per tabulam pagellarum percurre: Greges, Tertii, 32, Sedecim, Quartae partes, Semifinales, Finales.
4. In «Historia» simulationes videre, iterare (Itera), titulo notare, communicare (🔗 Communica), comparare vel delere potes.
5. In «Series» numerum simulationum elige et frequentias eventuum lege.
6. «🎚️ Vires» editorem virium aperit; mutationes simulationes futuras afficiunt.
7. «⬇️ Exporta» historiam in fasciculum JSON servat; «⬆️ Importa» eam rursus onerat.
8. Littera «?» ductum cum compendiis aperit; Esc fenestras claudit.

## Secretum et rete

- Nullae petitiones retis sunt: in codice nullum `fetch`, XHR, WebSocket, scriptum, litterarum genus, imaginem vel iframe externum inveni. Pagina politicam CSP continet (`connect-src 'none'`, `default-src 'none'`) quae ea prohibet; sola URL in fasciculo est nomenspatium SVG, quod non adit.
- Hospites externi contacti: **nulli**. Nulla telemetria, ratio vel crustula sunt.
- Repositorium locale (`localStorage`, claves cum praefixo `cupa-mondiala-2026.`): historia simulationum, vires et praestituta propria, pagellae visitatae, modus compactus, optio compendiorum et aliquot signa rerum gestarum. Si `localStorage` impeditur (exempli gratia in modo privato), applicatio operatur, et historia tantum in sessione manet. Si spatium impletur, simulationes vetustissimae removentur et tu certior fis.
- Nota: in GitHub Pages omnes paginae `chiuta.github.io/...` eodem `localStorage` utuntur (eadem origo); claves huius applicationis praefixum habent, sed aliae paginae eiusdem dominii eas legere vel mutare possent.
- Nexus `#s=…` et fasciculi JSON importati ut data non fida tractantur: magnitudines limitatae (etiam post decompressionem), JSON stricte comprobatum, campi ex valoribus permissis reaedificati et ut textus ostensi (tutela contra XSS, «zip bombs» et pollutionem prototypi). Nexus acceptus confirmationem tuam ante importationem petit.
- Nullas permissiones navigatri petit (camera, locus, notificationes, etc.). Communicatio nexus tabula clipeata tantum actione tua utitur.
- Applicatio non est PWA installabilis: service worker non habet; sine rete operatur tantum si fasciculum servas vel navigatrum in cella retinet.

## Fines et monita

- **Simulatio ficta.** Eventus, goli, chartae et statistica casuales sunt. Non sunt eventus veri certaminis nec praedictiones. Valores in «Series» vires subiectivas electas referunt, non probabilitates veras.
- **Lusores veri.** Nomina lusorum tantum ut tituli adhibentur; goli, chartae et suspensiones iis attributae confictae sunt. Cohortes in applicatione non sunt officiales nec comprobatae.
- **Exemplar simplificatum.** Inde a v7.4 medium exemplaris est ≈2,7 goli per certamen (in 300 simulationibus mensum: 2,69, tempore addito incluso; in Certaminibus Mundanis recentibus ≈2,6–2,8); antea ≈3,7 erat. Simulationes vetustae in applicatione signatae manent et «Itera» eas exacte cum suo exemplari reproducit. Non sunt vulnera, forma vel cohortes verae; poenae maximae, ictus liberi, autogola et tempus additum percentes fixas habent.
- **Kalendarium.** Greges sortitioni verae respondent (in pagina Vicipaediae certaminis comprobatum). Dies, stadia et horae (ET) ex kalendariis publicis tertiarum partium veniunt (unum pro gregibus, alterum pro duobus et triginta, tertium a sedecim ad finale); horae a sedecim deinceps sunt primae versionis applicationis nec seorsum confirmatae. Errores esse possunt.
- **Tertia loca (Appendix C).** Tabula 495 combinationum ex Vicipaedia (etiam speculo eius) transcripta et sponte comprobata est: integritas, greges eligibiles pro unoquoque certamine, congruentia cum casu vero documentato (ordo 67). Cum PDF officiali FIFA ordine per ordinem collata non est.
- **Aequalitas dirimenda.** In aequalitate plena sors cum semine simulationis ducitur; ordo FIFA non adhibetur.
- **Semen.** Generator mulberry32 semen 32 bitorum habet: repetibile, sed non cryptographicum. Iteratio identica eundem motorem supponit; simulationes versionibus prioribus creatae (in applicatione signatae) schema eliminationis approximatum usae sunt nec exacte reproducuntur.
- Cum FIFA non coniungitur; «FIFA», «World Cup» et nomina manipulorum, stadiorum et lusorum dominis suis pertinent et tantum descriptive adhibentur.

## Localiter / sine rete currere

`index.html` deonera et in navigatro aperi; nec servitore nec interrete eget. Nexus communicationis inscriptione fasciculi aperti utuntur (in `file://` longi esse et in aliis navigatris inutiles esse possunt).

## Licentia

MIT — vide fasciculum `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Simulator non officialis, fictus formae Certaminis Mundani FIFA MMXXVI (48 manipuli, 104 certamina) in uno fasciculo HTML sine rete. Omnes eventus, golifer, chartae et statistica sunt exitus casuales simplicis exemplaris Poissoniani cum viribus manipulorum subiectivis; non sunt eventus veri nec praedictiones, et nomina lusorum sunt mera nomina. Regulae aequalitatis dirimendae in gregibus, schema eliminationis officiale et distributio tertiorum (tabula Appendicis C, ex fontibus publicis transcripta) implentur; importationes et nexus communicati stricte comprobantur. Nullae petitiones retis, nulla telemetria; data in localStorage manent. Cum FIFA non coniungitur.

## Historia / Index mutationum

### 7.6.6 — 2026-10-23

- Accessibilitas: bottonus «Exscribe summarium» iam non habet aria-label a textu visibili diversum (WCAG 2.5.3, titulus in nomine) in linguis non Romanicis; explicatio manet ut titulus (title); haesum CSP recomputatum.

### 7.6.5 — 2026-10-23
- Claves repositorii nunc praefixum applicationis gerunt (`cupa-mondiala-2026.*`); data exstantia (historia, vires, praestituta, lingua, optiones) in initio sponte migrantur, et exempla vetera `.fff.json` adhuc importari possunt.
- fff-kit 1.2.0: repositorium sine praefixo correctum
- Alert/confirm/prompt nativa dialogis accessibilibus translatis FFF.dialog substituta sunt (fff-kit 1.2.0).

### 7.6.3 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus/textus correctae

### 7.6.2 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 7.6.1 — 2026-10-22
- Accessibilitas et mobilia: dialogi navigatri impedientes (admonitiones, confirmationes, quaestiones textuales) notificationibus non impedientibus et dialogis modalibus translatis (8 linguae) substituti sunt, cum subsidio per tabulam clipeatam pro summario et nexu communicationis.
- Mobilia: textus in tabulis angustis minimum 12 px est, et summarium admonitionis fictionis aream tactus maiorem habet.
- Titulus technicus nunc 8 linguas interfaciei enumerat (optiones staticae in selectore linguae).

### 7.5.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### 12 Octobris 2026 (v7.4.1)
- 7.4.1 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (v7.4)
- Exemplar golorum recalibratum est: intensitates Poissonianae per 0,72 scalantur, ab ≈3,7 ad ≈2,7 goli/certamen (probabilitates ostensae eadem scalatione utuntur).
- Omnis simulatio nunc campum `gm` (exemplar golorum) habet; quae antea creatae sunt (`gm` deest) cum nota ostenduntur et «Itera» eas identice cum exemplari vetere reproducit (comprobatum: idem semen, iidem eventus ac in v7.3). Exportatio/importatio `gm` servat.

### 11 Octobris 2026 (v7.3)
- Summarium simulationis exscribendum (victor, secundus, tertius, optimus golifer) in vexillis «Greges» et «Finales».
- CSP: `script-src` in haesum SHA-256, sine `'unsafe-inline'`.

### 11 Octobris 2026 (v7.2)
- Tabula monitionis et pulpitum moderamentorum nunc sunt signa (`section` cum nomine): axe 0 violationes, etiam `region`.
- Index «Coge» per greges (A–L) ordinatur loco massae planae 48 elementorum; sine praefixo repetito «⚡».
- In tabulis ≤520 px caput et monitio compactiora sunt, et pulpitum moderamentorum una series est horizontaliter volubilis (multo minus tabulae occupat).
- Diagramma schematis eliminationis claviatura focari potest; versio v7.2.
