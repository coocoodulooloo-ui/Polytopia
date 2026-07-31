let cityAmount = 5;

let stars = 0;

let cityLevels = {};

let selectedCity = 0;


let currentChoice = "";

let lastTurnChoice = "";

let workshopLevel = 0;

let turn = 1;




const citiesMenu = document.getElementById("citiesMenu");

const levelsScreen = document.getElementById("levelsScreen");

const mainScreen = document.getElementById("mainScreen");


const cityList = document.getElementById("cityList");

const levelList = document.getElementById("levelList");

const levels = document.getElementById("levels");


const starAmount = document.getElementById("starAmount");


const choiceBox = document.getElementById("choiceBox");

const workshopButton = document.getElementById("workshopButton");

const starsButton = document.getElementById("starsButton");







function showCities(){


    citiesMenu.innerHTML = "<h3>Select Cities</h3>";



    for(let i = 1; i <= 30; i++){


        let city = document.createElement("div");


        city.className = "city";


        city.innerHTML = i + " Cities";



        city.onclick = function(){


            cityAmount = i;


            citiesMenu.classList.add("hidden");


        };



        citiesMenu.appendChild(city);


    }



    citiesMenu.classList.toggle("hidden");


}








function showLevels(){


    mainScreen.classList.add("hidden");


    levelsScreen.classList.remove("hidden");


    citiesMenu.classList.add("hidden");



    cityList.innerHTML = "";



    for(let i = 1; i <= cityAmount; i++){


        let city = document.createElement("button");


        city.innerHTML = "City " + i;



        city.onclick = function(){


            selectedCity = i;


            showCityLevels();


        };



        cityList.appendChild(city);


    }


}









function showCityLevels(){


    levelList.classList.remove("hidden");


    levels.innerHTML = "";



    if(!cityLevels[selectedCity]){


        cityLevels[selectedCity] = 1;


    }



    let currentLevel = cityLevels[selectedCity];



    let levelButton = document.createElement("button");



    levelButton.className = "levelButton";


    levelButton.innerHTML = "Level " + currentLevel;



    levelButton.onclick = function(){



        if(currentLevel === 2){


            openChoices(true);


        }


        else if(currentLevel === 3){


            openChoices(false);


        }


        else{


            completeLevel();


        }


    };



    levels.appendChild(levelButton);



}









function openChoices(showWorkshop){



    choiceBox.classList.remove("hidden");



    if(showWorkshop){


        workshopButton.style.display = "flex";


    }

    else{


        workshopButton.style.display = "none";


    }



    starsButton.style.display = "flex";


}









function chooseWorkshop(){


    currentChoice = "Workshop";



    workshopLevel++;



    alert("Workshop upgraded! Level " + workshopLevel);



    workshopButton.classList.add("selected");


    starsButton.classList.remove("selected");



    choiceBox.classList.add("hidden");


}









function chooseStars(){


    currentChoice = "Stars";



    starsButton.classList.add("selected");


    workshopButton.classList.remove("selected");



    choiceBox.classList.add("hidden");


}









function endTurn(){



    // Save choice for next turn

    lastTurnChoice = currentChoice;



    // Clear current choice

    currentChoice = "";



    // Start next turn

    turn++;


    startTurn();



}









function startTurn(){



    if(lastTurnChoice === "Stars"){


        stars += 2;


    }



    if(lastTurnChoice === "Workshop"){


        stars += 4;


    }



    starAmount.innerHTML = stars;



    lastTurnChoice = "";



}









function completeLevel(){



    if(cityLevels[selectedCity] < 6){


        cityLevels[selectedCity]++;


    }



    showCityLevels();



}