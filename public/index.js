var allPlayers = [];


function init() {
    showLoadingIcon();
    fillPlayersArray();
    document.body.onload = function() {
        alert("Page has loaded dynamically!");
    };
}

function showLoadingIcon(){
    loaderIcon = document.getElementById("loadingIndicator");
    loadingTxt = document.getElementById("loadingTxt");
    loaderIcon.style.display = "block";
    loadingTxt.style.display = "block";
}

function hideLoadingIcon(){
    loaderIcon = document.getElementById("loadingIndicator");
    loadingTxt = document.getElementById("loadingTxt");
    loaderIcon.style.display = "none";
    loadingTxt.style.display = "none";
}

async function fillPlayersArray() {
    // making a fetch request via our server's proxy endpoint for api key security
    const response = await fetch('/get-all-players', { 
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });
    allPlayers = await response.json();
    allPlayers = allPlayers.players;
    console.log("all players fetched:", allPlayers);
    hideLoadingIcon();
    //console.log("num of players fetched is: ", allPlayers.length);
}

function Submit(event) {
    event.preventDefault(); // Prevent form submission
    position = document.getElementById("inputtedPosition").value;
    height = document.getElementById("inputtedHeight").value;
    weight = document.getElementById("inputtedWeight").value;
    country = document.getElementById("inputtedCountry").value;
    draftYear = document.getElementById("inputtedDraftYear").value;

    // TODO: search for the most relevant player based on these inputs
    findMostSimilarPlayer(position, height, weight, country, draftYear);
}

function findMostSimilarPlayer(position, height, weight, country, draftYear) {
    closestPlayer = allPlayers[0];
    closestPlayer.similarityScore = 50000; // start with a high score

    allPlayers.forEach(player => {
        let similarityScore = (player.position === position) ? 0 : 20; // 20 points if position doesn't match
        //similarityScore += (Math.abs(height - player.heightInInches)) * 10; // each inch off adds 10 points
        similarityScore += Math.abs(player.weight - weight); // each pound off adds 1 point
        similarityScore += (player.country === country) ? 0 : 10; // 10 points if country doesn't match
        similarityScore += (player.draft_year === draftYear) ? 0 : 10; // 10 points if draft year doesn't match

        console.log("Player:", player.first_name + " " + player.last_name, " has a score of:", similarityScore);

        if (similarityScore < closestPlayer.similarityScore) {
            closestPlayer = player;
            closestPlayer.similarityScore = similarityScore;
        }
    });
    displayResultantPlayer(closestPlayer);
    console.log("closest player details:", closestPlayer);
}

function displayResultantPlayer(player) {
    resultSection = document.getElementById("resultSection");
    resultPlayer = document.getElementById("resultPlayer");
    resultPlayer.innerHTML = player.first_name + " " + player.last_name;
    resultSection.style.display = "block";
}