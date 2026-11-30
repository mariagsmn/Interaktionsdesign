const videoFiles = [
	'igexport-DNEZtv5ScZ8.mp4',
	'igexport-DTPm-wGEo-Y.mp4',
	'igexport-DW3djFHjQ6i.mp4',
	'igexport-DX_2VjLNGcf.mp4',
	'igexport-Daa8NicoHHh.mp4',
	'igexport-DbGb59HyWmR.mp4',
	'igexport-Dbx1EyUIJT_.mp4',
	'igexport-DclYOJxguAC.mp4',
	'igexport-Dcxtconplgf.mp4',
	'igexport-Dd2ybSzuATA.mp4',
	'igexport-DdUuXmGAcLQ.mp4',
	'igexport-DdcQRXQscv7.mp4',
	'igexport-DeDIDpARKWV.mp4',
	'igexport-DeIF75UoiHo.mp4',
	'igexport-DeJ175_xsgb.mp4',
	'igexport-DeKOJ46MAle.mp4',
	'igexport-DeLnJTKCj-d.mp4',
	'igexport-DePbRC8vcKL.mp4',
	'igexport-DeUT4y1K7Zx.mp4',
	'igexport-DeW-YfMoElS.mp4',
	'igexport-DeZJrLeul8y.mp4',
	'igexport-Deb09k6N8-2.mp4',
	'igexport-DebjJj-sIgd.mp4',
	'igexport-DecJWRHtzyT.mp4',
	'igexport-DecJsJ9zlDI.mp4',
	'igexport-DecQebnC6mC.mp4',
	'igexport-DecmUyGIB18.mp4',
	'igexport-DDQNvpUSwze.mp4',
	'igexport-DDYPAwdNqC_.mp4',
	'igexport-DFk6ECkyTtw.mp4',
	'igexport-DIQqHP-io37.mp4',
	'igexport-DcJ2FFPyQVq.mp4',
	'igexport-DeCoYaoDwiH.mp4',
	'igexport-DePBUFlRzzg.mp4',
	'igexport-DePJDyKsErh.mp4',
	'igexport-DeTl-brMH1v.mp4',
	'igexport-DeWpVI7yagP.mp4',
	'igexport-DeajCrtOSwP.mp4',
	'igexport-Debe7wGuD0A.mp4',
	'igexport-DeecWMSsQOy.mp4',
	'igexport-C55oAKJifNn.mp4',
	'igexport-DbIm3BxEwMp.mp4',
	'igexport-DcSGsU8hmmz.mp4',
	'igexport-DcgseqFlbKH.mp4',
	'igexport-DeEiFuCs7_B.mp4',
	'igexport-DeMHzTEPsOl.mp4',
	'igexport-DeZVx5gMLJq.mp4',
	'igexport-DebZLnDDoIO.mp4',
	'igexport-DecaGsCsK_4.mp4',
	'igexport-DecfvksvHiW.mp4',
	'igexport-DeeFkJ6DRU0.mp4',
	'igexport-DeeLt9-uxAI.mp4',
	'igexport-Dc_hycvtPbV.mp4',
	'igexport-DdJ7JFRxUgd.mp4',
	'igexport-DdRg-ovI_7W.mp4',
	'igexport-DdWtPFAJ-fF.mp4',
	'igexport-DeMCJJIolnr.mp4',
	'igexport-DeVj3kZz0bm.mp4',
	'igexport-Dec6OxVtRTL.mp4',
	'igexport-Dehy4hhuBEq.mp4',
	'igexport-DekuExxxeb0.mp4',
	'igexport-DelZY5bBtC9.mp4',
	'igexport-Deo1nZtCZUL.mp4',
	'igexport-Dc81brlNVhy.mp4',
	'igexport-Dd1kLIVKF6s.mp4',
	'igexport-De4JEfpo34r.mp4',
	'igexport-Deu_CXmuwIl.mp4',
	'igexport-Df2Rp6EIMVq.mp4',
	'igexport-Df2crngNmcP.mp4',
	'igexport-Df3-SH0M0uw.mp4',
	'igexport-Df4BZWxJLV0.mp4',
	'igexport-Df4DN4XO0cU.mp4',
	'igexport-Df4ElsGTY0F.mp4',
	'igexport-Df4JTDUsRpk.mp4',
	'igexport-Df4KhHihDwk.mp4',
	'igexport-DfKl97qow64.mp4',
	'igexport-DfeabjoMZJR.mp4',
	'igexport-DfuidCLRTZ_.mp4',
	'igexport-DfwyyZwoTer.mp4',
];
const feed = document.querySelector('#feed');
const soundButton = document.querySelector('.sound-all');
const startScreen = document.querySelector('#start');
const startKnopf = document.querySelector('#startKnopf');
const kameraVideo = document.querySelector('#kamera');
const kameraWahl = document.querySelector('#kameraWahl');
const kameraWahlFeld = kameraWahl.closest('.kamera-wahl');
const KAMERA_SPEICHER = 'kamera-id';
const KAMERA_BLUR_MAX = 18; // px bei tiefe 0
const VIDEO_OPACITY_MIN = 0.15; // Reels verschwinden nie ganz, auch bei tiefe 1
// Ab Brechungsbeginn bekommt jedes Reel eine eigene zufällige Opacity (VIDEO_OPACITY_MIN bis 1).
const zufallsOpacity = new Map(); // Video -> Opacity, einmal pro Reel ausgewürfelt
const BLASS_KURVE = 2; // 1 = alle Stufen gleich oft, größer = mehr klare und weniger blasse Reels
const app = document.querySelector('.app');
const playedVideos = new Set();
const REELS_OHNE_BRECHUNG = 10;
const REELS_BIS_SPIEGEL = 20;
// Brechungstiefe: 0 = normaler Feed, 1 = Feed ist ganz Spiegel.
let tiefe = 0;
let gestartet = false;
let audioCtx = null;

// Tonbrechung
const NACHHALL_AB = 0.5; // Ab dieser Blässe (tonTiefe 0 bis 1) gilt ein Reel als blass: Graustufen + Echo des vorherigen Reels
const ketten = new Map(); // Video -> Audio-Nodes, pro Video nur einmal angelegt
let masterGain = null;
let impulsantwort = null;
let aktivesVideo = null;
let nachhallVideo = null;
let soundEnabled = true;
let wheelLocked = false;

const reelTemplate = feed.querySelector('.reel').cloneNode(true);
let previousOrder = null;
try {
	previousOrder = localStorage.getItem('reels-order');
} catch {}
const shuffledFiles = [...videoFiles];

for (let index = shuffledFiles.length - 1; index > 0; index -= 1) {
	const randomIndex = Math.floor(Math.random() * (index + 1));
	[shuffledFiles[index], shuffledFiles[randomIndex]] = [shuffledFiles[randomIndex], shuffledFiles[index]];
}

if (JSON.stringify(shuffledFiles) === previousOrder && shuffledFiles.length > 1) {
	[shuffledFiles[0], shuffledFiles[1]] = [shuffledFiles[1], shuffledFiles[0]];
}

try {
	localStorage.setItem('reels-order', JSON.stringify(shuffledFiles));
} catch {}
// Statt Likes und Kommentaren zählen die Zahlen dich:
// Herz = deine Zeit im Feed, Kommentar = deine gesehenen Reels.
let startZeit = null;
function formatZeit(sekunden) {
	if (sekunden < 60) return `${sekunden} Sek.`;
	const minuten = Math.floor(sekunden / 60);
	return `${minuten}:${String(sekunden % 60).padStart(2, '0')} Min.`;
}
function aktualisiereZaehler() {
	const zeit = formatZeit(startZeit === null ? 0 : Math.floor((Date.now() - startZeit) / 1000));
	const anzahl = playedVideos.size.toLocaleString('de-DE');
	for (const reel of reels) {
		reel.querySelector('.like span').textContent = zeit;
		reel.querySelector('[aria-label="Kommentieren"] span').textContent = anzahl;
	}
}

feed.replaceChildren(...shuffledFiles.map((file, index) => {
	const reel = reelTemplate.cloneNode(true);
	const video = reel.querySelector('video');
	video.src = `Videos/${file}`;
	video.preload = index === 0 ? 'auto' : 'metadata';
	reel.setAttribute('aria-label', `Reel ${index + 1}`);
	return reel;
}));

const reels = [...feed.querySelectorAll('.reel')];
const videos = reels.map((reel) => reel.querySelector('video'));
aktualisiereZaehler();

function moveReel(direction) {
	// Ist die Kommentarspalte offen, schließt die erste Scroll-Bewegung nur sie.
	if (kommentareOffen) {
		schliesseKommentare();
		return;
	}
	if (wheelLocked) return;
	const currentIndex = Math.round(feed.scrollTop / feed.clientHeight);
	const nextIndex = Math.max(0, Math.min(reels.length - 1, currentIndex + direction));
	if (nextIndex === currentIndex) return;
	wheelLocked = true;
	feed.scrollTo({ top: nextIndex * feed.clientHeight, behavior: 'smooth' });
	window.setTimeout(() => { wheelLocked = false; }, 700);
}

feed.addEventListener('wheel', (event) => {
	event.preventDefault();
	if (wheelLocked || Math.abs(event.deltaY) < 8) return;
	moveReel(Math.sign(event.deltaY));
}, { passive: false });

document.addEventListener('keydown', (event) => {
	if (event.altKey || event.ctrlKey || event.metaKey) return;

	// Externe Zwei-Tasten-Tastatur: 1 = hoch, 2 = runter. Startet auch den Feed –
	// auch wenn die Kamera-Auswahl noch den Fokus hat, die sonst die Taste als Eingabe nähme.
	const zweiTasten = event.key === '1' || event.key === '2';
	if (!gestartet) {
		if (zweiTasten) {
			event.preventDefault();
			startKnopf.click();
		}
		return;
	}

	if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
	if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) return;

	switch (event.key) {
		case 'ArrowDown':
		case 'ArrowUp':
			event.preventDefault();
			moveReel(event.key === 'ArrowDown' ? 1 : -1);
			break;
		case '1':
		case '2':
			event.preventDefault();
			moveReel(event.key === '2' ? 1 : -1);
			break;
		case 'ArrowRight':
		case 'ArrowLeft': {
			event.preventDefault();
			const currentIndex = Math.round(feed.scrollTop / feed.clientHeight);
			const video = videos[currentIndex];
			if (!video || !Number.isFinite(video.duration)) return;
			const seekDirection = event.key === 'ArrowRight' ? 1 : -1;
			video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seekDirection * 5));
			break;
		}
	}
});

function setSound(enabled) {
	soundEnabled = enabled;
	videos.forEach((video) => { video.muted = !enabled; });
	// Master-Gain blendet auch den Hall-Nachklang mit aus.
	if (masterGain) masterGain.gain.setTargetAtTime(enabled ? 1 : 0, audioCtx.currentTime, 0.03);
	soundButton.setAttribute('aria-label', enabled ? 'Ton ausschalten' : 'Ton einschalten');
	soundButton.querySelector('span').textContent = enabled ? 'Ton ausschalten' : 'Ton einschalten';
}

// Opacity eines Reels: vor Brechungsbeginn 1, danach einmal pro Reel zufällig (VIDEO_OPACITY_MIN bis 1).
function reelOpacity(video) {
	if (tiefe === 0) return 1;
	if (!zufallsOpacity.has(video)) {
		const blaesse = Math.pow(Math.random(), BLASS_KURVE); // 0 = klar, 1 = maximal blass
		zufallsOpacity.set(video, 1 - blaesse * (1 - VIDEO_OPACITY_MIN));
	}
	return zufallsOpacity.get(video);
}

// Tonbrechung eines Reels: je blasser das Video, desto stärker (0 = klar, 1 = blassestes Reel).
function tonTiefe(video) {
	return (1 - reelOpacity(video)) / (1 - VIDEO_OPACITY_MIN);
}

// Blasse Reels erscheinen in Graustufen und bekommen das Echo, klare Reels bleiben farbig.
function istBlass(video) {
	return tonTiefe(video) >= NACHHALL_AB;
}

function updateVideoOpacity() {
	videos.forEach((video) => {
		if (clipVideos.has(video)) {
			// Eigene Clips: voll sichtbar, Graustufen, gespiegelt (per CSS).
			video.style.opacity = '1';
			video.style.filter = 'grayscale(1)';
			return;
		}
		video.style.opacity = String(reelOpacity(video));
		video.style.filter = istBlass(video) ? 'grayscale(1)' : 'none';
	});
}

// Kamera: wird sichtbarer und schärfer, während die Reels verblassen.
function updateKamera() {
	kameraVideo.style.opacity = String(tiefe);
	kameraVideo.style.filter = `grayscale(1) blur(${(1 - tiefe) * KAMERA_BLUR_MAX}px)`;
}

function setTiefe(wert) {
	tiefe = Math.min(1, Math.max(0, wert));
	updateVideoOpacity();
	updateKamera();
	ketten.forEach((_, video) => stelleKetteEin(video));
}

function zaehleGesehen(video) {
	if (playedVideos.has(video)) return;
	playedVideos.add(video);
	aktualisiereZaehler();
	setTiefe((playedVideos.size - REELS_OHNE_BRECHUNG) / (REELS_BIS_SPIEGEL - REELS_OHNE_BRECHUNG));
}

// Selbstaufnahme: Bei jedem Reel-Wechsel nimmt die Kamera einen kurzen Clip auf.
// Nach FEED_ENDE_NACH ersetzen diese Clips die Reels: Der Feed zeigt dich selbst beim Scrollen.
const CLIP_DAUER = 3000; // ms pro Clip
const CLIPS_MAX = 40; // mehr wird nicht aufgenommen (Speicher)
const FEED_ENDE_NACH = 2 * 60 * 1000; // ms ab Start
const eigeneClips = []; // Blob-URLs in Aufnahme-Reihenfolge
const clipVideos = new Set(); // Reels, die schon ein eigener Clip sind
let nimmtAuf = false;
let feedIstSpiegel = false;

function clipFormat() {
	if (!window.MediaRecorder) return null;
	// VP8 zuerst: braucht beim Aufnehmen deutlich weniger Rechenleistung als VP9, damit der Ton nicht stockt.
	return ['video/webm;codecs=vp8', 'video/webm', 'video/mp4']
		.find((format) => MediaRecorder.isTypeSupported(format)) ?? '';
}

function nehmeClipAuf() {
	const stream = kameraVideo.srcObject;
	const format = clipFormat();
	if (nimmtAuf || feedIstSpiegel || !stream || format === null || eigeneClips.length >= CLIPS_MAX) return;
	let recorder;
	try {
		recorder = new MediaRecorder(stream, { ...(format && { mimeType: format }), videoBitsPerSecond: 1500000 });
	} catch (error) {
		console.info('Clip konnte nicht aufgenommen werden.', error);
		return;
	}
	const teile = [];
	nimmtAuf = true;
	recorder.addEventListener('dataavailable', (event) => {
		if (event.data.size) teile.push(event.data);
	});
	recorder.addEventListener('stop', () => {
		nimmtAuf = false;
		if (teile.length) eigeneClips.push(URL.createObjectURL(new Blob(teile, { type: recorder.mimeType })));
	});
	recorder.start();
	window.setTimeout(() => { if (recorder.state !== 'inactive') recorder.stop(); }, CLIP_DAUER);
}

// Tauscht alle Reels gegen eigene Clips, außer dem, das gerade läuft oder als Nachhall klingt.
// Wird nach dem Wechsel bei jedem Reel erneut aufgerufen, bis alle getauscht sind.
function wandleFeedUm() {
	if (!feedIstSpiegel || !eigeneClips.length) return;
	videos.forEach((video, index) => {
		if (clipVideos.has(video) || video === aktivesVideo || video === nachhallVideo) return;
		clipVideos.add(video);
		video.closest('.reel').classList.add('eigener-clip');
		video.src = eigeneClips[index % eigeneClips.length];
		video.preload = 'auto';
	});
	updateVideoOpacity();
}

// Musik für den Spiegel-Feed: startet beim ersten eigenen Clip, blendet weich ein und läuft dann in Schleife.
// Läuft über masterGain, damit der Ton-Knopf sie mit ausschaltet.
const MUSIK_EINBLENDEN = 2; // Sekunden (Zeitkonstante ca. ein Drittel davon)
const musik = new Audio('music.wav');
musik.loop = true;
musik.preload = 'auto';
let musikGain = null;

function starteMusik() {
	if (musikGain || !audioCtx) return;
	musikGain = audioCtx.createGain();
	musikGain.gain.value = 0;
	audioCtx.createMediaElementSource(musik).connect(musikGain).connect(masterGain);
	musik.play().then(() => {
		musikGain.gain.setTargetAtTime(1, audioCtx.currentTime, MUSIK_EINBLENDEN / 3);
	}).catch((error) => console.error('Musik konnte nicht abgespielt werden.', error));
}

// Kommentarspalte: öffnet sich von selbst, wenn eine Weile nicht gescrollt wird.
// Inhalt bricht mit der Tiefe: erst belanglos, dann Fragen an die Person, bei tiefe 1 leer + Spiegelbild.
const kommentarSpalte = document.querySelector('#kommentare');
const kommentarListe = document.querySelector('#kommentarListe');
const kommentareLeer = document.querySelector('#kommentareLeer');
const kommentarSpiegel = document.querySelector('#kommentarSpiegel');
const RUHE_BIS_KOMMENTARE = 9000; // ms ohne Scrollen, dann öffnet sich die Spalte
const KOMMENTARE_MAX = 8; // bei tiefe 0; wird mit der Tiefe weniger, bei 1 keiner
let kommentareOffen = false;
let ruheTimer = null;

const BELANGLOSE_KOMMENTARE = [
	'😂😂', 'wer noch 2026 hier?', '🔥🔥🔥', 'nicht ich die das 5x geschaut hat', 'das ende 💀',
	'markiert eure beste freundin', 'okay aber der sound', '😭😭😭', 'warum ist das so wahr',
	'erster', 'ich kann nicht mehr 😂', 'kommt jemand von tiktok?', 'same', 'der algorithmus kennt mich',
	'teil 2 pls', 'ich fühl mich angegriffen', '❤️', 'hahahahaha', 'zu real', 'wer ist auch um 3 uhr noch wach',
];
const NAMEN = [
	'lena.mrx', 'jonas_k', 'mia.lou', 'tim.official', 'sophie__b', 'leonie.jpg', 'ben.wtf', 'emma_rs',
	'nico.mp4', 'hannah.z', 'luca_99', 'paula.vibes', 'finn.x', 'clara_lu', 'noah.raw', 'marie.ok',
];
// Fragen an die Person. Funktionen werden beim Öffnen ausgewertet, damit Zeit und Anzahl stimmen.
const FRAGEN = [
	'Wie lange schaust du schon?',
	'Weißt du noch, was das letzte Reel war?',
	() => `Das war dein ${playedVideos.size}. Reel. An wie viele erinnerst du dich?`,
	() => `Seit ${formatZeit(Math.floor((Date.now() - startZeit) / 1000))} hier. Wofür?`,
	'Wonach suchst du eigentlich?',
	'Wann hast du zuletzt nach oben geschaut?',
	'Merkst du, dass du lächelst?',
	'Wem schaust du gerade zu?',
	'Was wolltest du eigentlich machen, bevor du angefangen hast?',
	'Hörst du noch hin?',
	'Wie sitzt du gerade?',
	'Wann hörst du auf?',
];

function mische(liste) {
	const kopie = [...liste];
	for (let i = kopie.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1));
		[kopie[i], kopie[j]] = [kopie[j], kopie[i]];
	}
	return kopie;
}

function erzeugeKommentare() {
	const anzahl = Math.round(KOMMENTARE_MAX * (1 - tiefe));
	const belanglos = mische(BELANGLOSE_KOMMENTARE);
	const fragen = mische(FRAGEN);
	const namen = mische(NAMEN);
	const elemente = [];
	for (let i = 0; i < anzahl; i += 1) {
		// Je tiefer, desto wahrscheinlicher ist ein Kommentar eine Frage an die Person.
		const istFrage = Math.random() < tiefe && fragen.length;
		const text = istFrage ? fragen.pop() : belanglos.pop();
		const li = document.createElement('li');
		li.className = istFrage ? 'kommentar frage' : 'kommentar';
		li.style.animationDelay = `${150 + i * 120}ms`;
		const avatar = document.createElement('span');
		avatar.className = 'kommentar-avatar';
		const inhalt = document.createElement('div');
		const name = document.createElement('span');
		name.className = 'kommentar-name';
		name.textContent = istFrage ? '???' : namen[i % namen.length];
		const satz = document.createElement('span');
		satz.className = 'kommentar-text';
		satz.textContent = typeof text === 'function' ? text() : text;
		inhalt.append(name, satz);
		li.append(avatar, inhalt);
		elemente.push(li);
	}
	kommentarListe.replaceChildren(...elemente);
	kommentareLeer.hidden = anzahl > 0;
	kommentarSpalte.style.setProperty('--spiegel', String(tiefe * tiefe));
}

function oeffneKommentare() {
	if (kommentareOffen || !gestartet) return;
	kommentareOffen = true;
	window.clearTimeout(ruheTimer);
	erzeugeKommentare();
	if (kameraVideo.srcObject && kommentarSpiegel.srcObject !== kameraVideo.srcObject) {
		kommentarSpiegel.srcObject = kameraVideo.srcObject;
		kommentarSpiegel.play().catch(() => {});
	}
	kommentarSpalte.classList.add('offen');
	kommentarSpalte.setAttribute('aria-hidden', 'false');
}

function schliesseKommentare() {
	if (!kommentareOffen) return;
	kommentareOffen = false;
	kommentarSpalte.classList.remove('offen');
	kommentarSpalte.setAttribute('aria-hidden', 'true');
	starteRuheTimer();
}

// Jede Scroll-Bewegung setzt den Timer zurück.
function starteRuheTimer() {
	window.clearTimeout(ruheTimer);
	if (gestartet && !kommentareOffen) ruheTimer = window.setTimeout(oeffneKommentare, RUHE_BIS_KOMMENTARE);
}

kommentarSpalte.addEventListener('click', schliesseKommentare);
kommentarSpalte.addEventListener('wheel', (event) => {
	event.preventDefault();
	if (Math.abs(event.deltaY) >= 8) schliesseKommentare();
}, { passive: false });
// Touch-Scrollen auf dem Handy läuft nicht über moveReel.
feed.addEventListener('scroll', () => {
	if (kommentareOffen) schliesseKommentare();
	else starteRuheTimer();
}, { passive: true });

function beendeFeed() {
	if (!eigeneClips.length) return; // ohne Kamera bleibt der Feed, wie er ist
	feedIstSpiegel = true;
	wandleFeedUm();
}

setSound(soundEnabled);
setTiefe(0);

// Hall: Impulsantwort aus exponentiell abklingendem Rauschen, einmal erzeugt und von allen Ketten genutzt.
function erzeugeImpulsantwort(ctx, dauer = 3.5, abklingen = 3) {
	const laenge = Math.floor(ctx.sampleRate * dauer);
	const buffer = ctx.createBuffer(2, laenge, ctx.sampleRate);
	for (let kanal = 0; kanal < 2; kanal += 1) {
		const daten = buffer.getChannelData(kanal);
		for (let i = 0; i < laenge; i += 1) {
			daten[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / laenge, abklingen);
		}
	}
	return buffer;
}

// Ein gemeinsamer Hall für alle Reels. Ein Convolver pro Reel war zu viel Rechenlast:
// Ab Brechungsbeginn hat der Ton in Chrome gestockt. Nebeneffekt: Ausgeblendete Reels klingen natürlich aus.
let hallBus = null;
function holeHall() {
	if (!hallBus) {
		hallBus = audioCtx.createConvolver();
		hallBus.buffer = impulsantwort;
		hallBus.connect(masterGain);
	}
	return hallBus;
}

// Kette pro Video: Quelle → Lowpass → Panner → Delay → Kanal-Gain → Dry (→ Master) / Wet (→ gemeinsamer Hall).
// createMediaElementSource darf pro Video nur einmal aufgerufen werden, deshalb die Map.
function holeKette(video) {
	if (!audioCtx) return null;
	let kette = ketten.get(video);
	if (kette) return kette;

	const quelle = audioCtx.createMediaElementSource(video);
	const filter = audioCtx.createBiquadFilter();
	filter.type = 'lowpass';
	filter.Q.value = -3.01; // Lowpass-Q ist in dB: -3 dB = Butterworth, flach ohne Resonanzbuckel
	const panner = audioCtx.createPanner();
	panner.panningModel = 'equalpower';
	panner.distanceModel = 'inverse';
	panner.refDistance = 1;
	const delay = audioCtx.createDelay(2);
	const kanal = audioCtx.createGain();
	const dry = audioCtx.createGain();
	const wet = audioCtx.createGain();

	// Kanal-Gain sitzt vor dem Dry/Wet-Split: Ausblenden und Nachhall-Pegel wirken auf beide Wege.
	// Der Wet-Weg geht in den gemeinsamen Hall, statt dass jedes Reel einen eigenen Convolver bekommt.
	quelle.connect(filter).connect(panner).connect(delay).connect(kanal);
	kanal.connect(dry).connect(masterGain);
	kanal.connect(wet).connect(holeHall());

	kette = { filter, panner, delay, dry, wet, kanal };
	ketten.set(video, kette);
	stelleKetteEin(video, true);
	return kette;
}

// Überträgt die Tonbrechung des Reels auf die Kette. sofort = Werte springen (nur wenn kein Ton läuft), sonst weich gleiten.
function stelleKetteEin(video, sofort = false) {
	const kette = ketten.get(video);
	if (!kette) return;
	const jetzt = audioCtx.currentTime;
	const setze = (param, wert, zeitkonstante) => {
		if (sofort) {
			param.cancelScheduledValues(jetzt);
			param.setValueAtTime(wert, jetzt);
		} else {
			param.setTargetAtTime(wert, jetzt, zeitkonstante);
		}
	};
	const nachhall = video === nachhallVideo;
	const stufe = tonTiefe(video); // pro Reel statt globaler tiefe
	const hallAnteil = 0.6 * stufe; // bei stufe 1 bleiben 40 % direkter Ton
	// Kreisbahn mit Radius 1 um die Hörerin: vorne (0°) → hinten-seitlich (135°). Abstand bleibt 1, also keine Pegeländerung.
	const winkel = stufe * 135 * Math.PI / 180;
	const x = Math.sin(winkel);
	const z = -Math.cos(winkel);

	// Bei stufe 0 equalpower: Stereo läuft unverändert durch. HRTF erst, wenn es nach hinten geht.
	// Gewechselt wird nur, wenn kein Ton durch die Kette läuft, sonst könnte es knacken.
	const modell = stufe > 0 ? 'HRTF' : 'equalpower';
	if ((sofort || video.paused) && kette.panner.panningModel !== modell) kette.panner.panningModel = modell;

	setze(kette.filter.frequency, 18000 * Math.pow(800 / 18000, stufe), 0.4);
	if (kette.panner.positionX) {
		setze(kette.panner.positionX, x, 0.6);
		setze(kette.panner.positionY, 0, 0.6);
		setze(kette.panner.positionZ, z, 0.6);
	} else {
		kette.panner.setPosition(x, 0, z);
	}
	setze(kette.delay.delayTime, 0.6 * stufe, 1);
	setze(kette.dry.gain, nachhall ? 0.08 : 1 - hallAnteil, 0.4);
	setze(kette.wet.gain, nachhall ? 1 : hallAnteil, 0.4);
	setze(kette.kanal.gain, nachhall ? 0.35 : 1, 0.4);
}

// Erst ausblenden, dann pausieren, damit nichts knackt.
function leisePausieren(video) {
	const kette = ketten.get(video);
	if (!kette || video.paused) {
		video.pause();
		return;
	}
	kette.kanal.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04);
	window.setTimeout(() => {
		if (video !== aktivesVideo && video !== nachhallVideo) video.pause();
	}, 200);
}

function playReel(reel) {
	const video = reel.querySelector('video');
	zaehleGesehen(video);
	holeKette(video);
	nehmeClipAuf();
	starteRuheTimer();

	if (aktivesVideo && aktivesVideo !== video) {
		const vorheriges = aktivesVideo;
		if (istBlass(video)) {
			// Neues Reel ist blass: vorheriges läuft leise als Hall weiter, ein älterer Nachhall wird abgelöst.
			if (nachhallVideo && nachhallVideo !== vorheriges && nachhallVideo !== video) {
				const alterNachhall = nachhallVideo;
				nachhallVideo = vorheriges;
				leisePausieren(alterNachhall);
			} else {
				nachhallVideo = vorheriges;
			}
			stelleKetteEin(vorheriges);
		} else {
			// Neues Reel ist klar: kein Echo, ein laufender Nachhall wird mit ausgeblendet.
			nachhallVideo = null;
		}
	}
	if (nachhallVideo === video) nachhallVideo = null;
	aktivesVideo = video;

	videos.forEach((other) => {
		if (other !== video && other !== nachhallVideo) leisePausieren(other);
	});
	wandleFeedUm();
	if (clipVideos.has(video)) starteMusik();
	stelleKetteEin(video, video.paused);
	video.muted = !soundEnabled;
	video.play().then(() => reel.classList.remove('paused')).catch((error) => {
		reel.classList.add('paused');
		console.error('Reel konnte nicht abgespielt werden.', error);
	});
}

const observer = new IntersectionObserver((entries) => {
	if (!gestartet) return;
	entries.forEach((entry) => {
		const video = entry.target.querySelector('video');
		if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
			playReel(entry.target);
		} else {
			// Ab Brechungsbeginn läuft das verlassene Reel erst weiter. playReel entscheidet dann:
			// Ist das neue Reel blass, wird es zum Nachhall, sonst wird es leise pausiert.
			if (video === nachhallVideo || (video === aktivesVideo && tiefe > 0)) return;
			leisePausieren(video);
		}
	});
}, { threshold: [0, 0.65, 1] });

reels.forEach((reel) => observer.observe(reel));

function leseGespeicherteKamera() {
	try {
		return localStorage.getItem(KAMERA_SPEICHER);
	} catch {
		return null;
	}
}

async function holeKameras() {
	const geraete = await navigator.mediaDevices.enumerateDevices();
	return geraete.filter((geraet) => geraet.kind === 'videoinput');
}

// Füllt die Auswahl auf dem Startbildschirm. Ohne Kamera oder Freigabe bleibt sie einfach verborgen.
let kameraWahlWirdGefuellt = false;
async function fuelleKameraWahl() {
	if (gestartet || kameraWahlWirdGefuellt || !navigator.mediaDevices?.enumerateDevices) return;
	kameraWahlWirdGefuellt = true;
	try {
		let kameras = await holeKameras();
		// Namen und IDs gibt der Browser erst nach einer Freigabe heraus: einmal kurz anfragen.
		if (kameras.length && kameras.some((kamera) => !kamera.label || !kamera.deviceId)) {
			const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
			stream.getTracks().forEach((track) => track.stop());
			kameras = await holeKameras();
		}
		if (!kameras.length) {
			kameraWahlFeld.hidden = true;
			return;
		}
		const gespeichert = leseGespeicherteKamera();
		kameraWahl.replaceChildren(...kameras.map((kamera, index) => new Option(kamera.label || `Kamera ${index + 1}`, kamera.deviceId)));
		if (kameras.some((kamera) => kamera.deviceId === gespeichert)) kameraWahl.value = gespeichert;
		kameraWahlFeld.hidden = false;
	} catch {
		kameraWahlFeld.hidden = true;
	} finally {
		kameraWahlWirdGefuellt = false;
	}
}

kameraWahl.addEventListener('change', () => {
	try {
		localStorage.setItem(KAMERA_SPEICHER, kameraWahl.value);
	} catch {}
	// Nach der Mausauswahl den Fokus zurückgeben, damit 1/2 wieder den Feed starten.
	startKnopf.focus();
});

// Startet die gewählte Kamera; fällt auf die Standardkamera zurück, sonst läuft alles ohne Kamera weiter.
async function starteKamera() {
	if (!navigator.mediaDevices?.getUserMedia) return;
	const id = kameraWahl.value || leseGespeicherteKamera();
	const versuche = id ? [{ deviceId: { exact: id } }, true] : [true];
	for (const videoVorgabe of versuche) {
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ video: videoVorgabe, audio: false });
			kameraVideo.srcObject = stream;
			kameraVideo.play().catch(() => {});
			return;
		} catch (error) {
			if (error.name === 'NotAllowedError' || error.name === 'SecurityError') break;
		}
	}
	console.info('Keine Kamera verfügbar – der Feed läuft ohne Spiegel weiter.');
}

fuelleKameraWahl();
navigator.mediaDevices?.addEventListener?.('devicechange', fuelleKameraWahl);

startKnopf.addEventListener('click', () => {
	if (gestartet) return;
	gestartet = true;
	startZeit = Date.now();
	window.setInterval(aktualisiereZaehler, 1000);
	window.setTimeout(beendeFeed, FEED_ENDE_NACH);
	const AudioContextKlasse = window.AudioContext || window.webkitAudioContext;
	audioCtx = new AudioContextKlasse();
	audioCtx.resume();
	masterGain = audioCtx.createGain();
	masterGain.gain.value = soundEnabled ? 1 : 0;
	masterGain.connect(audioCtx.destination);
	impulsantwort = erzeugeImpulsantwort(audioCtx);
	starteKamera();
	app.inert = false;
	startScreen.classList.add('verlassen');
	window.setTimeout(() => startScreen.remove(), 700);
	playReel(reels[0]);
});

soundButton.addEventListener('click', () => setSound(!soundEnabled));

reels.forEach((reel) => {
	const video = reel.querySelector('video');
	const progress = reel.querySelector('.progress span');
	video.addEventListener('click', () => {
		if (video.paused) video.play().then(() => reel.classList.remove('paused')).catch((error) => {
			reel.classList.add('paused');
			console.error('Reel konnte nicht abgespielt werden.', error);
		});
		else { video.pause(); reel.classList.add('paused'); }
	});
	video.addEventListener('play', () => {
		zaehleGesehen(video);
		reel.classList.remove('paused');
	});
	video.addEventListener('pause', () => {
		if (reel.getBoundingClientRect().height > 0 && video.currentTime > 0) reel.classList.add('paused');
	});
	video.addEventListener('timeupdate', () => {
		if (video.duration) progress.style.width = `${video.currentTime / video.duration * 100}%`;
	});
	reel.querySelector('.like').addEventListener('click', (event) => {
		const button = event.currentTarget;
		button.classList.toggle('liked');
		const liked = button.classList.contains('liked');
		button.setAttribute('aria-pressed', liked);
		if (liked) {
			const reelBounds = reel.getBoundingClientRect();
			const buttonBounds = button.getBoundingClientRect();
			const hearts = document.createDocumentFragment();
			for (let row = 0; row < 4; row += 1) {
				for (let column = 0; column < 3; column += 1) {
					const heart = document.createElement('span');
					heart.className = 'floating-heart';
					heart.setAttribute('aria-hidden', 'true');
					heart.textContent = '♥';
					const horizontalScatter = (Math.random() - 0.5) * 38;
					const verticalScatter = (Math.random() - 0.5) * 16;
					heart.style.left = `${buttonBounds.left - reelBounds.left + buttonBounds.width / 2 + horizontalScatter}px`;
					heart.style.top = `${buttonBounds.top - reelBounds.top + buttonBounds.height / 2 - row * 13 + verticalScatter}px`;
					heart.style.setProperty('--heart-drift', `${2 + Math.random() * 4}px`);
					heart.style.animationDelay = `${row * 90 + column * 35 + Math.random() * 100}ms`;
					heart.addEventListener('animationend', () => heart.remove(), { once: true });
					hearts.append(heart);
				}
			}
			reel.append(hearts);
		}
	});
	reel.querySelector('[aria-label="Kommentieren"]').addEventListener('click', oeffneKommentare);
	reel.querySelector('.follow').addEventListener('click', (event) => {
		const button = event.currentTarget;
		const following = button.textContent === 'Gefolgt';
		button.textContent = following ? 'Folgen' : 'Gefolgt';
		button.setAttribute('aria-pressed', String(!following));
	});
	reel.querySelector('.share').addEventListener('click', async () => {
		try {
			if (navigator.share) await navigator.share({ title: 'Reel', url: location.href });
			else await navigator.clipboard.writeText(location.href);
		} catch (error) {
			if (error.name !== 'AbortError') console.error('Reel konnte nicht geteilt werden.', error);
		}
	});
});