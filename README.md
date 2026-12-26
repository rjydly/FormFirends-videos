# FormFriends · vídeos d'humor automàtics

El vídeo de cada dia ara es fa i es publica des de [FormFriends-Posts](https://github.com/rjydly/FormFriends-Posts/tree/main/videos); aquí només es llança a mà.

GitHub Actions fa sol un vídeo curt (20-32 s) d'humor de parella amb els ninots d'Oops History, per enviar a la parella:
*"You made plans with your girlfriend. She fell back asleep. Damn."* Tot amb serveis gratuïts.

1. **Guió** (Gemini): tria una situació nova i escriu l'acudit. No repeteix cap tema dels últims 30 vídeos, apuntats a `shorts/temes.md`.
2. **Veu** (Gemini TTS), amb la mateixa veu i el mateix prompt que Oops History. Si falla, Edge TTS. Els silencis massa llargs entre frases es retallen, i la paraula de l'acudit («Damn.», «Of course.»...) s'allarga i s'apuja una mica. Les paraules es canvien a `pipeline/catch.py`.
3. **Temps de cada paraula** amb Whisper.
4. **Animació** (Gemini): escriu només les escenes. El ninot, la parella de sempre, el llit, el mòbil, els missatges i els subtítols surten de `skill/`.
   Es prova al navegador i, si falla, Gemini ho repara. Després mira captures i corregeix el que es vegi malament.
5. **Targeta final**: sobre l'última frase ("Send this to your sleepy one.") surt una enquesta de FormFriends i `formfriends.com`.
   La posa sempre `skill/brand.js`, no Gemini: la marca no canvia mai.
6. **So i render**: MP4 1080×1920, 30 fps, amb els sons d'`oops-sfx`.
7. **Telegram**: t'arriben el vídeo i la portada. Si està activat, també es publica per Buffer.

Tot queda a `shorts/AAAA-MM-DD-tema/`. `shorts/exemple-brunch` és el vídeo de referència que veu Gemini cada dia: si el millores, milloren tots.

## Posada en marxa

1. **Secrets** (Settings → Secrets and variables → Actions):

   | Secret | D'on surt |
   |---|---|
   | `GEMINI_API_KEY` | El mateix que a `oops-history` (https://aistudio.google.com/apikey). El límit gratuït és compartit entre els dos repos |
   | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Els mateixos que a `FormFriends-Posts` |
   | `SFX_TOKEN` | El mateix que a `oops-history`. Sense, els sons són sintetitzats |
   | `BUFFER_ACCESS_TOKEN`, `FTP_HOST`, `FTP_USER`, `FTP_PASS` | Només per publicar. Els mateixos que a `FormFriends-Posts` |

2. **Prova sense gastar Gemini**: Actions → *Vídeo diari* → *Run workflow* amb `mode: test`. Torna a fer l'exemple i te l'envia.
3. **Vídeo nou**: el mateix amb `mode: full`. A `topic` pots posar la situació que vulguis, p. ex. `she steals your fries`.

Cal que el codi sigui a la branca per defecte: GitHub només executa des d'allà les tasques programades.

## Publicar

Actions → *Comprovar comptes* t'envia què hi ha connectat, sense publicar res. Per publicar un vídeo ja fet: `mode: test`,
`test_short: <carpeta>`, `publish: yes`. Per publicar cada dia: `PUBLICAR_CADA_DIA: "yes"` a `.github/workflows/daily-short.yml`.
El vídeo es puja per FTP a `formfriends.com/public_slides` i Buffer l'agafa d'allà.

**Reserva**: amb `chain: yes` fa vídeos un darrere l'altre fins a tenir-ne 10 de guardats, o fins a 2 errors seguits. Si un dia que toca
publicar Gemini no respon, surt el més antic de la reserva.

## Opcions (Variables)

`GEMINI_MODELS`, `GEMINI_TTS_MODELS`, `GEMINI_THINKING_LEVEL`, `TTS_VOICE` (per defecte `Puck`), `TTS_STYLE`, `WHISPER_MODEL` i `REVIEW_ROUNDS` (1). El to dels guions es canvia a `skill/short-studio.md`, seccions 0 i 1.

## Alerta

Aquest repo és públic: **no hi pugis mai el `.sfxpack`** (la llicència dels sons no ho permet; el `.gitignore` ja l'exclou).
