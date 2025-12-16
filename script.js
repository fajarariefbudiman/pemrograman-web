// ================== DATA FILM ==================
const nowPlayingData = [
    {
        title: "Avatar 2",
        year: "2022",
        duration: "3 Jam 10 Menit",
        director: "James Cameron",
        genre: "Sci-Fi",
        genreColor: "#00D4FF",
        rating: "9.1/10",
        desc: "Petualangan kembali ke Pandora...",
        img: "https://media.ginza.se/Images/item_img_1200/10874.jpg"
    },
    {
        title: "Spiderman Legacy",
        year: "2025",
        duration: "2 Jam 30 Menit",
        director: "Jon Watts",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "8.7/10",
        desc: "Petualangan multiverse Peter Parker...",
        img: "https://static.thcdn.com/images/small/original/productimg/960/960/11567199-6054521652119801.jpg"
    },
    {
        title: "Batman Dark City",
        year: "2024",
        duration: "2 Jam 55 Menit",
        director: "Matt Reeves",
        genre: "Drama",
        genreColor: "#FFC300",
        rating: "9.2/10",
        desc: "Gotham semakin kacau...",
        img: "https://tse2.mm.bing.net/th/id/OIP.L_9vXzv0rmaj4fXHJsrMUQHaL2"
    },
    {
        title: "IT Chapter 3",
        year: "2025",
        duration: "2 Jam 40 Menit",
        director: "Andy Muschietti",
        genre: "Horror",
        genreColor: "#9D00FF",
        rating: "8.4/10",
        desc: "Kembalinya Pennywise...",
        img: "https://assets.mycast.io/posters/it-chapter-3-fan-casting-poster-473245-large.jpg"
    },
    {
        title: "Sonic 3",
        year: "2025",
        duration: "1 Jam 55 Menit",
        director: "Jeff Fowler",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.3/10",
        desc: "Aksi Sonic dalam petualangan baru.",
        img: "https://static1.srcdn.com/wordpress/wp-content/uploads/2025/01/01688039_poster_w780-1.jpg"
    },
    
    {
        title: "Fast & Furious 11",
        year: "2025",
        duration: "2 Jam 30 Menit",
        director: "Louis Leterrier",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "8.1/10",
        desc: "Balapan skala global...",
        img: "https://tse4.mm.bing.net/th/id/OIP.Y2aMK660HuxplUh3QrF_0QHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Jumanji Reborn",
        year: "2025",
        duration: "2 Jam 05 Menit",
        director: "Jake Kasdan",
        genre: "Comedy",
        genreColor: "#FF67D4",
        rating: "8.0/10",
        desc: "Dunia game kembali kacau...",
        img: "https://4.bp.blogspot.com/-5VDH90xctS8/Xbr6bP3YiHI/AAAAAAAApSI/J2pRxbtTWWwNSJXDqwHGMxn0vMeLiv4MgCLcBGAsYHQ/s1600/JM2_INTL_OnLine_1080x1350_TSR_HERO_01.jpg"
    },
    {
        title: "Frozen 3",
        year: "2026",
        duration: "2 Jam 12 Menit",
        director: "Jennifer Lee",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "9.0/10",
        desc: "Petualangan baru Elsa dan Anna...",
        img: "https://tse2.mm.bing.net/th/id/OIP.f1fY9Qc3OmJjELwazUNEWQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "IT Chapter 4",
        year: "2027",
        duration: "2 Jam 45 Menit",
        director: "Andy Muschietti",
        genre: "Horror",
        genreColor: "#9D00FF",
        rating: "8.5/10",
        desc: "Kengerian terakhir Pennywise...",
        img: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/980664138897531.622a3aa0b4b6c.png"
    }
];


// ================== 20 Coming Soon ==================
const comingSoonData = [
    {
        title: "Venom: Black Planet",
        year: "2026",
        duration: "2 Jam 20 Menit",
        director: "Andy Serkis",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "8.7/10",
        desc: "Ancaman kosmik mematikan...",
        img: "https://m.media-amazon.com/images/I/91LPOMer4jL._AC_SL1500_.jpg"
    },
    {
        title: "Avengers: Secret Wars",
        year: "2027",
        duration: "3 Jam 15 Menit",
        director: "Kevin Feige",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "9.5/10",
        desc: "Multiverse hancur total...",
        img: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6508d53d-9f08-4740-a8a1-d26e4506f78a/dgaa47e-36e70ae6-b71d-4820-92d8-df644402b097.jpg/v1/fill/w_1280,h_1811,q_75,strp/avengers_secret_wars_poster_concept_by_marvelmango_dgaa47e-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTgxMSIsInBhdGgiOiJcL2ZcLzY1MDhkNTNkLTlmMDgtNDc0MC1hOGExLWQyNmU0NTA2Zjc4YVwvZGdhYTQ3ZS0zNmU3MGFlNi1iNzFkLTQ4MjAtOTJkOC1kZjY0NDQwMmIwOTcuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.l8PJIrLRIZBsrvcuRfZyhACaYgD0JQWVon7WtXdVMRE"
    },
    {
        title: "Deadpool 3",
        year: "2025",
        duration: "2 Jam 10 Menit",
        director: "Shawn Levy",
        genre: "Comedy",
        genreColor: "#FF67D4",
        rating: "8.9/10",
        desc: "Deadpool kembali kacau...",
        img: "https://wallpapers.com/images/hd/deadpool-3-movie-poster-portals-rp2oz393eex7vrgu.jpg"
    },
    
    {
        title: "Aladdin 2",
        year: "2026",
        duration: "2 Jam 05 Menit",
        director: "Guy Ritchie",
        genre: "Fantasy",
        genreColor: "#FFD600",
        rating: "8.4/10",
        desc: "Kisah baru Aladdin dan Jasmine...",
        img: "https://tse4.mm.bing.net/th/id/OIP.HV0DddymdhsVXiQ0rEr-6wHaJp?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Lion King 2",
        year: "2027",
        duration: "2 Jam 15 Menit",
        director: "Jon Favreau",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.8/10",
        desc: "Kembalinya kerajaan singa...",
        img: "https://static1.srcdn.com/wordpress/wp-content/uploads/2023/05/lion-king-2.jpg"
    },
    {
        title: "Scooby Doo Mystery",
        year: "2026",
        duration: "1 Jam 55 Menit",
        director: "Tony Cervone",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "7.9/10",
        desc: "Misteri menyeramkan terbaru...",
        img: "https://m.media-amazon.com/images/M/MV5BY2Q4MzI1MjMtOTQwMy00MjhmLTllYmUtOWFhYzliOWJmY2Q2XkEyXkFqcGc@._V1_.jpg"
    },
    {
        title: "Mortal Kombat 2",
        year: "2026",
        duration: "2 Jam 10 Menit",
        director: "Simon McQuoid",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "8.2/10",
        desc: "Pertempuran mematikan...",
        img: "https://tse4.mm.bing.net/th/id/OIP.qwmlDwh13njv5jSs3_1TIwHaJ8?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Jurassic Planet",
        year: "2026",
        duration: "2 Jam 55 Menit",
        director: "Colin Trevorrow",
        genre: "Sci-Fi",
        genreColor: "#00D4FF",
        rating: "8.6/10",
        desc: "Era dinosaurus kembali berkuasa...",
        img: "https://m.media-amazon.com/images/M/MV5BZWEzMGJhZjgtOTYzOS00ZmVmLWJiMTMtZTc5YTliOTZjYmI4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
    },
    {
        title: "Kungfu Panda 4",
        year: "2026",
        duration: "1 Jam 57 Menit",
        director: "Jennifer Yuh Nelson",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.7/10",
        desc: "Po bertemu musuh terkuat...",
        img: "https://th.bing.com/th/id/OIP.wgje0tOcZ397qcpjuXWt7gHaLu?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Hotel Transylvania Reborn",
        year: "2027",
        duration: "2 Jam 02 Menit",
        director: "Genndy Tartakovsky",
        genre: "Comedy",
        genreColor: "#FF67D4",
        rating: "8.3/10",
        desc: "Hotel vampir kembali kacau...",
        img: "https://m.media-amazon.com/images/S/pv-target-images/6fd280d9ea939f86484708d8449486b4b092b02662d1b6094b2f58a28b0c1dab.jpg"
    },
    {
        title: "Frozen Origins",
        year: "2027",
        duration: "2 Jam 28 Menit",
        director: "Jennifer Lee",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "9.1/10",
        desc: "Kisah awal kekuatan Elsa...",
        img: "https://m.media-amazon.com/images/I/71bvvbrNxQL._SL1500_.jpg"
    },
    {
        title: "Black Panther: Wakanda Reborn",
        year: "2026",
        duration: "2 Jam 38 Menit",
        director: "Ryan Coogler",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "8.9/10",
        desc: "Wakanda kembali bangkit...",
        img: "https://th.bing.com/th/id/OIP.QrgJ0mbP7RkwPgm3Ax1EjAHaKF?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Mario Kart",
        year: "2026",
        duration: "1 Jam 48 Menit",
        director: "Aaron Horvath",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.2/10",
        desc: "Balapan gila di dunia Mario...",
        img: "https://c8.alamy.com/comp/2XH679H/the-super-mario-bros-movie-2023-directed-by-aaron-horvath-michael-jelenic-and-pierre-leduc-and-starring-chris-pratt-as-the-voice-of-a-plumber-named-mario-who-travels-through-an-underground-labyrinth-with-his-brother-luigi-trying-to-save-a-captured-princess-us-advance-poster-editorial-use-only-credit-bfa-universal-pictures-2XH679H.jpg"
    },
    {
        title: "Naruto Live Action",
        year: "2027",
        duration: "2 Jam 30 Menit",
        director: "James Wan",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "9.0/10",
        desc: "Konoha dibuat nyata...",
        img: "https://tse2.mm.bing.net/th/id/OIP.noLDI6W4n775LzrfJGsLWAHaKe?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Dragon Ball Ultimate",
        year: "2027",
        duration: "2 Jam 59 Menit",
        director: "Taika Waititi",
        genre: "Action",
        genreColor: "#FF2E2E",
        rating: "9.3/10",
        desc: "Son Goku vs Dewa Terkuat...",
        img: "https://tse2.mm.bing.net/th/id/OIP.noLDI6W4n775LzrfJGsLWAHaKe?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Inside Out 3",
        year: "2028",
        duration: "1 Jam 45 Menit",
        director: "Pete Docter",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.4/10",
        desc: "Emosi baru muncul...",
        img: "https://tse2.mm.bing.net/th/id/OIP.23N9PBfGye0SMsaYqGHX9QHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        title: "Cars: Highway Race",
        year: "2027",
        duration: "2 Jam 06 Menit",
        director: "Brian Fee",
        genre: "Animation",
        genreColor: "#00FF6A",
        rating: "8.6/10",
        desc: "Lightning McQueen kembali...",
        img: "https://th.bing.com/th/id/R.ada9785333dd3ddf98a31dca5e206241?rik=tlTPDCjucNl5tw&riu=http%3a%2f%2fwww.impawards.com%2f2006%2fposters%2fcars_xlg.jpg&ehk=3vbBit69u17P26Zvn0yLlGqKoQanhSwxdY9TddSxdRA%3d&risl=&pid=ImgRaw&r=0"
    },
    {
        title: "Minions Revenge",
        year: "2027",
        duration: "1 Jam 53 Menit",
        director: "Kyle Balda",
        genre: "Comedy",
        genreColor: "#FF67D4",
        rating: "8.5/10",
        desc: "Minions bikin dunia kacau...",
        img: "https://th.bing.com/th/id/R.7194788dc205fea4300ef5d147fdff25?rik=5GKssS%2f9L4kbdQ&riu=http%3a%2f%2fwww.impawards.com%2f2022%2fposters%2fminions_the_rise_of_gru_xxlg.jpg&ehk=3qyH6EzK1beKJa7rPPd%2fOQ%2bZUX4bIIHhu6GP4wDoG0w%3d&risl=&pid=ImgRaw&r=0"
    },
    {
        title: "Tarzan Reborn",
        year: "2026",
        duration: "2 Jam 11 Menit",
        director: "Rupert Wyatt",
        genre: "Adventure",
        genreColor: "#E3A300",
        rating: "8.7/10",
        desc: "Petualangan Tarzan di era modern...",
        img: "https://tse1.mm.bing.net/th/id/OIP.X3bUdQd_UIV4FhEzQCIXsQHaLG?rs=1&pid=ImgDetMain&o=7&rm=3"
    }
];



// ================== RENDER ==================
function renderMovies(id, data) {
    let c = document.getElementById(id);
    c.innerHTML = "";
    data.forEach(f => {
        c.innerHTML += `
            <div class="movie" onclick="showDetail('${f.title}','${f.year}','${f.duration}','${f.director}','${f.desc}','${f.img}','${f.genre}','${f.genreColor}','${f.rating}')">
                <img src="${f.img}">
                <p class="movieTitle">${f.title}</p>
                <p class="movieInfo" style="color:${f.genreColor}">${f.genre}</p>
                <p class="movieInfo">⭐ ${f.rating}</p>
            </div>
        `;
    });
}

renderMovies("nowPlaying", nowPlayingData);
renderMovies("comingSoon", comingSoonData);

// =====================
//  DATA KOTA & BIOSKOP
// =====================
const cityData = [
    { 
        city: "Jakarta", 
        cinemas: ["XXI Grand Indonesia", "XXI Senayan City", "XXI Kelapa Gading", "XXI Blok M Plaza"] 
    },
    { 
        city: "Bandung", 
        cinemas: ["XXI Paris Van Java", "XXI Trans Studio Mall", "XXI Ciwalk"] 
    },
    { 
        city: "Surabaya", 
        cinemas: ["XXI Tunjungan Plaza", "XXI Galaxy Mall", "XXI Ciputra World"] 
    },
    { 
        city: "Medan", 
        cinemas: ["XXI Sun Plaza", "XXI Ring Road City Walks"] 
    },
    { 
        city: "Yogyakarta", 
        cinemas: ["XXI Ambarrukmo Plaza", "XXI Jogja City Mall"] 
    },
    { 
        city: "Semarang", 
        cinemas: ["XXI Paragon Mall", "XXI DP Mall"] 
    },
    { 
        city: "Makassar", 
        cinemas: ["XXI Panakkukang Mall", "XXI Trans Studio Mall Makassar"] 
    },
    { 
        city: "Bali", 
        cinemas: ["XXI Beachwalk Kuta", "XXI Level 21 Mall"] 
    },
    { 
        city: "Balikpapan", 
        cinemas: ["XXI E-Walk Balikpapan", "XXI Balikpapan Center"] 
    },
    { 
        city: "Palembang", 
        cinemas: ["XXI Palembang Square", "XXI OPI Mall"] 
    }
];



// ================== FILTER GENRE ==================
document.getElementById("genreFilter").addEventListener("change", function() {
    let val = this.value;
    if(val === "all") renderMovies("nowPlaying", nowPlayingData);
    else renderMovies("nowPlaying", nowPlayingData.filter(film => film.genre.toLowerCase() === val));
});

// =====================
//  SEARCH KOTA
// =====================
const searchCityInput = document.getElementById("searchCity");
const cityResult = document.getElementById("cityResult");

searchCityInput.addEventListener("input", function () {
    const keyword = this.value.toLowerCase();
    cityResult.innerHTML = "";

    if (keyword === "") return;

    const results = cityData.filter(item => 
        item.city.toLowerCase().includes(keyword)
    );

    results.forEach(item => {
        const div = document.createElement("div");
        div.className = "cityBox";
        div.innerHTML = `
            <h3>🏙️ ${item.city}</h3>
            <ul>
                ${item.cinemas.map(c => `<li>🎥 ${c}</li>`).join("")}
            </ul>
        `;
        cityResult.appendChild(div);
    });
});


// ================== MODAL POPUP ==================
const modal = document.getElementById("popup");
const closeModal = document.getElementById("closeModal");

function showDetail(title, year, duration, director, desc, img, genre, genreColor, rating) {
    modal.style.display = "flex";
    document.getElementById("popupTitle").innerHTML = title;
    document.getElementById("popupDesc").innerHTML = `
        <b>🎬 Genre:</b> <span style="color:${genreColor}">${genre}</span><br>
        <b>📅 Tahun Rilis:</b> ${year}<br>
        <b>⏳ Durasi:</b> ${duration}<br>
        <b>🎥 Sutradara:</b> ${director}<br>
        <b>⭐ Rating:</b> ${rating}<br><br>
        ${desc}
    `;
    document.getElementById("popupImg").src = img;
}

closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target == modal) modal.style.display = "none"; }

function renderCityList() {
    const container = document.getElementById("cityList");
    container.innerHTML = "";

    cityData.forEach(item => {
        const div = document.createElement("div");
        div.className = "cityBox";
        div.innerHTML = `
            <h3>🏙️ ${item.city}</h3>
            <ul>
                ${item.cinemas.map(c => `<li>🎥 ${c}</li>`).join("")}
            </ul>
        `;
        container.appendChild(div);
    });
}

renderCityList();
