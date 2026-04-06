// Background Service Worker - Sorria Bem
console.log('🦷 Sorria Bem - Service Worker iniciado');

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('✅ Extensão instalada');
    
    // Configuração inicial
    chrome.storage.sync.set({
      assistants: ['Maria Silva', 'João Santos', 'Ana Paula']
    });
    
    chrome.storage.local.set({
      stats: { today: 0, total: 0 },
      lastDate: new Date().toDateString()
    });
  }
});
