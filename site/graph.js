const outfits = "Two outfits in this character's file: the long-eared mask with a black robe, and the same mask with a red jacket. Only six characters have them.";
const rows = [
	{ hub: true, title: "CTZN, the Citizens", facts: [
		["What it is", "The name on the black banner in the ritual room and on the blade of the Tallaloko Knife."],
		["Where else", "A stone in the airport, dated March 21, 1963, was laid by \"the Citizens\". It covers messages for the year 2143."],
		["On Dalton Island", "Players read a large sign there as CITIZENS, in the same alphabet. The cabins at the Tallaloko resort are marked with it too."],
		["How sure", "The signs are in the files. The stone is from two guides, and the sign on Dalton from the players' map Hunters Journal."]
	] },
	{ name: "In the chat", note: "\"TALLALOKO LOVERS\", 5 members", kind: "is-chat", place: "for-chat" },
	{ id: "unknown", kind: "is-chat", row: 4, column: 1, title: "Three more members", role: "No names in the chat", dots: 3, unknown: true, facts: [
		["How we know", "The chat says it has 5 members. Only Node and ZB write in it."],
		["Who they could be", "Any of the other mask owners, for example Gil or Giorgio. That's a guess."],
		["Where", "On the computer in Node's house, 813, 439, 4"]
	] },
	{ id: "burg", kind: "is-chat", row: 4, column: 2, title: "Zanda Burg", role: "Burg Industries, five labs under the sea", facts: [
		["Tie to the group", "Writes in the chat as \"ZB\" and says yes to Tallaloko this weekend."],
		["What they bring", "Research on how to live longer, and reach on phones and news apps."],
		["Does the rock work?", "Probably. At the Sands of Time retirement home a woman stays young until she hands over her piece, 444, 4547, 4. No text there names Burg."],
		["What's missing", "I found no outfit file under this name, so no mask either."],
		["How sure", "The chat is in the files. Burg signs work emails as \"ZB\" too."]
	] },
	{ tie: ["burg", "node"], column: 2, title: "Node makes copies of Burg", facts: [
		["What the files say", "Burg asks Node for another copy of themself, \"same as before\". The last one is \"now unusable\", and the new one \"needs to feel pain\"."],
		["What Node gets", "A hit piece against the No Flushers, pushed on every phone app."],
		["How sure", "It's in the chat on Node's computer."]
	] },
	{ id: "node", kind: "is-mask", row: 4, column: 3, title: "Andrew Node", role: "Tech and sewage billionaire", shared: true, facts: [
		["Tie to the group", "The chat is on his computer, and he owns the mask, the robe and the red jacket."],
		["On the slides", "Best match for the man with the straw hat and the round glasses at the pool, slide 5. His glasses and face are the same in a phone post about him."],
		["What he brings", "Clones. A list on his computer shows 20 copies: 4 complete, 5 incomplete, 11 failed."],
		["Is he the leader?", "A news story says the No Flushers believe in a group of officials and business leaders \"led by tech titan Andrew Node\". No file proves it."],
		["Where", "His house on Starfish Island, 813, 439, 4"]
	] },
	{ name: "Owns the mask", note: "With a black robe and a red jacket, 6 people", kind: "is-mask", place: "for-mask", mask: true },
	{ tie: ["node", "camila"], column: 3, title: "In league, says a No Flusher", facts: [
		["What the files say", "A No Flusher calls her \"CORRUPTION QUEEN Camila Fuentes who is in LEAGUE with NODE\"."],
		["How sure", "It's one angry post, but the outfits back it up: both own the cult's mask."]
	] },
	{ id: "camila", kind: "is-mask", row: 4, column: 4, title: "Camila Fuentes", role: "Senator of Leonida, former pop star", facts: [
		["Tie to the group", "Her file has the same mask as the men, in a version made for a woman, with a black robe and with a red blazer."],
		["What she brings", "Political power. She can call off the police."],
		["How sure", "The outfits are in the files."]
	] },
	{ tie: ["camila", "giorgio"], column: 4, title: "Giorgio blackmails Camila", picture: "../images/hard-drive-video.jpg", facts: [
		["With what", "A video on the hard drive from the bag Jason and Lucia took. It shows her in the President's office with a man in a navy suit who puts his hands on her shoulders."],
		["Who is he?", "Almost certainly the President. The video was filmed in his office: the flag, plates and books behind her match the room in the files. His only full outfit is the same too: navy suit, white shirt, tie and a gold ring. His face never shows."],
		["What he wants", "She has to let him run a giant cocaine smuggling operation. Later he also has her stop the police search for Jason and Lucia."],
		["How sure", "The blackmail is in the game's own mission summaries. The office is proven by comparing the room with the video. That the man is the President himself is my reading."]
	] },
	{ id: "giorgio", kind: "is-mask", row: 4, column: 5, title: "Giorgio Gallo", role: "Shipping boss, owner of Bilgeco", now: "Presumed dead", facts: [
		["Tie to the group", outfits],
		["What he brings", "Ships, and the money from the cocaine on them."],
		["On the slides", "Best match for the man with the gold teeth and the gold patterned shirt on slide 9. Giorgio has gold teeth in almost every outfit."],
		["What happens to him", "He promises Jason and Lucia a pardon and then betrays them. After the attack on his penthouse, the news says he is presumed dead."],
		["How sure", "The outfits are in the files."]
	] },
	{ id: "gil", kind: "is-mask", row: 4, column: 6, title: "Gil Reynolds", role: "Porn mogul, owner of Booty Bang", now: "Robbed, can be killed", facts: [
		["Tie to the group", outfits],
		["On the slides", "He's the best match for the man with the cigar at the house party and for the man who stands over the body at the ritual. Of the five men, only he and Dante wear a chain necklace with the robe, and only he and Giorgio wear a chain bracelet with the red jacket."],
		["What happens to him", "His safe is stolen from his mansion. The game has two news stories about it: one where he lives and one where he dies."],
		["Also odd", "A phone post says he uses dolphin blood to look young."],
		["How sure", "The outfits are in the files. Who is who on the slides is my reading, because of the masks."]
	] },
	{ id: "dante", kind: "is-mask", row: 4, column: 7, title: "Dante Fresh", role: "Hip-hop mogul", now: "Arrested", facts: [
		["Tie to the group", outfits],
		["What he brings", "Parties and the music business."],
		["What happens to him", "He blackmails Royce Jones, the owner of the club VYB, until Jason and Dre'Quan steal the material from his mansion. He's arrested after a raid on his home."],
		["How sure", "The outfits are in the files."]
	] },
	{ id: "lambrini", kind: "is-mask", row: 4, column: 8, title: "Donatello Lambrini", role: "Movie star", now: "Survived the Vault attack", facts: [
		["Tie to the group", outfits],
		["What he brings", "Fame. The news follows everything he does."],
		["On the slides", "Best match for the man with open arms at the clubhouse. Lambrini has an outfit with the same dark cap and gray jacket."],
		["What happens to him", "He survives the attack on the nightclub Vault and then starts a charity."],
		["How sure", "The outfits are in the files."]
	] },
	{ name: "What happens to a guest", note: "One man, told by the slides on the projector", kind: "is-guest", place: "for-guest" },
	{ id: "station", kind: "is-guest", row: 6, column: 1, title: "Gas station", role: "Watched from behind a plant", slide: [0, 0], facts: [["Where", "The Atomic station by Lake Tallaloko, -1244, 7047, 29"]] },
	{ id: "bed", kind: "is-guest", row: 6, column: 2, title: "His bedroom", role: "Spied on through the blinds", slide: [1, 0], facts: [["Where", "Not found yet. It looks like a trailer or an RV."]] },
	{ id: "diner", kind: "is-guest", row: 6, column: 3, title: "Diner", role: "A blonde woman gets close", slide: [2, 0], facts: [["What it looks like", "She is the bait. The same woman seems to be next to him on the following slide. That's my reading."]] },
	{ id: "club", kind: "is-guest", row: 6, column: 4, title: "Clubhouse", role: "Welcomed like a friend", slide: [3, 0], facts: [["Who is there", "The man with open arms on the stairs looks like Donatello Lambrini."], ["Where", "The sign says Tallaloko Clubhouse. I haven't found its position."]] },
	{ id: "weekend", kind: "is-guest", row: 6, column: 5, title: "The weekend", role: "Pool, boat, guns and drinks", slide: [2, 1], facts: [["Slides", "5 to 9. He spends time with the rich and looks happy."], ["Who is there", "The man with the straw hat on slide 5 looks like Andrew Node. The man in the red shirt looks like Giorgio Gallo. He's also on slide 9, with gold teeth."]] },
	{ id: "party", kind: "is-guest", row: 6, column: 6, title: "House party", role: "The masks come out", slide: [1, 2], facts: [["What links it to the members", "The long-eared masks and red jackets here are the same ones the six members own."]] },
	{ id: "fire", kind: "is-guest", row: 6, column: 7, title: "Bonfire", role: "He dances between them", slide: [2, 2], facts: [["Slides", "11. He's in his underwear, and everyone else around the fire wears a mask."]] },
	{ id: "ritual", kind: "is-guest", row: 6, column: 8, title: "The ritual", role: "A knife in his chest", end: true, picture: "../images/ritual-knife-slide.jpg", facts: [
		["What links it to the members", "The people over him wear the mask and the black robe. The banner and the knife have the four signs."],
		["Where the knife is now", "Upstairs in Evergreen Cabin, -1877, 7022, 57. The code is 7304."],
		["How sure", "The slide is in the files. That he dies is my reading."]
	] },
	{ name: "Around the group", note: "They help, sell to them or want to get in", kind: "is-trunk", place: "for-around" },
	{ id: "benji", kind: "is-trunk", row: 8, column: 1, title: "Benji", role: "Burg's contact in the media", facts: [["What the files say", "Node asks Burg: \"You know Benji right?\" He wants a hit piece on the No Flushers."], ["How sure", "In the chat. There's only a first name."]] },
	{ id: "initiate", kind: "is-trunk", row: 8, column: 2, title: "\"Initiate\"", role: "Waits to be let in", facts: [["What the files say", "They ask Node how they will know. He answers \"You'll know when we're ready\" and sends the riddle."], ["What it could mean", "A new member, or the next victim. That's a guess."]] },
	{ id: "blonde", kind: "is-trunk", row: 8, column: 3, title: "The blonde woman", role: "Brings in the guest", slide: [2, 0], facts: [["What the slides show", "She's with him at the diner, and seems to be there at the clubhouse too."], ["How sure", "Her name isn't known. That she's the bait is my reading."]] },
	{ id: "alpha", kind: "is-trunk", row: 8, column: 4, title: "@alphabajones", role: "Posts their riddle online", facts: [["What the files say", "The same four lines Node sends to \"Initiate\" are posted by this account under three phone posts: about the amphitheater, the ley lines and the cloning."], ["How sure", "In the files. Who runs the account isn't known."]] },
	{ id: "kenton", kind: "is-trunk", row: 8, column: 5, title: "Kenton Rees", role: "Sells meteorites, maybe to them", picture: "../images/kenton-photo.jpg", facts: [
		["What he does", "He buys meteorites from the player and sells them on Lifeinvader Marketplace to people who believe they boost vitality. Burg searches the sea floor for the same rock to live longer."],
		["The photo", "It hangs in his shop. The woman in the black suit looks like Senator Camila Fuentes. That's my reading."],
		["How sure", "No file says the cult buys from him. He has no mask, so he's probably just the seller."],
		["Where", "Island Dreams in Key Lento, -2028, -5712, 3"]
	] },
	{ name: "Who got close", note: "They know too much", kind: "is-trunk", place: "for-close" },
	{ id: "flushers", kind: "is-trunk", row: 8, column: 6, title: "No Flushers", role: "Say Node clones people", facts: [["What they know", "They're right about the clones: the list is on Node's computer."], ["What happens to them", "Node plans a hit piece. One of them suddenly takes everything back after going to his house."]] },
	{ id: "fielding", kind: "is-trunk", row: 8, column: 7, title: "Marcus Fielding", role: "Cracked part of the alphabet", facts: [["What he knows", "He saw that the signs at Tallaloko and Dalton Island are the same. His email has the letters A to J."], ["Where", "Back office of Poppers, -4931, -3420, 3"]] },
	{ id: "cabal", kind: "is-trunk", row: 8, column: 8, title: "@CabalCuckster02", role: "Filmed a sacrifice, now dead", facts: [["What the files say", "Account deleted, arrested, put in a psychiatric ward, then he \"shot himself in the back of his head\"."], ["Where he filmed it", "Tallaloko Amphitheater, -2485, 7052, 132"]] }
];

// Where each dot and each underlined link leads for the whole story.
const pages = {
	hub: ["Alphabet", "alphabet.html"],
	unknown: ["Members", "members.html#the-group-chat"],
	burg: ["Meteorites", "meteorites.html"],
	node: ["Clones", "clones.html"],
	camila: ["Hard drive video", "hard-drive-video.html"],
	giorgio: ["Hard drive video", "hard-drive-video.html#why-does-giorgio-turn-on-jason-and-lucia"],
	gil: ["Members", "members.html"],
	dante: ["Members", "members.html"],
	lambrini: ["Members", "members.html"],
	station: ["Places", "places.html"],
	bed: ["The slides", "slides.html"],
	diner: ["The slides", "slides.html"],
	club: ["The slides", "slides.html"],
	weekend: ["The slides", "slides.html"],
	party: ["The slides", "slides.html"],
	fire: ["The slides", "slides.html"],
	ritual: ["Places", "places.html"],
	benji: ["Clones", "clones.html#nodes-computer"],
	initiate: ["Alphabet", "alphabet.html"],
	blonde: ["The slides", "slides.html"],
	alpha: ["Alphabet", "alphabet.html"],
	kenton: ["Meteorites", "meteorites.html"],
	flushers: ["Clones", "clones.html"],
	fielding: ["Alphabet", "alphabet.html"],
	cabal: ["Places", "places.html"],
	"burg-node": ["Clones", "clones.html#nodes-computer"],
	"node-camila": ["Members", "members.html#ties-between-members"],
	"camila-giorgio": ["Hard drive video", "hard-drive-video.html"]
};

const map = document.getElementById("map");
const details = document.getElementById("details");
const dots = new Map();
const ties = [];

function element(tag, className, text) {
	const node = document.createElement(tag);
	if (className) node.className = className;
	if (text) node.textContent = text;
	return node;
}

function showDetails(button, entry) {
	const list = element("dl");
	for (const [label, value] of entry.facts) {
		const group = element("div");
		group.append(element("dt", "", label), element("dd", "", value));
		list.append(group);
	}
	const heading = entry.tie ? entry.tie.map(id => rows.find(row => row.id === id).title).join(" and ") : entry.title;
	details.replaceChildren(element("h3", "", heading));
	if (entry.slide) {
		const slide = element("div", "slide");
		slide.style.setProperty("--across", entry.slide[0]);
		slide.style.setProperty("--down", entry.slide[1]);
		details.append(slide);
	}
	if (entry.picture) {
		const picture = element("img", "picture");
		picture.src = entry.picture;
		picture.alt = "";
		details.append(picture);
	}
	const [pageTitle, address] = pages[entry.hub ? "hub" : entry.tie ? entry.tie.join("-") : entry.id];
	const more = element("a", "", pageTitle);
	more.href = address;
	const line = element("p", "read-more", "More in ");
	line.append(more);
	details.append(list, line);
	details.setAttribute("aria-label", heading);
	details.showPopover();
	const from = button.getBoundingClientRect();
	const size = details.getBoundingClientRect();
	const left = Math.min(Math.max(16, from.left), document.documentElement.clientWidth - size.width - 16);
	const below = from.bottom + 8;
	const top = below + size.height + 16 < innerHeight ? below : Math.max(16, Math.min(from.top - size.height - 8, innerHeight - size.height - 16));
	details.style.inset = `${top}px auto auto ${left}px`;
}

function drawMap() {
	const down = getComputedStyle(map).getPropertyValue("--flow").trim() === "down";
	const box = map.getBoundingClientRect();
	const place = node => {
		const r = node.getBoundingClientRect();
		return { x: Math.round(r.left - box.left + r.width / 2), y: Math.round(r.top - box.top + r.height / 2), top: r.top - box.top, bottom: r.bottom - box.top };
	};
	const at = new Map([...dots].map(([id, node]) => [id, place(node)]));
	const hub = place(map.querySelector(".hub"));
	const paths = [];
	const add = (kind, d) => paths.push(`<path class="${kind}" d="${d}"/>`);
	const straight = (kind, from, to) => add(kind, `M${at.get(from).x} ${at.get(from).y} L${at.get(to).x} ${at.get(to).y}`);
	const first = at.get("unknown");
	const node = at.get("node");
	const last = at.get("lambrini");
	const party = at.get("party");
	const ritual = at.get("ritual");
	const r = 22;
	if (down) {
		add("is-trunk", `M${first.x} ${hub.bottom + 4} V${first.y}`);
	} else {
		add("is-trunk", `M${node.x} ${hub.bottom + 4} V${node.y}`);
		const left = 3;
		const right = Math.round(box.width) - 3;
		const around = at.get("benji");
		const close = at.get("cabal");
		add("is-trunk", `M${first.x} ${first.y} H${left + r} Q${left} ${first.y} ${left} ${first.y + r} V${around.y - r} Q${left} ${around.y} ${left + r} ${around.y} H${around.x}`);
		add("is-trunk", `M${ritual.x} ${ritual.y} H${right - r} Q${right} ${ritual.y} ${right} ${ritual.y + r} V${close.y - r} Q${right} ${close.y} ${right - r} ${close.y} H${close.x}`);
	}
	straight("is-trunk", "benji", "kenton");
	straight("is-trunk", "flushers", "cabal");
	straight("is-guest", "station", "ritual");
	straight("is-chat", "unknown", "node");
	straight("is-mask", "node", "lambrini");
	if (down) {
		add("is-mask", `M${last.x} ${last.y} V${party.y - r} Q${last.x} ${party.y} ${last.x + r} ${party.y} H${party.x}`);
	} else {
		const right = Math.round(box.width) - 3;
		const turn = Math.round(place(map.querySelector(".for-guest")).bottom - 24);
		add("is-mask", `M${last.x} ${last.y} H${right - r} Q${right} ${last.y} ${right} ${last.y + r} V${turn - r} Q${right} ${turn} ${right - r} ${turn} H${party.x + r} Q${party.x} ${turn} ${party.x} ${turn + r} V${party.y}`);
		for (const [from, to] of ties) {
			const a = at.get(from);
			const b = at.get(to);
			add("is-tie", `M${a.x + 14} ${a.y - 14} Q${(a.x + b.x) / 2} ${a.y - 62} ${b.x - 14} ${b.y - 14}`);
		}
	}
	map.querySelector(".map-lines").innerHTML = paths.join("");
}

const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
svg.setAttribute("class", "map-lines");
svg.setAttribute("aria-hidden", "true");
map.append(svg);
for (const entry of rows) {
	if (entry.name) {
		const box = element("div", `line-name ${entry.kind} ${entry.place}`);
		const text = element("div");
		text.append(element("h2", "", entry.name), element("p", "", entry.note));
		box.append(text);
		if (entry.mask) {
			const mask = element("img");
			mask.src = "mask.png";
			mask.alt = "The cult's long-eared mask";
			box.prepend(mask);
		}
		map.append(box);
		continue;
	}
	const button = element("button", entry.hub ? "hub" : entry.tie ? "tie" : `station ${entry.kind}`);
	button.type = "button";
	button.addEventListener("click", () => showDetails(button, entry));
	if (entry.column) button.style.setProperty("--column", entry.column);
	if (entry.row) button.style.setProperty("--row", entry.row);
	if (entry.hub) {
		button.append(element("span", "signs"), element("strong", "", entry.title));
	} else if (entry.tie) {
		button.textContent = entry.title;
		ties.push(entry.tie);
	} else {
		button.dataset.station = entry.id;
		button.classList.toggle("is-shared", Boolean(entry.shared));
		button.classList.toggle("is-unknown", Boolean(entry.unknown));
		button.classList.toggle("is-end", Boolean(entry.end));
		const group = element("span", "dots");
		for (let count = entry.dots || 1; count > 0; count--) group.append(element("span", "dot"));
		button.append(group, element("span", "name", entry.title), element("span", "role", entry.role));
		if (entry.now) button.append(element("span", "now", entry.now));
		dots.set(entry.id, group.firstChild);
	}
	map.append(button);
}
new ResizeObserver(drawMap).observe(map);
document.fonts.ready.then(drawMap);
