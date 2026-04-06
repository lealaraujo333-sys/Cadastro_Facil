# 🦷 Sorria Bem - Cadastro Rápido de Leads

## ✨ Extensão 100% Configurada e Pronta!

Esta extensão foi desenvolvida especificamente para o CRM da **Clínica Sorria Bem**.

Todos os seletores, valores e configurações já estão prontos no código!

---

## 🚀 INSTALAÇÃO (3 PASSOS)

### 1. Abrir Chrome Extensions
Digite na barra de endereços:
```
chrome://extensions/
```

### 2. Ativar Modo Desenvolvedor
Clique no switch "Modo do desenvolvedor" (canto superior direito)

### 3. Carregar Extensão
1. Clique em "Carregar sem compactação"
2. Selecione a pasta `dental-crm-sorriabem`
3. Pronto! ✅

---

## 💚 COMO USAR

### Cadastrar um Lead:

1. **Estar logado no CRM** Sorria Bem
2. **Clicar no ícone 🦷** da extensão
3. **Clicar em "Novo Lead"**
4. **Preencher:**
   - Nome do Lead
   - Telefone Celular
   - Origem (dropdown com opções do CRM)
   - Assistente (se não for indicação)
5. **Clicar em "Cadastrar no CRM"**
6. **Pronto!** Lead cadastrado automaticamente

---

## ⚙️ CONFIGURAÇÕES

### Gerenciar Assistentes:

1. Clique no botão **⚙️** (canto inferior direito)
2. Adicione ou remova assistentes da equipe
3. Clique em "Salvar"

**Assistentes padrão:**
- Maria Silva
- João Santos
- Ana Paula

---

## 🎯 VALORES JÁ CONFIGURADOS

### Origens Disponíveis (campo Mídia do CRM):

- Ação Externa (1383)
- Indicação (1363)
- Fachada (1370)
- Marketing Facebook (1380)
- Marketing Instagram (1393)
- Assistente (1596)
- Ligação Recebida (2906)

### Seletores do CRM (já configurados no código):

- **Nome:** `#Pessoa_Nome`
- **Telefone:** `#Pessoa_TelefoneCelular`
- **Email:** `#Pessoa_Email` ✅ Preenchido automaticamente com "não tem"
- **Origem:** `#MidiaId`
- **Assistente:** `#AssistenteId`
- **Expediente:** `input[name="VisitaDuranteExpediente"][value="true"]` ✅ Sempre marcado automaticamente
- **Botão Submit:** `button[type="submit"]`

---

## 📊 ESTATÍSTICAS

A extensão mostra:
- **Hoje:** Leads cadastrados no dia
- **Total:** Total de leads cadastrados

---

## 🆘 SOLUÇÃO DE PROBLEMAS

### Extensão não carrega?
1. Verifique se está em "Modo desenvolvedor"
2. Tente recarregar: botão ↻ na extensão

### Campos não preenchem?
1. Certifique-se de estar na página: `http://sistema.clinicasorriabem.com.br/CRM/Contato/Cadastrar`
2. Verifique se está logado no CRM

### Erro ao submeter?
- O CRM pode ter validações JavaScript
- Tente preencher manualmente primeiro para ver se há erros

---

## ✅ PRONTO PARA USAR!

Não precisa configurar NADA!

Todos os seletores e valores já estão prontos no código.

**Basta instalar e usar! 🚀**

---

**Desenvolvido para Clínica Sorria Bem**  
**Versão:** 1.0.0  
**Status:** ✅ Pronto para Produção
