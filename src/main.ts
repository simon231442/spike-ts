interface Word {
	readonly id: number;
	term: string;
	translation: string;
}

interface WordList {
	readonly id: number;
	title: string;
	words: Word[];
}

interface User {
	readonly id: number;
	username: string;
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

const apple: Word = { id: 1, term: "pomme", translation: "apple" };
const yellow: Word = { id: 2, term: "jaune", translation: "yellow" };
const snake: Word = { id: 3, term: "serpent", translation: "snake" };

const basicsList: WordList = { id: 1, title: "pojag", words: [apple, yellow, snake] };

const paul: User = { id: 1, username: "paul" };
const claudio: User = { id: 2, username: "claudio" };

const brascass: Group = {
	id: 1,
	name: "brascass",
	memberIds: [paul.id, claudio.id],
	listIds: [basicsList.id],
};

const paulOnApple: WordProgress = { userId: paul.id, wordId: apple.id, attemptCount: 10, successCount: 6 };

console.log(`la liste "${basicsList.title}" contient ${basicsList.words.length} mots`);
console.log(`son premier mot est ${basicsList.words[0].term}`);
console.log(`le groupe ${brascass.name} a ${brascass.memberIds.length} membres`);
console.log(`paul: ${paulOnApple.successCount}/${paulOnApple.attemptCount} sur "${apple.term}"`);
