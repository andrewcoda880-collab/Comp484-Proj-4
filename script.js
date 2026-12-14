const locations = [
  {
    name: "Art and Design Center",
    bounds: { north: 34.243752, south: 34.242838, east: -118.529329, west: -118.530230 }
  },
  {
    name: "The SRC",
    bounds: { north: 34.240606, south: 34.239240, east: -118.524694, west: -118.525231 }
  },
  {
    name: "The Library",
    bounds: { north:34.240417, south:34.239468, west: -118.530037, east: -118.528599}
  },
  {
    name: "Nordhoff Hall", 
    bounds: {north: 34.236709, south: 34.236000, east: -118.530105, west: -118.530963}
  },
  {
    name: "Matador Tennis Complex",
    bounds: { north: 34.244426, west: -118.524544, south: 34.243636, east: -118.523653}
  }

];

function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 34.2400, lng: -118.5290 },  // CSUN
    zoom: 17,                       // building outlines only show at 17+
    disableDefaultUI: true,         // hides zoom buttons, street view, etc.
    gestureHandling: "none",        // no dragging or scroll-zoom
    disableDoubleClickZoom: true,   // important: you need double-click for answers
    keyboardShortcuts: false,
    styles: [
      // Hide all text labels so building names don't give away the answers
      {
        featureType: "all",
        elementType: "labels",
        stylers: [{ visibility: "off" }],
      },
      // Building fill color
      {
        featureType: "landscape.man_made",
        elementType: "geometry",
        stylers: [{ color: "#fff4dd" }],
      },
      // Darker outline around each building
      {
        featureType: "landscape.man_made",
        elementType: "geometry.stroke",
        stylers: [{ color: "#484540" }],
      },
    ],
  });

  // Start the game by asking about the first location
  showQuestion();

  // When the player double-clicks, check their answer
  map.addListener("dblclick", (e) => {
    // Ignore double-clicks once all locations have been asked
    if (currentIndex >= locations.length) {
      return;
    }

    const location = locations[currentIndex];

    // Turn the location's north/south/east/west into a box Google can check
    const area = new google.maps.LatLngBounds(
      { lat: location.bounds.south, lng: location.bounds.west },  // bottom-left
      { lat: location.bounds.north, lng: location.bounds.east }   // top-right
    );

    // Was the double-click inside the correct area?
    const isCorrect = area.contains(e.latLng);
    if (isCorrect) {
      correctCount++;
    }

    // Show the correct area: green if they got it, red if they missed
    const color = isCorrect ? "green" : "red";
    new google.maps.Rectangle({
      map: map,
      bounds: location.bounds,
      strokeColor: color,
      strokeWeight: 2,
      fillColor: color,
      fillOpacity: 0.35,
      clickable: false,   // let later double-clicks reach the map
    });

    showResult(isCorrect);

    // Move on to the next location, or end the game after the last one
    currentIndex++;
    if (currentIndex < locations.length) {
      showQuestion();
    } else {
      showFinalScore();
    }
  });
}

// Which location the player is currently being asked about (0 = first)
let currentIndex = 0;

// How many answers the player has gotten right so far
let correctCount = 0;

// Adds a "Where is ...?" line to the panel for the current location
function showQuestion() {
  const question = document.createElement("div");
  question.className = "question";
  question.textContent = "Where is " + locations[currentIndex].name + "?";
  document.getElementById("questions").appendChild(question);
}

// Adds a "correct" or "wrong" line under the current question
function showResult(isCorrect) {
  const result = document.createElement("div");
  if (isCorrect) {
    result.className = "correct";
    result.textContent = "Your answer is correct!!";
  } else {
    result.className = "wrong";
    result.textContent = "Sorry, wrong location.";
  }
  document.getElementById("questions").appendChild(result);
}

// Shows the final "X Correct, Y Incorrect" score after the last question
function showFinalScore() {
  const wrongCount = locations.length - correctCount;
  const score = document.createElement("div");
  score.className = "final";
  score.textContent = correctCount + " Correct, " + wrongCount + " Incorrect";
  document.getElementById("questions").appendChild(score);
}




