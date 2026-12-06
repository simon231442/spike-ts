type GlobalRole = "super-admin" | "moderator" | "user" | "guest";
type GroupRole = "admin" | "member";

interface Word {
	readonly id: number;
	term: string;
	translation: string;
}

interface WordList {
	readonly id: number;
	readonly ownerId: number;
	groupId: number | null;
	title: string;
	words: Word[];
}

interface Membership {
	readonly userId: number;
	groupId: number;
	role: GroupRole;
}

interface User {
	readonly id: number;
	username: string;
	role: GlobalRole;
	bio?: string;
}

interface Group {
	readonly id: number;
	name: string;
	memberIds: number[];
	listIds: number[];
}

// Practice stats belong to one user for one word, not to the shared word
interface WordProgress {
	userId: number;
	wordId: number;
	attemptCount: number;
	successCount: number;
}

function canEditList(user: User, list: WordList, membership: Membership | undefined): boolean {
	if (user.role === "super-admin" || user.role === "moderator") {
		return true;
	}
	if (user.role === "guest") {
		return false;
	}
	if (list.ownerId === user.id) {
		return true;
	}
	return (
		list.groupId !== null &&
		membership?.groupId === list.groupId &&
		membership.userId === user.id &&
		membership.role === "admin"
	);
}

const apple: Word = { id: 1, term: "pomme", translation: "apple" };
const yellow: Word = { id: 2, term: "jaune", translation: "yellow" };
const snake: Word = { id: 3, term: "serpent", translation: "snake" };

const paul: User = { id: 1, username: "paul", role: "super-admin" };
const sami: User = { id: 2, username: "sami", role: "moderator" };
const medi: User = { id: 3, username: "medi", role: "guest" };
const fefe: User = { id: 4, username: "fefe", role: "guest" };
const rosa: User = { id: 5, username: "rosa", role: "user" };
const ivan: User = { id: 6, username: "ivan", role: "user" };
const lena: User = { id: 7, username: "lena", role: "user" };
const omar: User = { id: 8, username: "omar", role: "user" };
const tara: User = { id: 9, username: "tara", role: "user" };

const fefeList: WordList = { id: 1, ownerId: fefe.id, groupId: 1, title: "fefe's words", words: [apple, yellow, snake] };

const rosaList: WordList = { id: 2, ownerId: rosa.id, groupId: null, title: "rosa's words", words: [apple] };

const brascass: Group = {
	id: 1,
	name: "brascass",
	memberIds: [paul.id, sami.id],
	listIds: [fefeList.id],
};

const ivanInBrascass: Membership = { userId: ivan.id, groupId: brascass.id, role: "admin" };
const lenaInBrascass: Membership = { userId: lena.id, groupId: brascass.id, role: "member" };
const taraInOtherGroup: Membership = { userId: tara.id, groupId: 2, role: "admin" };
const paulOnApple: WordProgress = { userId: paul.id, wordId: apple.id, attemptCount: 10, successCount: 6 };

console.log(`est-ce que ${paul.username} peut editer ${fefeList.title} : ${canEditList(paul, fefeList, undefined)}`);
console.log(`est-ce que ${sami.username} peut editer ${fefeList.title} : ${canEditList(sami, fefeList, undefined)}`);
console.log(`est-ce que ${fefe.username} peut editer ${fefeList.title} : ${canEditList(fefe, fefeList, undefined)}`);
console.log(`est-ce que ${rosa.username} peut editer ${rosaList.title} : ${canEditList(rosa, rosaList, undefined)}`);
console.log(`est-ce que ${ivan.username} peut editer ${fefeList.title} : ${canEditList(ivan, fefeList, ivanInBrascass)}`);
console.log(`est-ce que ${lena.username} peut editer ${fefeList.title} : ${canEditList(lena, fefeList, lenaInBrascass)}`);
console.log(`est-ce que ${omar.username} peut editer ${fefeList.title} : ${canEditList(omar, fefeList, undefined)}`);
console.log(`est-ce que ${tara.username} peut editer ${fefeList.title} : ${canEditList(tara, fefeList, taraInOtherGroup)}`);
