const searchBar = document.getElementById("search-bar");


document.addEventListener("DOMContentLoaded", function() {
    
    searchBar.addEventListener("input", () => {
        onSearchChange();
    });
    
})

function onSearchChange() {
    const searchValue = searchBar.value.replaceAll(" ", "").toLowerCase();


    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const cardData = card.dataset.project;
        const cardName = cardData.replaceAll("-", "");
        if (cardName.toLowerCase().includes(searchValue)) {
            card.classList.remove("hide");
        }
        else {
            card.classList.add("hide");
        }
    });

}