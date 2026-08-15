// Geo-Portal map — built on Leaflet + free OSM/CARTO tiles.
// Marker positions here are approximate / illustrative (see the
// note under the map on the page itself) — good enough for a
// coursework demo, not meant to be surveyed data.

var CENTER = [7.4833, 80.3667];
var START_ZOOM = 14;

var points = [
  { name: "Kurunegala Clock Tower", category: "heritage", lat: 7.4838, lng: 80.3661,
    notes: "Built 1922, WWI/WWII memorial, town centre landmark." },
  { name: "Ethagala (Elephant Rock)", category: "heritage", lat: 7.4772, lng: 80.3598,
    notes: "325 m granite outcrop, seated Buddha statue at the summit." },
  { name: "Kurunegala Lake", category: "heritage", lat: 7.4861, lng: 80.3697,
    notes: "Ancient reservoir, still used as a city water source." },
  { name: "Cathedral of Christ the King", category: "heritage", lat: 7.4795, lng: 80.3729,
    notes: "Main Anglican church of the Kurunegala Diocese, built 1950s." },
  { name: "Kurunegala Municipal Council", category: "admin", lat: 7.4849, lng: 80.3648,
    notes: "Local government office for the city." },
  { name: "Kurunegala District Secretariat", category: "admin", lat: 7.4902, lng: 80.3609,
    notes: "District-level administration (Kachcheri)." },
  { name: "Kurunegala District Court", category: "admin", lat: 7.4843, lng: 80.3667,
    notes: "Judiciary, near the Clock Tower." },
  { name: "Central Market", category: "service", lat: 7.4834, lng: 80.3658,
    notes: "Main trading hub, busiest on Sunday mornings." },
  { name: "Central Bus Stand", category: "service", lat: 7.4846, lng: 80.3653,
    notes: "Regional and local bus services." },
  { name: "Kurunegala Railway Station", category: "service", lat: 7.4951, lng: 80.3628,
    notes: "Rail link on the Kurunegala line." },
  { name: "Kurunegala Teaching Hospital", category: "service", lat: 7.4873, lng: 80.3742,
    notes: "Main public hospital serving the town." }
];

var categoryColor = { heritage: "#a34a3a", admin: "#3b2417", service: "#4e6b58" };
var categoryLabel = { heritage: "Heritage & Landmark", admin: "Administrative Office", service: "Public Service" };

function makeIcon(cat) {
  var color = categoryColor[cat] || "#3b2417";
  return L.divIcon({
    className: "",
    html: '<span style="display:block;width:16px;height:16px;border-radius:50% 50% 50% 0;' +
          'transform:rotate(-45deg);background:' + color + ';border:2px solid #f3ecdc;' +
          'box-shadow:0 1px 3px rgba(0,0,0,.5);"></span>',
    iconSize: [16, 16],
    iconAnchor: [8, 16],
    popupAnchor: [0, -14]
  });
}

var map = L.map("map", { scrollWheelZoom: true }).setView(CENTER, START_ZOOM);

var lightTiles = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
});
var darkTiles = L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors &copy; CARTO"
});
lightTiles.addTo(map);

// one layer group per category so the sidebar checkboxes can
// switch them on/off independently
var groups = { heritage: L.layerGroup(), admin: L.layerGroup(), service: L.layerGroup() };

points.forEach(function (p) {
  var marker = L.marker([p.lat, p.lng], { icon: makeIcon(p.category) });
  marker.bindPopup(
    "<strong>" + p.name + "</strong><br>" +
    categoryLabel[p.category] + "<br>" +
    p.notes
  );
  groups[p.category].addLayer(marker);
});

Object.keys(groups).forEach(function (key) { groups[key].addTo(map); });

// illustrative municipal boundary — a simple circle, not a
// surveyed line (see the caption on the page)
var boundary = L.circle(CENTER, {
  radius: 1870,
  color: "#b8863b",
  weight: 2,
  dashArray: "6 6",
  fillColor: "#b8863b",
  fillOpacity: 0.05
}).addTo(map);

// --- sidebar controls ---

document.querySelectorAll('input[data-layer]').forEach(function (box) {
  box.addEventListener("change", function () {
    var key = box.getAttribute("data-layer");
    if (box.checked) {
      groups[key].addTo(map);
    } else {
      map.removeLayer(groups[key]);
    }
  });
});

var boundaryToggle = document.getElementById("boundaryToggle");
if (boundaryToggle) {
  boundaryToggle.addEventListener("change", function () {
    if (boundaryToggle.checked) {
      boundary.addTo(map);
    } else {
      map.removeLayer(boundary);
    }
  });
}

document.querySelectorAll('input[name="baseLayer"]').forEach(function (radio) {
  radio.addEventListener("change", function () {
    if (radio.value === "dark") {
      map.removeLayer(lightTiles);
      darkTiles.addTo(map);
    } else {
      map.removeLayer(darkTiles);
      lightTiles.addTo(map);
    }
  });
});

var latInput = document.getElementById("latInput");
var lngInput = document.getElementById("lngInput");
var locateBtn = document.getElementById("locateBtn");
var resetBtn = document.getElementById("resetBtn");

if (locateBtn) {
  locateBtn.addEventListener("click", function () {
    var lat = parseFloat(latInput.value);
    var lng = parseFloat(lngInput.value);
    if (isNaN(lat) || isNaN(lng)) {
      alert("Enter a valid latitude and longitude first.");
      return;
    }
    map.setView([lat, lng], 16);
    L.popup().setLatLng([lat, lng]).setContent("Requested point:<br>" + lat.toFixed(4) + ", " + lng.toFixed(4)).openOn(map);
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", function () {
    map.setView(CENTER, START_ZOOM);
  });
}

// --- GeoJSON export ---

var exportBtn = document.getElementById("exportBtn");
if (exportBtn) {
  exportBtn.addEventListener("click", function () {
    var featureCollection = {
      type: "FeatureCollection",
      features: points.map(function (p) {
        return {
          type: "Feature",
          properties: { name: p.name, category: p.category, notes: p.notes },
          geometry: { type: "Point", coordinates: [p.lng, p.lat] }
        };
      })
    };
    var blob = new Blob([JSON.stringify(featureCollection, null, 2)], { type: "application/geo+json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "kurunegala-geoportal-data.geojson";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

// --- data table (kept in sync with the "points" array above) ---

var tableBody = document.querySelector("#pointsTable tbody");
if (tableBody) {
  points.forEach(function (p) {
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + p.name + "</td>" +
      "<td>" + categoryLabel[p.category] + "</td>" +
      "<td>" + p.lat.toFixed(4) + "</td>" +
      "<td>" + p.lng.toFixed(4) + "</td>" +
      "<td>" + p.notes + "</td>";
    tableBody.appendChild(row);
  });
}
