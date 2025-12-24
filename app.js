
const quotes = [
    {
        text: "Be yourself; everyone else is already taken.",
        author: "Oscar Wilde",
        likes: 0
    },
    {
        text: "The only limit to our realization of tomorrow is our doubts of today.",
        author: "Franklin D. Roosevelt",
        likes: 0
    },
    {
        text: "In the middle of every difficulty lies opportunity.",
        author: "Albert Einstein",
        likes: 0
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt",
        likes: 0
    },
    {
        text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "Winston Churchill",
        likes: 0
    },
    {
        text: "Happiness is not something ready made. It comes from your own actions.",
        author: "Dalai Lama",
        likes: 0
    }
];

let currentIndex = 0


let quoteText = document.getElementById('quote-text')
let quoteAuthor = document.getElementById('quote-author')
let likeBtn = document.getElementById('like-btn')
let unlikeBtn = document.getElementById('dislike-btn')
let nextBtn = document.getElementById('next-btn')
let topQuoteText = document.getElementById('top-quote-text')


function displayQuote(index) {
    quoteText.textContent = `${quotes[index].text}`
    quoteAuthor.textContent = `${quotes[index].author}`
    likeBtn.textContent = `${quotes[index].likes} Like`
}

function updateTopQuote() {
    const topQuote = quotes.reduce((prev, current) => {
        return (current.likes > prev.likes ? current : prev) 
    }, quotes[0])

    if (topQuote.likes > 0) {
        topQuoteText.textContent = `"${topQuote.text}" - ${topQuote.author} (${topQuote.likes} 👍)`;
    } else {
        topQuoteText.textContent = "No votes yet";
    }
}

likeBtn.addEventListener('click', () => {
    quotes[currentIndex].likes++;
    displayQuote(currentIndex);
    updateTopQuote();
})

unlikeBtn.addEventListener("click", () => {
    quotes[currentIndex].likes--;
    if (quotes[currentIndex].likes < 0) quotes[currentIndex].likes = 0;
    displayQuote(currentIndex);
    updateTopQuote();
});

nextBtn.addEventListener('click', () => {
    currentIndex = Math.floor(Math.random() * quotes.length)
    displayQuote(currentIndex);
})

displayQuote(currentIndex);
updateTopQuote();