// Event Management System

let events = [];


// Get HTML elements

const eventForm = document.getElementById("eventForm");

const eventName = document.getElementById("eventName");

const eventDate = document.getElementById("eventDate");

const eventLocation = document.getElementById("eventLocation");

const eventOrganizer = document.getElementById("eventOrganizer");

const eventDescription = document.getElementById("eventDescription");

const eventList = document.getElementById("eventList");

const eventCount = document.getElementById("eventCount");

const searchInput = document.getElementById("searchInput");


// Add Event

eventForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const newEvent = {

        id: Date.now(),

        name: eventName.value,

        date: eventDate.value,

        location: eventLocation.value,

        organizer: eventOrganizer.value,

        description: eventDescription.value

    };

    events.push(newEvent);

    displayEvents(events);

    eventForm.reset();

});


// Display Events

function displayEvents(eventArray) {

    eventList.innerHTML = "";

    eventCount.textContent =
        eventArray.length +
        (eventArray.length === 1 ? " Event" : " Events");


    if (eventArray.length === 0) {

        eventList.innerHTML = `
            <div class="empty-message">
                No events available.
            </div>
        `;

        return;
    }


    eventArray.forEach(function (event) {

        const eventCard = document.createElement("div");

        eventCard.className = "event-card";

        eventCard.innerHTML = `

            <h3>${event.name}</h3>

            <div class="event-info">
                <strong>Date:</strong>
                ${event.date}
            </div>

            <div class="event-info">
                <strong>Location:</strong>
                ${event.location}
            </div>

            <div class="event-info">
                <strong>Organizer:</strong>
                ${event.organizer}
            </div>

            <div class="event-description">
                <strong>Description:</strong>
                ${event.description}
            </div>

            <div class="event-actions">

                <button
                    class="delete-btn"
                    onclick="deleteEvent(${event.id})"
                >
                    Delete Event
                </button>

            </div>
        `;

        eventList.appendChild(eventCard);

    });

}


// Delete Event

function deleteEvent(id) {

    events = events.filter(function (event) {

        return event.id !== id;

    });

    displayEvents(events);

}


// Search Events

searchInput.addEventListener("input", function () {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredEvents = events.filter(function (event) {

        return (
            event.name.toLowerCase().includes(searchText) ||
            event.location.toLowerCase().includes(searchText)
        );

    });

    displayEvents(filteredEvents);

});