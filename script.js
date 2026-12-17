
// Get Variables
let darkModeBtn = document.getElementById("darkBtn");
let lightModeBtn = document.getElementById("lightBtn");
let data;
let ctryDiv = document.querySelector(".ctry-div");
let filterSelect = document.getElementById("filterBar");
let searchInput = document.getElementById("search");

// function to display countries
function renderCountries(ctryList) {
    ctryDiv.innerHTML = "";


    ctryList.forEach(ctry => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
                    <img src="${ctry.flags.png}" alt="${ctry.name}">
                    <div class="card-body">
                    <p class="title">${ctry.name}</p>
                    <p class="pop"><span>Population:</span> ${ctry.population}</p>
                    <p class="region"><span>Region:</span> ${ctry.region}</p>
                    <p class="capital"><span>Capital:</span> ${ctry.capital}</p>
                        `;

        ctryDiv.appendChild(card);
    });

    
}


// Swap buttons
darkModeBtn.addEventListener("click", () => {
    darkModeBtn.style.display = "none";
    lightModeBtn.style.display = "block";
    document.body.classList.add("dark-mode");
});

lightModeBtn.addEventListener("click", () => {
    darkModeBtn.style.display = "block";
    lightModeBtn.style.display = "none";
    document.body.classList.remove("dark-mode");
});


// Get json through api

    let res = await fetch("https://countries.dev/countries", 
    {
  method: "GET"
    })

    data = await res.json();
    console.log(data);

    // Append to div
    data.forEach(ctry => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
                    <img src="${ctry.flags.png}" alt="${ctry.name}">
                    <div class="card-body">
                    <p class="title">${ctry.name}</p>
                    <p class="pop"><span>Population:</span> ${ctry.population}</p>
                    <p class="region"><span>Region:</span> ${ctry.region}</p>
                    <p class="capital"><span>Capital:</span> ${ctry.capital}</p>
                        `;

        ctryDiv.appendChild(card);
    });

    // Append regions to select input

    let response = await fetch("https://countries.dev/regions",
        {
            method: "GET"
        });
    let result = await response.json();
    console.log(result);

    result.forEach((region, index) => {
        let opt = document.createElement("option");
        opt.value = region;
        opt.textContent = region;

        filterSelect.appendChild(opt);
    })


    // Search search by country filter

    searchInput.addEventListener("input", () => {
        let filteredData = data.filter(d => d.name.toLowerCase().includes(searchInput.value.toLowerCase()));
        console.log("Filtered", filteredData);

        renderCountries(filteredData);
    });

    // Filter select

    filterSelect.addEventListener("input", () => {
        let filteredData = data.filter(d => d.region.toLowerCase().includes(filterSelect.value.toLowerCase()));

        renderCountries(filteredData);
    })
