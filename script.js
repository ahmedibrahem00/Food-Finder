
async function showFood() {
    const foodName = document.getElementById('foodInput').value.trim();
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.innerHTML = ''; // Clear previous results

    if (!foodName) {
      alert("Please enter a food name.");
      return;
    }
      const response = await fetch(`https://forkify-api.herokuapp.com/api/search?q=${foodName}`);
      const data = await response.json();

      if (!data.recipes || data.recipes.length === 0) {
        resultsContainer.innerHTML = "<p>No recipes found. Try another food name.</p>";
        return;
      }

      data.recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <img src="${recipe.image_url}" alt="${recipe.title}">
          <h3>${recipe.title}</h3>
        `;
        resultsContainer.appendChild(card);
      });
  }
