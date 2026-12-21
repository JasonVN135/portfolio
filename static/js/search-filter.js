const searchBar = document.getElementById("search-bar");


document.addEventListener("DOMContentLoaded", function() {
    
    searchBar.addEventListener("input", () => {
        onSearchChange();
    });
    
})

/**
 * Apply the search bar filter to hide cards based on the user's inputs in the search bar.
 */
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