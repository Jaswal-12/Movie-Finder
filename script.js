document.addEventListener("DOMContentLoaded", () => {

    const mf = document.getElementById("movieForm");
    const mr = document.getElementById("movieResults");

    mf.addEventListener("submit", (e) => {
        e.preventDefault();

        const mvname = document.getElementById("mvinput").value;
        searchmovies(mvname);
    });

    async function searchmovies(moviename) {
        try {
            const response = await fetch(
                `https://www.omdbapi.com/?s=${moviename}&apikey=1daefedd`
            );

            const data = await response.json();

            if (data.Search) {

                // 🔥 map use kiya
                const moviesHTML = data.Search.map(movie => {
                    return `
                        <div class="movie-card">
                            <h3>${movie.Title}</h3>
                            <p>${movie.Year}</p>
                            <img src="${movie.Poster}" width="150"/>
                        </div>
                    `;
                }).join(""); // important!

                mr.innerHTML = moviesHTML;

            } else {
                mr.innerHTML = "<p>No movies found</p>";
            }

        } catch (error) {
            console.log("Error:", error);
        }
    }

});