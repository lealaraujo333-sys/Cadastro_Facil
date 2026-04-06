// ==========================================
// SORRIA BEM - VERSÃO SIMPLES
// Preenche campos quando estiver no CRM
// ==========================================

const CRM_CONFIG = {
  url: 'http://sistema.clinicasorriabem.com.br/CRM/Contato/Cadastrar',
  selectors: {
    name: '#Pessoa_Nome',
    phone: '#Pessoa_TelefoneCelular',
    email: '#Pessoa_Email',
    midia: '#MidiaId',
    produto: '#ProdutoServicoId',
    assistant: '#AssistenteId',
    orientador: '#OrientadorId',
    gerenteComercial: '#GerenteComercialId',
    gerenteGeral: '#GerenteGeralComercialId',
    expediente: 'input[name="VisitaDuranteExpediente"][value="true"]',
    submit: 'button[type="submit"]'
  },
  fixedValues: {
    midiaAssistente: '1596',
    midiaIndicacao: '1363',
    produto: '306',
    orientador: '1671056',
    gerenteComercial: '1485679',
    gerenteGeral: '337758',
    email: 'não tem'
  },
  assistantMapping: {
    'ANNA BEATRIZ': '1569951',
    'LEANDRA TRAJANO': '1707998',
    'RUAN ALEXANDRE': '1653863'
  }
};

const CONTRACT_CONFIG = {
  url: 'http://sistema.clinicasorriabem.com.br/Ortodontia/Contrato/CadastrarNovo',
  selectors: {
    formaPagamento: '#FormaPagamentoId',
    gerenteGeral: '#GerenteGeralComercialId',
    gerenteComercial: '#GerenteComercialId',
    orientador: '#OrientadorId',
    dentistaAvaliacao: '#DentistaAvaliacaoId',
    midia: '#MidiaId',
    dataPrimeiraParcela: '#DataPrimeiraParcela',
    dataSegundaParcela: '#DataSegundaParcela'
  },
  fixedValues: {
    formaPagamento: '1',        // Boleto
    gerenteGeral: '337758',     // FABIO ULLMANN
    gerenteComercial: '1485679', // YNGRID EMANOELE
    orientador: '1671056',      // JORGE LEAL
    dentistaAvaliacao: '637841', // AGENDA EVOLUÇÃO
    midia: '1596'               // ASSISTENTE
  }
};

let stats = { today: 0, total: 0 };

document.addEventListener('DOMContentLoaded', () => {
  console.log('🦷 Sorria Bem');
  loadStats();
  setupEvents();
  applyPhoneMask();
  showScreen('home');
});

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(name + 'Screen').classList.add('active');
}

function setupEvents() {
  document.getElementById('btnAddLead').onclick = () => {
    document.getElementById('leadForm').reset();
    document.getElementById('assistantGroup').style.display = 'none';
    showScreen('form');
  };
  
  document.getElementById('btnFillContract').onclick = handleFillContract;
  
  document.getElementById('btnBack').onclick = () => showScreen('home');
  document.getElementById('btnNewLead').onclick = () => {
    document.getElementById('leadForm').reset();
    document.getElementById('assistantGroup').style.display = 'none';
    showScreen('form');
  };
  document.getElementById('btnClose').onclick = () => showScreen('home');
  document.getElementById('btnRetry').onclick = () => showScreen('form');
  document.getElementById('btnBackToHome').onclick = () => showScreen('home');
  
  document.getElementById('leadType').onchange = (e) => {
    const assistantGroup = document.getElementById('assistantGroup');
    const assistantSelect = document.getElementById('leadAssistant');
    
    if (e.target.value === 'assistente') {
      assistantGroup.style.display = 'block';
      assistantSelect.setAttribute('required', 'required');
    } else {
      assistantGroup.style.display = 'none';
      assistantSelect.removeAttribute('required');
    }
  };
  
  document.getElementById('leadForm').onsubmit = handleSubmit;
}

function applyPhoneMask() {
  const input = document.getElementById('leadPhone');
  input.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
      if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      } else {
        value = value.replace(/^(\d*)/, '($1');
      }
    }
    e.target.value = value;
  });
}

async function handleSubmit(e) {
  e.preventDefault();
  
  const data = {
    name: document.getElementById('leadName').value.trim(),
    phone: document.getElementById('leadPhone').value.replace(/\D/g, ''),
    type: document.getElementById('leadType').value,
    assistant: document.getElementById('leadAssistant').value
  };
  
  if (!data.name || !data.phone || !data.type) {
    alert('Preencha todos os campos obrigatórios!');
    return;
  }
  
  if (data.type === 'assistente' && !data.assistant) {
    alert('Selecione o assistente!');
    return;
  }
  
  showScreen('loading');
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('sistema.clinicasorriabem.com.br')) {
      throw new Error('Você precisa estar na página de cadastro do CRM!');
    }
    
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fillCRM,
      args: [data, CRM_CONFIG]
    });
    
    if (result[0].result.success) {
      updateStats();
      showScreen('success');
    } else {
      throw new Error(result[0].result.error);
    }
  } catch (error) {
    console.error('Erro:', error);
    document.getElementById('errorMessage').textContent = error.message;
    showScreen('error');
  }
}

function fillCRM(data, config) {
  console.log('🦷 Preenchendo CRM');
  
  try {
    function setValue(selector, value) {
      const el = document.querySelector(selector);
      if (!el) return false;
      
      const desc = Object.getOwnPropertyDescriptor(
        el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype,
        'value'
      );
      if (desc && desc.set) {
        desc.set.call(el, value);
      } else {
        el.value = value;
      }
      
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.dispatchEvent(new Event('blur', { bubbles: true }));
      
      if (el.tagName === 'SELECT' && window.$ && $(el).data('select2')) {
        $(el).trigger('change.select2');
      }
      
      return true;
    }
    
    setValue(config.selectors.name, data.name.toUpperCase());
    setValue(config.selectors.phone, data.phone);
    setValue(config.selectors.email, config.fixedValues.email);
    
    if (data.type === 'indicacao') {
      setValue(config.selectors.midia, config.fixedValues.midiaIndicacao);
    } else {
      setValue(config.selectors.midia, config.fixedValues.midiaAssistente);
    }
    
    setValue(config.selectors.produto, config.fixedValues.produto);
    
    if (data.type === 'assistente' && data.assistant) {
      const assistantId = config.assistantMapping[data.assistant];
      if (assistantId) setValue(config.selectors.assistant, assistantId);
    }
    
    setValue(config.selectors.orientador, config.fixedValues.orientador);
    setValue(config.selectors.gerenteComercial, config.fixedValues.gerenteComercial);
    setValue(config.selectors.gerenteGeral, config.fixedValues.gerenteGeral);
    
    const radio = document.querySelector(config.selectors.expediente);
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function loadStats() {
  chrome.storage.local.get(['stats', 'lastDate'], (result) => {
    const today = new Date().toDateString();
    if (result.lastDate !== today) {
      stats = { today: 0, total: result.stats?.total || 0 };
    } else {
      stats = result.stats || { today: 0, total: 0 };
    }
    updateStatsDisplay();
  });
}

function updateStats() {
  const today = new Date().toDateString();
  stats.today++;
  stats.total++;
  chrome.storage.local.set({ stats, lastDate: today });
  updateStatsDisplay();
}

function updateStatsDisplay() {
  document.getElementById('todayCount').textContent = stats.today;
  document.getElementById('totalCount').textContent = stats.total;
}

// PREENCHER CONTRATO
async function handleFillContract() {
  showScreen('loading');
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url || !tab.url.includes('Ortodontia/Contrato/CadastrarNovo')) {
      throw new Error('Você precisa estar na página de cadastro de contrato!');
    }
    
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fillContract,
      args: [CONTRACT_CONFIG]
    });
    
    if (result[0].result.success) {
      showScreen('success');
    } else {
      throw new Error(result[0].result.error);
    }
  } catch (error) {
    console.error('Erro:', error);
    document.getElementById('errorMessage').textContent = error.message;
    showScreen('error');
  }
}

function fillContract(config) {
  console.log('📄 Preenchendo Contrato');
  
  try {
    function setValue(selector, value) {
      const el = document.querySelector(selector);
      if (!el) return false;
      
      const desc = Object.getOwnPropertyDescriptor(
        el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype,
        'value'
      );
      if (desc && desc.set) {
        desc.set.call(el, value);
      } else {
        el.value = value;
      }
      
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      el.dispatchEvent(new Event('blur', { bubbles: true }));
      
      console.log('✓', selector, '=', value);
      return true;
    }
    
    // Calcular datas
    const hoje = new Date();
    const primeiraParcela = String(hoje.getDate()).padStart(2, '0') + '/' + 
                            String(hoje.getMonth() + 1).padStart(2, '0') + '/' + 
                            hoje.getFullYear();
    
    const proximoMes = new Date(hoje);
    proximoMes.setMonth(proximoMes.getMonth() + 1);
    const segundaParcela = String(proximoMes.getDate()).padStart(2, '0') + '/' + 
                           String(proximoMes.getMonth() + 1).padStart(2, '0') + '/' + 
                           proximoMes.getFullYear();
    
    // Preencher campos
    setValue(config.selectors.formaPagamento, config.fixedValues.formaPagamento);
    setValue(config.selectors.gerenteGeral, config.fixedValues.gerenteGeral);
    setValue(config.selectors.gerenteComercial, config.fixedValues.gerenteComercial);
    setValue(config.selectors.orientador, config.fixedValues.orientador);
    setValue(config.selectors.dentistaAvaliacao, config.fixedValues.dentistaAvaliacao);
    setValue(config.selectors.midia, config.fixedValues.midia);
    setValue(config.selectors.dataPrimeiraParcela, primeiraParcela);
    setValue(config.selectors.dataSegundaParcela, segundaParcela);
    
    console.log('✅ Contrato preenchido!');
    console.log('📅 1ª Parcela:', primeiraParcela);
    console.log('📅 2ª Parcela:', segundaParcela);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

