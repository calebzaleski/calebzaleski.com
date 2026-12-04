// Home page tiles and quiz. The navbar is loaded by Index.js.

const el = id => document.getElementById(id);

function show(id, text, failed = false) {
    el(id).textContent = text;
    el(id).classList.toggle('failed', failed);
}

async function getJSON(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`${url} returned ${response.status}`);
    return response.json();
}

function tick() {
    const now = new Date();
    show('current-time', now.toLocaleTimeString());
    show('current-date', now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }));
}

async function loadVerse() {
    try {
        const data = await getJSON('https://beta.ourmanna.com/api/v1/get?format=json&order=daily');
        const { text, reference, version } = data.verse.details;
        show('verse', text);
        el('verse').classList.toggle('long', text.length > 170);
        show('verse-source', `${reference} (${version})`);
    } catch (error) {
        console.error(error);
        show('verse', 'Today’s verse didn’t load. Refresh to try again.', true);
    }
}

async function loadQuote() {
    try {
        const data = await getJSON('https://quoteoftheday.calebzaleski.com/daily_quote');
        const { quote, author } = data.quote;
        show('quote', `“${quote}”`);
        show('quote-source', author);
    } catch (error) {
        console.error(error);
        show('quote', 'Today’s quote didn’t load. Refresh to try again.', true);
    }
}

let hasNo = false;
async function loadNo() {
    try {
        const data = await getJSON('https://noas.calebzaleski.com/no');
        if (!data.reason) throw new Error('No reason in response');
        show('no', data.reason);
        hasNo = true;
    } catch (error) {
        console.error(error);
        // Keep the last one on screen if a later refresh fails
        if (!hasNo) show('no', 'Nothing to say no with right now. Trying again shortly.', true);
    }
}

async function loadStock() {
    try {
        const data = await getJSON('https://proxy.calebzaleski.com/stock/FBGRX');
        const quote = data['Global Quote'];
        const price = parseFloat(quote['05. price']);
        if (isNaN(price)) throw new Error('No price in response');
        show('FBGRX', `$${price.toFixed(2)}`);

        const change = parseFloat(quote['09. change']);
        if (!isNaN(change)) {
            const direction = change > 0 ? 'Up' : change < 0 ? 'Down' : 'No change';
            show('stock-change', change ? `${direction} $${Math.abs(change).toFixed(2)}` : direction);
        }
    } catch (error) {
        console.error(error);
        show('FBGRX', 'Price unavailable', true);
    }
}

// Phonetic alphabet quiz
const WORDS = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India',
    'Juliett', 'Kilo', 'Lima', 'Mike', 'November', 'Oscar', 'Papa', 'Quebec', 'Romeo', 'Sierra',
    'Tango', 'Uniform', 'Victor', 'Whiskey', 'X-ray', 'Yankee', 'Zulu'];
const SPELLINGS = { alfa: 'alpha', juliet: 'juliett', whisky: 'whiskey' };
const quiz = { total: 0, asked: 0, score: 0, tries: 0, word: '' };

function tidy(answer) {
    const word = answer.toLowerCase().replace(/[^a-z]/g, '');
    return SPELLINGS[word] || word;
}

function nextQuestion(feedback = '') {
    if (quiz.asked === quiz.total) return endQuiz(`${feedback} You got ${quiz.score} of ${quiz.total}.`);
    const choices = WORDS.filter(word => word !== quiz.word);
    quiz.word = choices[Math.floor(Math.random() * choices.length)];
    quiz.asked++;
    quiz.tries = 0;
    el('quiz-letter').textContent = quiz.word[0];
    el('quiz-answer').value = '';
    show('quiz-status', `${feedback} Question ${quiz.asked} of ${quiz.total}.`.trim());
    el('quiz-answer').focus();
}

function endQuiz(message) {
    show('quiz-status', message.trim());
    el('quiz-ask').hidden = true;
    el('quiz-start').hidden = false;
    el('quiz-start').querySelector('button').focus();
}

el('quiz-start').addEventListener('submit', event => {
    event.preventDefault();
    Object.assign(quiz, { total: Number(el('quiz-count').value), asked: 0, score: 0 });
    el('quiz-start').hidden = true;
    el('quiz-ask').hidden = false;
    nextQuestion();
});

el('quiz-ask').addEventListener('submit', event => {
    event.preventDefault();
    if (tidy(el('quiz-answer').value) === tidy(quiz.word)) {
        quiz.score++;
        nextQuestion('Correct.');
    } else if (++quiz.tries === 2) {
        nextQuestion(`${quiz.word[0]} is ${quiz.word}.`);
    } else {
        show('quiz-status', 'Not quite. One more try.');
        el('quiz-answer').select();
    }
});

el('quiz-stop').addEventListener('click', () => endQuiz('Quiz stopped.'));

tick();
setInterval(tick, 1000);
loadVerse();
loadQuote();
loadNo();
setInterval(loadNo, 25000);
loadStock();
