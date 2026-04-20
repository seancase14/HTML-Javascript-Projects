window.onload = loadMap()

// Function to load map with markers and add 
async function loadMap() {
    // Create map
    var map = L.map('map').setView([38, -100], 3);
    let localities = [];

    // Add tile layer to map
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

    // Loop to get random coordinates and localities
    for (let i = 0; i < 3; ++i) {
        // Get random coordinates
        let latitude = getRandomInRange(30, 35, 3);
        let longitude = getRandomInRange(-90, -100, 3);
        // Create markers for random coordinates
        var marker = L.marker([latitude, longitude]).addTo(map);
        console.log(latitude, longitude);

        // Get localities for random coordinates
        let locality = await getLocality(latitude, longitude);
        localities.push(locality);
        console.log(localities[i]);

        // Edit HTML file to display marker coordinates and locality
        document.getElementById(`marker_${i + 1}`).innerHTML=`Marker ${i + 1}: Latitude: ${latitude}, Longitude: ${longitude}`;
        document.getElementById(`locality_${i + 1}`).innerHTML = `Locality: ${localities[i]}`;
    }
    
}

// Function to get random coordinates
function getRandomInRange(from, to, fixed) {
    return (Math.random() * (to - from) + from).toFixed(fixed) * 1;
    // .toFixed() returns string, so ' * 1' is a trick to convert to number
}

// Function to get localities from API 
function getLocality(latitude, longitude) {
    return fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
    .then((res) => res.json())
    .then(resultJson => resultJson.locality)
}