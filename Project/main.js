document.addEventListener('DOMContentLoaded', () => {

    const domManipulator = new DOMManipulator();
    domManipulator.initialize();
    
    const allPlayers = getAllPlayers();
    domManipulator.filteredPlayers = sortPlayers(allPlayers, 'score');
    
    domManipulator.setupEventListeners();
    
    domManipulator.updatePlayersDisplay();
    
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    console.log('Football Scout Analyzer initialized successfully!');
});