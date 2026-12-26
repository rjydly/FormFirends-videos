CAST
- HIM (from kit: blue hoodie `#3f8fb5`, dark brown hair `#332018`): wears an olive travel backpack strap (`onBody`) and his bright yellow U-shaped neck pillow around his neck from Scene 2 until Scene 12, when he hands the pillow to HER. Always upbeat, hyped, and wide-eyed.
- HER (from kit: pink hoodie `#e2708a`, long chestnut hair `#8a4a24` via `longHair`; and `HER_BED` in mint pajamas `#a5dccb` with `messyHair` in Scene 2): groggy, deadpan (`dead(HER)`), gradually melting back into a smile at the end.
- No extra spoken characters; a tiny cartoon fly appears in Scene 11.

WORLDS
1. Sunny Park Overlook (Scene 1): Bright daytime sky (`DAYL`), flying cartoon jetliner in the upper sky, puffy clouds, green hills, sunlit foreground grass (`#2f4a26`).
2. Dark 4 a.m. Bedroom (Scene 2): `bedroom(t, true)` — midnight indigo walls (`#2c3560`), crescent moon and stars in the window, wooden floor at `y = 1400`, warm glow from HIM's flashlight at `2.50 s`.
3. Airport Concourse, Coffee Kiosk & Gate 12 (Scenes 3, 4, 5, 6, 7, 9, 10, 11, 12, 13 — varied by distinct rooms, walls, times of day, and shot sizes so no location repeats more than twice in a row):
   - Pre-Dawn Terminal Concourse (Scene 3): Indigo-violet twilight (`#1f2c4e -> #4a4b7c`) through tall steel terminal windows, runway lights outside, slate tile floor (`y = 1480`).
   - Espresso Kiosk Storefront (Scene 4): Warm espresso brown & sage-teal counter wall, dark unlit pastry case, corrugated steel security shutter (`y = 740..1360`).
   - Dim Dawn Gate Chair Close-Up (Scene 5): Muted cool slate waiting backdrop with soft out-of-focus background.
   - Main Departure Board Hall (Scene 6): Deep navy terminal ceiling (`#141e33`) with massive glowing amber/green split-flap Departure Board (`y = 660..1080`).
   - Brushed-Steel Gate 12 Podium (Scene 7): Bright teal-steel gate archway (`GATE 12` backlit sign at `y = 660..840`), stationary plane parked outside gray dawn glass.
   - Midday "Home" Gate 12 (Scene 9): Bright blue noon sky outside glass, `GATE 12` sign draped with warm fairy lights, warm lamp glow, `HOME` doormat on floor.
   - Sun-Glare Close-Up (Scene 10): Blazing white-cream midday window shafts behind muted slate backdrop.
   - Warm Peach-Amber Concourse Backdrop (Scene 11): Warm apricot-amber gradient (`#c97b56 -> #f0b97a`) behind HIM.
   - Golden Sunset Gate 12 Bench (Scenes 12 & 13): `DUSK` orange-violet sunset glow (`#241a4d -> #e56a62 -> #ffb46c`) pouring through terminal windows over the blue waiting bench.
4. Graphic Burst & Smartphone (Scene 8): `drawBurst` shifting from calm slate-teal (`#3b698a`) to urgent alert crimson (`#b5384a`).

SCENES

PART 1 (0.00 -> 11.43 s)

1. 0.00 - 1.75 s (end 2.07 s, fade 0) | "You booked a noon flight with your boyfriend."
- Shot: Wide moving hook (`cam` crash-zoom `1.44 -> 1.06` over `0.00..0.55 s`, `py = 1320`, shake at `0.42 s`).
- Action & Gag: HER and HIM rocket in from opposite offscreen edges (`-440` and `1520`) with speed streaks. At `0.42 s` ("noon"), they lock together hopping with joy, confetti and hearts pop, and a jetliner arcs overhead leaving a cloud trail while HER waves an oversized shiny `12:00 PM` boarding pass.
- Elements (far -> near): `DAYL` sky & sun -> clouds -> distant hills & trees -> cartoon airplane arcing at `y = 690` -> ground & tufts -> `drawByDepth`: `[1680, HIM at x = -440 -> 340, s = 1.45]`, `[1681, HER at x = 1520 -> 720, s = 1.45]` -> dust puffs, confetti, floating hearts -> near grass blades.
- Hands: HIM `backArm` pumping high, `frontArm` cheering; HER `backArm` holds up crisp `12:00` boarding pass (`holdBack`), `frontArm` waves up.
- Impact: `0.42 s` ("noon") — lock-in camera shake, dust burst, confetti pop, boarding pass pop.
- Badge: None (`12:00` is visible on the oversized ticket in her hand).

2. 1.75 - 3.55 s (end 3.87 s, fade 0.08) | "He wakes you at four a.m."
- Shot: Medium side shot (`cam` `1.00 -> 1.09`, `py = 1280`, shake at `2.50 s`).
- Action & Gag: HER (`HER_BED`) snoozes peacefully under the pink duvet with Zzzs while `4:00 AM` glows on the nightstand clock. HIM walks briskly in from the right already dressed with his backpack and yellow neck pillow, carrying a huge flashlight. At `2.50 s` ("four"), he snaps ON a blinding yellow flashlight beam straight into HER's face; HER bolts upright wide-eyed in pure shock as the Zzzs shatter and the `4:00 AM` clock jumps.
- Elements (far -> near): `bedroom(t, true)` -> bedside table & `4:00 AM` alarm clock (`x = 135, groundY = 1430`) -> `drawByDepth`: `[1680, bedSide(HER_BED) at x = 510, s = 0.94]`, `[1695, HIM at x = 1220 -> 880, s = 1.34, facing = -1]` -> Zzzs (`< 2.50 s`) -> bright yellow flashlight beam cone (`>= 2.50 s`).
- Hands: HIM `frontArm` aims metal flashlight toward bed (`holdFront`), `backArm` grips his backpack strap; HER's `arm` shoots up shielding her face at `2.50 s`.
- Impact: `2.50 s` ("four") — flashlight snap ON + bright yellow-white screen flash + camera shake + clock jump.
- Badge: None (`4:00 AM` is on the alarm clock).

3. 3.55 - 4.80 s (end 5.12 s, fade 0.08) | "You reach the gate by six."
- Shot: Wide concourse shot (`cam` `1.00 -> 1.07`, `py = 1250`, shake at `4.28 s`).
- Action & Gag: Inside the deserted indigo pre-dawn concourse, HIM sprints joyfully ahead rolling a teal suitcase (`happy`), while HER zombie-trudges behind dragging a pink suitcase and rubbing one eye (`dizzy`). At `4.28 s` ("six"), the wall clock snaps to `6:00 AM`, HIM strikes a triumphant pose by the empty gate podium, and HER slumps onto her suitcase handle.
- Elements (far -> near): Pre-dawn tarmac sky & jet tail -> steel-framed terminal glass & circular wall clock (`6:00 AM` at `x = 240, y = 760`) -> hanging `GATE 12` sign (`x = 760, y = 720`) -> slate floor (`y = 1480`) -> empty waiting chairs (`y = 1560`) -> gate desk (`x = 840, groundY = 1610`) -> `drawByDepth`: `[1680, HER + pink suitcase at x = -120 -> 320, s = 1.32]`, `[1700, HIM + teal suitcase at x = 100 -> 670, s = 1.32]`.
- Hands: HIM `frontArm` grips suitcase handle, `backArm` points excitedly at `GATE 12`; HER `frontArm` drags suitcase handle behind, `backArm` rubs her sleepy eye (`wy = -206`, drawn over head).
- Impact: `4.28 s` ("six") — wall clock ticks/flashes `6:00 AM` + suitcase thud dust + camera shake.
- Badge: None (`6:00 AM` wall clock + `GATE 12` sign tell it cleanly).

4. 4.80 - 6.80 s (end 7.12 s, fade 0.08) | "Even the coffee shop is closed."
- Shot: Medium storefront shot (`cam` `1.02 -> 1.12`, `py = 1200`, shake at `6.08 s`).
- Action & Gag: HER trudges up to the airport espresso kiosk reaching out eagerly with an empty coffee cup (`sick` / exhausted). At `6.08 s` ("closed."), the corrugated steel shutter snaps completely shut and a bold red `CLOSED` hanging sign (with a tiny dangling tag `OPENS 7 AM`) slams against the bars! HER slumps her forehead and palms flat against the closed metal shutter.
- Elements (far -> near): Dark unlit espresso café wall & menu board -> dark counter & empty pastry dome -> rolling steel shutter (`y = 740..1360`) -> wooden counter apron (`y = 1360..1640`) -> `drawByDepth`: `[1680, HER at x = 220 -> 500, s = 1.44]` -> hanging red `CLOSED` / `OPENS 7 AM` sign on shutter (`x = 540, y = 1010`).
- Hands: HER (`< 6.08`) `backArm` holds out empty cup (`holdBack`), (`>= 6.08`) both palms slap flat onto the steel shutter (`armTo`).
- Impact: `6.08 s` ("closed.") — shutter slam + `CLOSED` sign impact bounce + dust puff + camera shake.
- Badge: None (`CLOSED` + `OPENS 7 AM` live on the physical shutter sign).

5. 6.80 - 8.20 s (end 8.52 s, fade 0.08, `cover: true`) | "Perfect." (1st catchphrase)
- Shot: Tight Medium Close-Up (`seat(540, 1520, 2.05, ...)` — head centered `y ≈ 1080`, top at `y ≈ 860`, safely below `y = 700` for thumbnail title and `y = 610` for captions). Slow deadpan push-in (`1.02 -> 1.10`, `py = 1120`).
- Action & Gag: Total deadpan freeze (`dead(HER)` staring flatly straight into the camera, heavy eyelids, zero blink). She holds a paper coffee cup completely upside down—one single pathetic drop drips slowly out of the empty cup while a tiny silhouette of HIM energetically paces in the blurred background.
- Elements (far -> near): Dim dawn terminal window -> tiny blurred silhouette of HIM pacing (`x = 880, groundY = 1290`) -> dark gate seat back -> `seat(540, 1520, 2.05, dead(HER))` -> falling single coffee droplet.
- Hands: HER `backArm` holds upside-down paper cup (`holdBack`), `frontArm` hangs limp.
- Impact: `6.91 s` ("Perfect.") — crisp deadpan cut into frozen stare; droplet detaches at `7.10 s`.
- Badge: None.

6. 8.20 - 9.95 s (end 10.27 s, fade 0.08) | "He checks the board nine times."
- Shot: Wide-medium hall shot (`cam` `1.00 -> 1.08`, `py = 1200`, tiny step shake on each check).
- Action & Gag: Under a giant glowing amber/navy split-flap Departure Board (`FLT 402 | GATE 12 | 12:00 PM | ON TIME`), HIM darts excitedly left-right-left squinting up through binoculars, checking his watch, and comparing his boarding pass as sweat builds (`sweat: 1`) while the board never changes a single digit. Counter badge ticks rapidly `CHECK #1` -> `CHECK #9`, locking on `#9` at `9.04 s` ("nine").
- Elements (far -> near): Dark navy terminal trusses -> giant glowing Departure Board (`x = 120..960, y = 660..1080`) -> shiny concourse floor (`y = 1520`) -> `drawByDepth`: `[1780, HIM at x = 360..720, s = 1.35]` -> foreground stanchion rope (`y = 1910`).
- Hands: HIM `frontArm` holds binoculars up to eyes (`wy = -212`, drawn over face, `holdFront`), `backArm` holds boarding pass (`holdBack`).
- Impact: `9.04 s` ("nine") — counter snaps amber on `CHECK #9` + board row flashes + HIM leans in sweating.
- Badge: `CHECK #1` .. `CHECK #9` at `y = 540` (cleanly above board top `660` and below subtitles `360`).

7. 9.95 - 11.43 s (end 11.43 s, fade 0.08) | "Gate twelve has not moved."  **[PART 1 ENDS AT 11.43 s]**
- Shot: Medium Gate Podium shot (`cam` `1.00 -> 1.08`, `py = 1250`, shake at `10.76 s`).
- Action & Gag: Under the huge 6-foot backlit `GATE 12` archway sign, HER sits frozen on her pink suitcase (`dead(HER)`) sideways-glaring at HIM. HIM compares his tiny `GATE 12` paper ticket right next to the colossal `GATE 12` sign, then at `10.76 s` ("moved.") slaps his ticket flat onto the steel `GATE 12` podium with proud satisfaction while nothing has changed since 6 a.m.
- Elements (far -> near): Stationary white-blue jet outside dawn glass -> `GATE 12` steel archway & backlit sign (`y = 660..840`) -> concourse floor (`y = 1540`) -> `drawByDepth`: `[1660, steel boarding podium at x = 680]`, `[1700, HER seated on suitcase at x = 300, s = 1.36]`, `[1710, HIM standing at x = 770, s = 1.36, facing = -1]`.
- Hands: HIM `frontArm` holds paper ticket (`holdFront`), `backArm` slaps down onto podium top (`reachTo`) at `10.76 s`; HER `frontArm` props her chin (`wy = -168`), `backArm` rests on suitcase.
- Impact: `10.76 s` ("moved.") — ticket slap onto podium + `GATE 12` sign flash pulse + camera shake.
- Badge: None (`GATE 12` sign is the centerpiece).

PART 2 (11.43 -> 22.93 s)

8. 11.43 - 14.10 s (end 14.42 s, fade 0 — hard cut at 11.43 s seam) | "Then your phone buzzes. Flight delayed six more hours."
- Shot: Graphic Burst & Smartphone Close-Up (`cam` `1.00 -> 1.12` punch on `12.96 s`, `py = 1140`, shake at `12.18 s` and `12.96 s`).
- Action & Gag: Phone starts on a calm teal burst showing airline card `FLT 402 • 12:00 PM • ON TIME` (`6:34 AM`). At `12.18 s` ("buzzes."), the handset shakes violently with shockwave rings (`(( ))`) and drops an `AIRLINE ALERT` banner. At `12.96 s` ("delayed"), the burst flashes crimson and the airline card slams red: `DELAYED +6 HRS` / `NEW DEPT: 6:00 PM` beside a sad nose-diving plane icon.
- Elements (far -> near): `drawBurst` (teal -> crimson at `12.96 s`) -> curved vibration shockwaves (`12.18 s`) -> `phone(540, 1170, 1.32)` with live airline status UI -> red `DELAYED +6 HRS` banner inside screen.
- Hands: None (pure smartphone hero close-up).
- Impact: `12.18 s` ("buzzes.") violent phone rattle; `12.96 s` ("delayed") crimson screen slam + crash-zoom + flash.
- Badge: None (status updates sit cleanly inside the phone screen).

9. 14.10 - 16.08 s (end 16.40 s, fade 0.08) | "Now you live at gate twelve."
- Shot: Wide Gate 12 "Apartment" shot (`cam` `1.00 -> 1.07`, `py = 1230`, pop shake at `14.56 s`).
- Action & Gag: Bright midday sunlight pours through the terminal glass. They have literally moved into Gate 12: fairy lights drape the `GATE 12` sign, a potted plant sits on the boarding podium, an open suitcase serves as a dresser, and a cozy floor lamp stands beside the row of linked gate chairs. At `14.56 s` ("live"), a `HOME` welcome mat pops onto the airport floor, the floor lamp clicks ON with warm glow, and HER flops sideways across the airport seats hugging a pillow under her coat while HIM happily waters the potted plant.
- Elements (far -> near): Noon sky & stationary plane outside glass -> `GATE 12` sign with glowing fairy lights -> `HOME` welcome mat (`x = 460, groundY = 1790`), floor lamp (`x = 900, groundY = 1680`), potted plant on podium -> linked gate bench (`y = 1480..1700`) -> `drawByDepth`: `[1685, HER curled across bench at x = 390, s = 1.34]`, `[1710, HIM at x = 770, s = 1.34, facing = -1]`.
- Hands: HER hugs plush pillow with both arms (`armTo`); HIM `frontArm` holds tiny watering can over plant (`holdFront`).
- Impact: `14.56 s` ("live") — floor lamp & fairy lights click ON + `HOME` doormat pops down with dust puff + camera shake.
- Badge: None (`HOME` is on the physical doormat).

10. 16.08 - 17.25 s (end 17.57 s, fade 0.08) | "Perfect." (2nd catchphrase)
- Shot: Tight Midday Sun-Glare Close-Up (`seat(540, 1520, 2.05, ...)` — head centered `y ≈ 1080`, cleanly below `y = 700`). Deadpan push-in (`1.04 -> 1.10`, `py = 1120`).
- Action & Gag: Callback to Scene 5, now bathed in harsh blinding midday sunbeams. HER is buried to the chin in her jacket/blanket with a crooked sleep eye-mask pushed onto her forehead (`dead(HER)` staring blankly into camera, zero movement), slowly lifting one stiff hand in a deadpan sarcastic thumbs-up right on `16.17 s` ("Perfect.").
- Elements (far -> near): Blinding bright terminal window & diagonal sunbeam shafts -> blurred `GATE 12` sign corner -> dark chair back -> `seat(540, 1520, 2.05, dead(HER))` with crooked eye-mask (`onHead`) -> floating midday dust motes.
- Hands: `backArm` holds up one stiff deadpan thumbs-up (`armTo('back', 110, -135)`), `frontArm` tucked under blanket edge.
- Impact: `16.17 s` ("Perfect.") — deadpan callback cut + stiff thumbs-up snap.
- Badge: None.

11. 17.25 - 18.52 s (end 18.84 s, fade 0.08) | "He does not even blink."
- Shot: Medium-Close Shot on HIM in Warm Afternoon Light (`seat(540, 1550, 1.65, ...)` — shows full torso, backpack straps, yellow neck pillow, and warm peach-amber concourse behind; head centered `y ≈ 1195`, top `~1040`). Slow push (`1.00 -> 1.09`).
- Action & Gag: HIM sits ramrod straight gripping his backpack straps with gigantic bright unblinking eyes (`blink: 0`, `expr: 'happy'`). A tiny cartoon fly buzzes back and forth half an inch in front of his eyeball without making him flinch once; at `18.03 s` ("blink."), crisp golden sparkle glints pop around his wide-open eyes and the defeated fly zooms off!
- Elements (far -> near): Warm peach-amber wall & subtle sunset window stripes -> yellow neck pillow tucked around collar + backpack straps (`onBody`) -> `seat(540, 1550, 1.65, HIM)` -> buzzing cartoon fly + golden eye-gleam stars (`18.03 s`).
- Hands: Both hands tightly grip his backpack chest straps (`armTo`).
- Impact: `18.03 s` ("blink.") — golden eye-gleam star pop + ring ping around unblinking eyes.
- Badge: None.

12. 18.52 - 21.55 s (end 21.85 s, fade 0.08) | "He hands you his neck pillow. And shares his overpriced muffin."
- Shot: Medium Two-Shot on Sunset Gate Bench (`cam` `1.00 -> 1.07`, `py = 1230`, soft settles at `19.23 s` and `20.71 s`).
- Action & Gag: Warm golden-orange sunset pours over the waiting bench. From `18.52 -> 19.47 s`, HIM slips his plush yellow neck pillow off himself and wraps it kindly onto HER (`19.23 s` "pillow."), melting HER's deadpan glare into surprise. At `19.55 s`, HIM reaches into a brown bakery bag and pulls out a giant golden muffin split in two—complete with a dangling `$14.99` price tag—and extends the big half to HER (`20.71 s` "muffin."), turning HER's expression into a warm smile.
- Elements (far -> near): `DUSK` orange-violet sunset sky & parked plane outside terminal glass -> `GATE 12` podium edge -> blue linked airport seats (`y = 1480..1720`) -> `drawByDepth`: `[1680, brown bakery bag on seat at x = 840]`, `[1690, HER at x = 365, s = 1.38]`, `[1695, HIM at x = 705, s = 1.38, facing = -1]` -> warm sunset beam shafts.
- Hands: `18.52..19.47`: HIM reaches pillow to HER (`holdBack`), settling onto HER's collar (`onBody`) at `19.23 s`; `19.47..21.55`: HIM `backArm` holds out giant muffin half with `$14.99` tag (`holdBack`), HER `backArm` reaches happily to receive her half.
- Impact: `19.23 s` ("pillow.") plush pillow cushion pop; `20.71 s` ("muffin.") `$14.99` price tag swing & golden sparkle + HER smiles.
- Badge: None (`$14.99` is on the physical muffin tag).

13. 21.55 - 22.93 s (end 22.93 s, fade 0.30) | "Worth it."
- Shot: Cozy Sunset Two-Shot Close-Up (`cam` smoothly pushes `1.16 -> 1.24`, `px = 540, py = 1220`).
- Action & Gag: HER (`x = 365`) wears the cozy yellow neck pillow and leans her head warmly onto HIM's shoulder (`x = 705`), both faces completely unobstructed side-by-side (`340 px` apart at `s = 1.36`), blinking softly with curved happy eyes and warm peach blush while each nibbles half of the `$14.99` muffin (`holdBack` / `holdFront`) and coral `hearts` float upward into the twilight sunset glow.
- Elements (far -> near): Warm twilight sunset terminal glow (`#2d224f -> #8b4266 -> #ffa86b`) -> blue gate bench back -> `seat(365, 1520, 1.36, HER + yellow neck pillow, rot = 0.14)` & `seat(705, 1520, 1.36, HIM, facing = -1, rot = -0.10)` -> floating `hearts(t, 540, 880, 5, 1.0)`.
- Hands: HER `backArm` holds her muffin half (`holdBack`); HIM `backArm` holds his muffin half (`holdBack`), free arms tucked comfortably together.
- Impact: `21.70 s` ("Worth") — warm head lean onto shoulder + blush glow + floating hearts rising.
- Badge: None.