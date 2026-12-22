let quotes = [
    {
        text: "You are allowed to grow at your own pace.",
        author: "A little reminder"
    },
    {
        text: "Small steps are still progress.",
        author: "Unknown"
    },
    {
        text: "Give yourself time to become.",
        author: "A little reminder"
    },
    {
        text: "Your journey does not have to look like anyone else's.",
        author: "Unknown"
    },
    {
        text: "There is beauty in beginning again.",
        author: "A little reminder"
    }
];

let button = document.getElementById("new-quote");
let quote = document.getElementById("quote");
let author = document.getElementById("author");
button.addEventListener("click", function() {

    let random = Math.floor(Math.random() * quotes.length);
    quote.innerText = quotes[random].text;
    author.innerText = "— " + quotes[random].author;
});