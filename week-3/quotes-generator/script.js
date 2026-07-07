const quote = document.getElementById("quote")
const author = document.getElementById("author")
const generateBtn = document.getElementById("generate-btn")

async function getQuote() {
    try {

    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();
    const { quote: randomquote, author: randomauthor} = data;
    quote.textContent = randomquote;
    author.textContent = `~ ${randomauthor}`;

    } catch (error) {
        quote.textContent = "Failed to load quote.";
        author.textContent = "";
        console.error(error);
    }
}

generateBtn.addEventListener("click", getQuote);

getQuote();