const ACCESS_KEY = "DORldXTl5FuO_rNzLQVaI5EAYsfW9tNXKlTp-mXzGGQ";


const searchInput = document.getElementById("searchInput");
const xhrBtn = document.getElementById("xhrBtn");
const fetchBtn = document.getElementById("fetchBtn");
const asyncBtn = document.getElementById("asyncBtn");
const gallery = document.getElementById("gallery");
const message = document.getElementById("message");

function buildUrl(query) {
  return `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=8&client_id=${ACCESS_KEY}`;
}

function showMessage(text) {
  message.textContent = text;
}

function clearGallery() {
  gallery.innerHTML = "";
}

function validateQuery() {
  const query = searchInput.value.trim();

  if (query === "") {
    showMessage("Please enter a search word.");
    return null;
  }

  return query;
}

function displayImages(images) {
  clearGallery();

  if (!images || images.length === 0) {
    showMessage("No images found.");
    return;
  }

  showMessage(`Found ${images.length} images.`);

  images.forEach((image) => {
    const card = document.createElement("div");
    card.className = "image-card";

    const img = document.createElement("img");
    img.src = image.urls.regular;
    img.alt = image.alt_description || "Unsplash image";

    card.appendChild(img);
    gallery.appendChild(card);

    card.addEventListener("mouseenter", function () {
      card.style.transform = "scale(1.01)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "scale(1)";
    });
  });
}

function searchUsingXHR() {
  const query = validateQuery();
  if (!query) return;

  showMessage("Loading images using XHR...");
  clearGallery();

  const xhr = new XMLHttpRequest();
  xhr.open("GET", buildUrl(query), true);

  xhr.onload = function () {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      displayImages(data.results);
    } else {
      showMessage("Error loading images with XHR.");
    }
  };

  xhr.onerror = function () {
    showMessage("Network error with XHR.");
  };

  xhr.send();
}

function searchUsingFetchPromises() {
  const query = validateQuery();
  if (!query) return;

  showMessage("Loading images using fetch promises...");
  clearGallery();

  fetch(buildUrl(query))
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json();
    })
    .then((data) => {
      displayImages(data.results);
    })
    .catch(() => {
      showMessage("Error loading images with fetch promises.");
    });
}

async function searchUsingAsyncAwait() {
  const query = validateQuery();
  if (!query) return;

  showMessage("Loading images using async/await...");
  clearGallery();

  try {
    const response = await fetch(buildUrl(query));

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();
    displayImages(data.results);
  } catch (error) {
    showMessage("Error loading images with async/await.");
  }
}

xhrBtn.addEventListener("click", searchUsingXHR);
fetchBtn.addEventListener("click", searchUsingFetchPromises);
asyncBtn.addEventListener("click", searchUsingAsyncAwait);

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchUsingAsyncAwait();
  }
});

window.addEventListener("load", function () {
  searchUsingAsyncAwait();
});