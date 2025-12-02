// players.js - Enhanced with more realistic data
const playersData = [
    // ================== PREMIER LEAGUE (20 players) ==================
    { id: 1, name: "Erling Haaland", team: "Manchester City", league: "Premier League", appearances: 35, goals: 36, assists: 8, scoutScore: 95 },
    { id: 2, name: "Phil Foden", team: "Manchester City", league: "Premier League", appearances: 35, goals: 19, assists: 8, scoutScore: 88 },
    { id: 3, name: "Kevin De Bruyne", team: "Manchester City", league: "Premier League", appearances: 32, goals: 7, assists: 18, scoutScore: 92 },
    { id: 4, name: "Mohamed Salah", team: "Liverpool", league: "Premier League", appearances: 36, goals: 18, assists: 12, scoutScore: 90 },
    { id: 5, name: "Darwin Núñez", team: "Liverpool", league: "Premier League", appearances: 33, goals: 11, assists: 8, scoutScore: 84 },
    { id: 6, name: "Virgil van Dijk", team: "Liverpool", league: "Premier League", appearances: 32, goals: 3, assists: 2, scoutScore: 87 },
    { id: 7, name: "Bukayo Saka", team: "Arsenal", league: "Premier League", appearances: 38, goals: 16, assists: 9, scoutScore: 88 },
    { id: 8, name: "Martin Ødegaard", team: "Arsenal", league: "Premier League", appearances: 36, goals: 15, assists: 8, scoutScore: 88 },
    { id: 9, name: "Declan Rice", team: "Arsenal", league: "Premier League", appearances: 37, goals: 7, assists: 8, scoutScore: 86 },
    { id: 10, name: "Harry Kane", team: "Tottenham", league: "Premier League", appearances: 30, goals: 25, assists: 8, scoutScore: 91 },
    { id: 11, name: "Son Heung-min", team: "Tottenham", league: "Premier League", appearances: 34, goals: 17, assists: 10, scoutScore: 89 },
    { id: 12, name: "Bruno Fernandes", team: "Manchester United", league: "Premier League", appearances: 37, goals: 10, assists: 8, scoutScore: 84 },
    { id: 13, name: "Marcus Rashford", team: "Manchester United", league: "Premier League", appearances: 33, goals: 8, assists: 5, scoutScore: 82 },
    { id: 14, name: "Cole Palmer", team: "Chelsea", league: "Premier League", appearances: 33, goals: 22, assists: 11, scoutScore: 87 },
    { id: 15, name: "Ollie Watkins", team: "Aston Villa", league: "Premier League", appearances: 37, goals: 19, assists: 13, scoutScore: 87 },
    { id: 16, name: "Alexander Isak", team: "Newcastle", league: "Premier League", appearances: 27, goals: 21, assists: 1, scoutScore: 86 },
    { id: 17, name: "Jarrod Bowen", team: "West Ham", league: "Premier League", appearances: 34, goals: 16, assists: 6, scoutScore: 84 },
    { id: 18, name: "Anthony Gordon", team: "Newcastle", league: "Premier League", appearances: 35, goals: 11, assists: 10, scoutScore: 83 },
    { id: 19, name: "Rodri", team: "Manchester City", league: "Premier League", appearances: 34, goals: 8, assists: 9, scoutScore: 89 },
    { id: 20, name: "Dominic Solanke", team: "Bournemouth", league: "Premier League", appearances: 38, goals: 19, assists: 3, scoutScore: 85 },

    // ================== LA LIGA (15 players) ==================
    { id: 21, name: "Jude Bellingham", team: "Real Madrid", league: "La Liga", appearances: 28, goals: 19, assists: 6, scoutScore: 92 },
    { id: 22, name: "Vinicius Junior", team: "Real Madrid", league: "La Liga", appearances: 36, goals: 21, assists: 11, scoutScore: 91 },
    { id: 23, name: "Robert Lewandowski", team: "Barcelona", league: "La Liga", appearances: 34, goals: 23, assists: 7, scoutScore: 89 },
    { id: 24, name: "Antoine Griezmann", team: "Atlético Madrid", league: "La Liga", appearances: 35, goals: 16, assists: 12, scoutScore: 88 },
    { id: 25, name: "Pedri", team: "Barcelona", league: "La Liga", appearances: 26, goals: 6, assists: 5, scoutScore: 87 },
    { id: 26, name: "Frenkie de Jong", team: "Barcelona", league: "La Liga", appearances: 30, goals: 2, assists: 10, scoutScore: 86 },
    { id: 27, name: "Rodrygo", team: "Real Madrid", league: "La Liga", appearances: 35, goals: 13, assists: 8, scoutScore: 87 },
    { id: 28, name: "Luka Modrić", team: "Real Madrid", league: "La Liga", appearances: 30, goals: 3, assists: 7, scoutScore: 86 },
    { id: 29, name: "İlkay Gündoğan", team: "Barcelona", league: "La Liga", appearances: 34, goals: 5, assists: 11, scoutScore: 85 },
    { id: 30, name: "Artem Dovbyk", team: "Girona", league: "La Liga", appearances: 36, goals: 24, assists: 8, scoutScore: 86 },
    { id: 31, name: "Joselu", team: "Real Madrid", league: "La Liga", appearances: 28, goals: 10, assists: 3, scoutScore: 83 },
    { id: 32, name: "Takefusa Kubo", team: "Real Sociedad", league: "La Liga", appearances: 32, goals: 7, assists: 5, scoutScore: 82 },
    { id: 33, name: "Memphis Depay", team: "Atlético Madrid", league: "La Liga", appearances: 31, goals: 9, assists: 2, scoutScore: 81 },
    { id: 34, name: "Alvaro Morata", team: "Atlético Madrid", league: "La Liga", appearances: 32, goals: 15, assists: 5, scoutScore: 84 },
    { id: 35, name: "Iago Aspas", team: "Celta Vigo", league: "La Liga", appearances: 30, goals: 12, assists: 7, scoutScore: 82 },

    // ================== SERIE A (15 players) ==================
    { id: 36, name: "Victor Osimhen", team: "Napoli", league: "Serie A", appearances: 32, goals: 26, assists: 4, scoutScore: 89 },
    { id: 37, name: "Lautaro Martínez", team: "Inter Milan", league: "Serie A", appearances: 33, goals: 24, assists: 3, scoutScore: 88 },
    { id: 38, name: "Khvicha Kvaratskhelia", team: "Napoli", league: "Serie A", appearances: 34, goals: 12, assists: 10, scoutScore: 86 },
    { id: 39, name: "Rafael Leão", team: "AC Milan", league: "Serie A", appearances: 35, goals: 15, assists: 8, scoutScore: 85 },
    { id: 40, name: "Nicolò Barella", team: "Inter Milan", league: "Serie A", appearances: 35, goals: 6, assists: 7, scoutScore: 84 },
    { id: 41, name: "Federico Chiesa", team: "Juventus", league: "Serie A", appearances: 32, goals: 10, assists: 3, scoutScore: 83 },
    { id: 42, name: "Dusan Vlahovic", team: "Juventus", league: "Serie A", appearances: 33, goals: 18, assists: 4, scoutScore: 84 },
    { id: 43, name: "Romelu Lukaku", team: "Roma", league: "Serie A", appearances: 31, goals: 16, assists: 3, scoutScore: 83 },
    { id: 44, name: "Paulo Dybala", team: "Roma", league: "Serie A", appearances: 29, goals: 13, assists: 9, scoutScore: 84 },
    { id: 45, name: "Hakan Çalhanoğlu", team: "Inter Milan", league: "Serie A", appearances: 32, goals: 13, assists: 3, scoutScore: 85 },
    { id: 46, name: "Theo Hernández", team: "AC Milan", league: "Serie A", appearances: 34, goals: 5, assists: 7, scoutScore: 83 },
    { id: 47, name: "Mike Maignan", team: "AC Milan", league: "Serie A", appearances: 35, goals: 0, assists: 0, scoutScore: 86 },
    { id: 48, name: "Ademola Lookman", team: "Atalanta", league: "Serie A", appearances: 31, goals: 11, assists: 8, scoutScore: 82 },
    { id: 49, name: "Marcus Thuram", team: "Inter Milan", league: "Serie A", appearances: 34, goals: 12, assists: 7, scoutScore: 83 },
    { id: 50, name: "Matteo Politano", team: "Napoli", league: "Serie A", appearances: 33, goals: 8, assists: 7, scoutScore: 81 },

    // ================== BUNDESLIGA (15 players) ==================
    { id: 51, name: "Harry Kane", team: "Bayern Munich", league: "Bundesliga", appearances: 32, goals: 36, assists: 8, scoutScore: 93 },
    { id: 52, name: "Jamal Musiala", team: "Bayern Munich", league: "Bundesliga", appearances: 33, goals: 12, assists: 8, scoutScore: 85 },
    { id: 53, name: "Florian Wirtz", team: "Bayer Leverkusen", league: "Bundesliga", appearances: 32, goals: 11, assists: 11, scoutScore: 86 },
    { id: 54, name: "Serge Gnabry", team: "Bayern Munich", league: "Bundesliga", appearances: 28, goals: 14, assists: 5, scoutScore: 83 },
    { id: 55, name: "Leroy Sané", team: "Bayern Munich", league: "Bundesliga", appearances: 34, goals: 10, assists: 13, scoutScore: 85 },
    { id: 56, name: "Donyell Malen", team: "Borussia Dortmund", league: "Bundesliga", appearances: 30, goals: 13, assists: 5, scoutScore: 82 },
    { id: 57, name: "Julian Brandt", team: "Borussia Dortmund", league: "Bundesliga", appearances: 32, goals: 7, assists: 12, scoutScore: 84 },
    { id: 58, name: "Victor Boniface", team: "Bayer Leverkusen", league: "Bundesliga", appearances: 23, goals: 14, assists: 8, scoutScore: 84 },
    { id: 59, name: "Deniz Undav", team: "Stuttgart", league: "Bundesliga", appearances: 30, goals: 18, assists: 7, scoutScore: 83 },
    { id: 60, name: "Serhou Guirassy", team: "Stuttgart", league: "Bundesliga", appearances: 28, goals: 28, assists: 2, scoutScore: 86 },
    { id: 61, name: "Jonas Hofmann", team: "Bayer Leverkusen", league: "Bundesliga", appearances: 33, goals: 8, assists: 11, scoutScore: 82 },
    { id: 62, name: "Alejandro Grimaldo", team: "Bayer Leverkusen", league: "Bundesliga", appearances: 34, goals: 10, assists: 13, scoutScore: 85 },
    { id: 63, name: "Xavi Simons", team: "RB Leipzig", league: "Bundesliga", appearances: 32, goals: 8, assists: 11, scoutScore: 83 },
    { id: 64, name: "Niclas Füllkrug", team: "Borussia Dortmund", league: "Bundesliga", appearances: 29, goals: 12, assists: 6, scoutScore: 82 },
    { id: 65, name: "Manuel Neuer", team: "Bayern Munich", league: "Bundesliga", appearances: 28, goals: 0, assists: 0, scoutScore: 85 },

    // ================== LIGUE 1 (15 players) ==================
    { id: 66, name: "Kylian Mbappé", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 34, goals: 29, assists: 7, scoutScore: 94 },
    { id: 67, name: "Jonathan David", team: "Lille", league: "Ligue 1", appearances: 37, goals: 24, assists: 4, scoutScore: 84 },
    { id: 68, name: "Alexandre Lacazette", team: "Lyon", league: "Ligue 1", appearances: 35, goals: 27, assists: 5, scoutScore: 85 },
    { id: 69, name: "Pierre-Emerick Aubameyang", team: "Marseille", league: "Ligue 1", appearances: 33, goals: 18, assists: 8, scoutScore: 83 },
    { id: 70, name: "Wissam Ben Yedder", team: "Monaco", league: "Ligue 1", appearances: 31, goals: 16, assists: 5, scoutScore: 82 },
    { id: 71, name: "Folarin Balogun", team: "Monaco", league: "Ligue 1", appearances: 30, goals: 8, assists: 5, scoutScore: 80 },
    { id: 72, name: "Marco Asensio", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 28, goals: 6, assists: 6, scoutScore: 81 },
    { id: 73, name: "Gonçalo Ramos", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 30, goals: 11, assists: 1, scoutScore: 80 },
    { id: 74, name: "Ousmane Dembélé", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 29, goals: 1, assists: 12, scoutScore: 82 },
    { id: 75, name: "Terem Moffi", team: "Nice", league: "Ligue 1", appearances: 32, goals: 11, assists: 3, scoutScore: 81 },
    { id: 76, name: "Martin Terrier", team: "Rennes", league: "Ligue 1", appearances: 30, goals: 9, assists: 4, scoutScore: 80 },
    { id: 77, name: "Randal Kolo Muani", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 32, goals: 6, assists: 9, scoutScore: 81 },
    { id: 78, name: "Bradley Barcola", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 28, goals: 7, assists: 5, scoutScore: 79 },
    { id: 79, name: "Amine Gouiri", team: "Rennes", league: "Ligue 1", appearances: 29, goals: 10, assists: 6, scoutScore: 80 },
    { id: 80, name: "Vitinha", team: "Paris Saint-Germain", league: "Ligue 1", appearances: 33, goals: 4, assists: 8, scoutScore: 82 }
];

function getAllPlayers() {
    return playersData;
}

function getPlayersByLeague(league) {
    if (league === 'all') return playersData;
    const leagueMap = {
        'premier': 'Premier League',
        'la-liga': 'La Liga',
        'serie-a': 'Serie A',
        'bundesliga': 'Bundesliga',
        'ligue-1': 'Ligue 1'
    };
    return playersData.filter(player => player.league === leagueMap[league]);
}

function searchPlayers(query, league = 'all') {
    let results = league === 'all' ? playersData : getPlayersByLeague(league);
    
    if (query) {
        const searchTerm = query.toLowerCase().trim();
        results = results.filter(player => 
            player.name.toLowerCase().includes(searchTerm) ||
            player.team.toLowerCase().includes(searchTerm) ||
            player.league.toLowerCase().includes(searchTerm)
        );
    }
    
    return results;
}

function sortPlayers(players, sortBy) {
    const sorted = [...players];
    
    switch(sortBy) {
        case 'score':
            return sorted.sort((a, b) => b.scoutScore - a.scoutScore);
        case 'goals':
            return sorted.sort((a, b) => b.goals - a.goals);
        case 'assists':
            return sorted.sort((a, b) => b.assists - a.assists);
        case 'appearances':
            return sorted.sort((a, b) => b.appearances - a.appearances);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'team':
            return sorted.sort((a, b) => a.team.localeCompare(b.team));
        default:
            return sorted;
    }
}

function calculateAverageScore(players) {
    if (players.length === 0) return 0;
    const total = players.reduce((sum, player) => sum + player.scoutScore, 0);
    return Math.round(total / players.length);
}

function getTopScorer(players) {
    if (players.length === 0) return null;
    return players.reduce((top, player) => player.goals > top.goals ? player : top);
}

function getTopAssister(players) {
    if (players.length === 0) return null;
    return players.reduce((top, player) => player.assists > top.assists ? player : top);
}