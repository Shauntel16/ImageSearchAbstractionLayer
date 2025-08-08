let currentPage = 1;
let currentSearch = '';

async function searchImages() {
  const searchInput = document.getElementById('searchInput').value;
  if (!searchInput) return;
  currentSearch = searchInput;
  currentPage = 1;
  fetchImages();
}

async function fetchImages() {
  const results = document.getElementById('results');
  const pageInfo = document.getElementById('pageInfo');
  results.innerHTML = 'Loading...';

  try {
    const response = await fetch(`/query/${encodeURIComponent(currentSearch)}?page=${currentPage}`);
    const images = await response.json();
    results.innerHTML = '';

    if (images.length === 0) {
      results.innerHTML = '<p>No images found.</p>';
      document.getElementById('nextPage').disabled = true;
      return;
    }

    images.forEach(image => {
      const card = document.createElement('div');
      card.className = 'image-card';
      card.innerHTML = `
        <img src="${image.url}" alt="${image.description}">
        <p>${image.description}</p>
        <a href="${image.page_url}" target="_blank">View Source</a>
      `;
      results.appendChild(card);
    });

    pageInfo.textContent = `Page ${currentPage}`;
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = images.length < 10;
  } catch (error) {
    results.innerHTML = '<p>Error fetching images.</p>';
  }
}

async function showRecent() {
  const results = document.getElementById('results');
  results.innerHTML = 'Loading recent searches...';

  try {
    const response = await fetch('/recent');
    const searches = await response.json();
    results.innerHTML = '';

    if (searches.length === 0) {
      results.innerHTML = '<p>No recent searches.</p>';
      return;
    }

    searches.forEach(search => {
      const p = document.createElement('p');
      p.textContent = `Search: ${search.term} at ${new Date(search.when).toLocaleString()}`;
      results.appendChild(p);
    });
  } catch (error) {
    results.innerHTML = '<p>Error fetching recent searches.</p>';
  }
}

function changePage(delta) {
  currentPage += delta;
  if (currentPage < 1) currentPage = 1;
  fetchImages();
}