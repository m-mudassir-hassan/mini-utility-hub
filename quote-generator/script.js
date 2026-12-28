//All Quotes
const quotes = [
    { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { quote: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
    { quote: "What we think, we become.", author: "Buddha" },
    { quote: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { quote: "Well done is better than well said.", author: "Benjamin Franklin" },
    { quote: "Knowledge is power.", author: "Francis Bacon" },
    { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { quote: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
    { quote: "It is never too late to be what you might have been.", author: "George Eliot" },
    { quote: "Action is the foundational key to all success.", author: "Pablo Picasso" },
    { quote: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
    { quote: "If you can dream it, you can do it.", author: "Walt Disney" },
    { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
    { quote: "Everything you can imagine is real.", author: "Pablo Picasso" },
    { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { quote: "Difficulties in life are intended to make us better, not bitter.", author: "Dan Reeves" },
    { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
    { quote: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
    { quote: "Quality is not an act, it is a habit.", author: "Aristotle" },
    { quote: "Great minds discuss ideas; average minds discuss events; small minds discuss people.", author: "Eleanor Roosevelt" },
    { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { quote: "The best way out is always through.", author: "Robert Frost" },
    { quote: "Everything has beauty, but not everyone sees it.", author: "Confucius" },
    { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
    { quote: "Courage is grace under pressure.", author: "Ernest Hemingway" },
    { quote: "Nothing will work unless you do.", author: "Maya Angelou" }
];


let generateNewQuote = document.getElementById('new-quote');
let auther = document.getElementById("quote-author");
let quoteText = document.getElementById("quote-text");
let copyQuote = document.getElementById("copy-quote");

let curruntQuote = "The only way to do great work is to love what you do.";
let currentAuthur = "- Steve Jobs";

function generateQuote() {
    let randomNum = parseInt(((Math.random()) * 30));
    curruntQuote = (quotes[randomNum].quote);
    quoteText.innerText = (quotes[randomNum].quote);
    auther.innerText = quotes[randomNum].author;
    currentAuthur = quotes[randomNum].author;
};

function pressEnter(e) {
    if (e.key == 'Enter') {
        generateQuote();
    }
};
function copyQuoteFunction() {
    navigator.clipboard.writeText(`${curruntQuote}     -${currentAuthur}`);
}
generateNewQuote.addEventListener("click", () => {
    generateQuote();
});
copyQuote.addEventListener("click", () => {
    copyQuoteFunction();
})
document.addEventListener("keydown", pressEnter);

