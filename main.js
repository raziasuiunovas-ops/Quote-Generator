
const quoteText = document.getElementById('quoteDisplay');
const quoteAuthor = document.getElementById('authorDisplay');
const quoteBtn = document.getElementById('quoteBtn');

const _baseUrl = 'https://dummyjson.com/quotes';


function getQuote() {
    fetch(_baseUrl)
        .then(response => response.json())
        .then(data => {
            
            const randomIndex = Math.floor(Math.random() * data.quotes.length);
            const randomQuote = data.quotes[randomIndex];

            showQuote(randomQuote);
        });
}

quoteBtn.addEventListener('click', () => {
    quoteText.innerHTML = '';
    quoteAuthor.innerHTML = '';

    getQuote();
});

function showQuote(quote) {
    quoteText.innerHTML = `<p>"${quote.quote}"</p>`;
    quoteAuthor.innerHTML = `<h3>— ${quote.author}</h3>`;
}

