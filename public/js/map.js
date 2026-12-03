
const mapElement = document.getElementById("map");

const mapToken = mapElement.dataset.mapToken;
const coordinates = JSON.parse(mapElement.dataset.coordinates);
const listingLocation = mapElement.dataset.location;

mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    center: coordinates,
    zoom: 9
});

const popupContent = document.createElement("div");

const heading = document.createElement("h4");
heading.textContent = listingLocation;

const paragraph = document.createElement("p");
paragraph.textContent = "Exact location will be provided after booking";

popupContent.appendChild(heading);
popupContent.appendChild(paragraph);

const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
            .setDOMContent(popupContent)
    )
    .addTo(map);
