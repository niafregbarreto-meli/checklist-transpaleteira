# Checklist de Transpaleteira - Mercado Livre Operações Um

Um checklist interativo e responsivo para inspeção de transpaleteiras conforme a **Norma NR-11** de Operações com Equipamentos de Carga.

## 🎯 Objetivo

Garantir a segurança do operador e o bom funcionamento do equipamento através de uma inspeção sistemática e documentada.

## ✅ Funcionalidades

- **Checklist Completo**: 13 itens essenciais divididos em 3 categorias
- **Interface Mercado Livre Brasil**: Design moderno com cores da marca
- **Responsivo**: Funciona em desktop, tablet e mobile
- **Persistência Local**: Salva os dados no navegador (localStorage)
- **Relatórios**: Exporte dados em formato CSV
- **Validação**: Validação de campos obrigatórios
- **Status em Tempo Real**: Acompanhe o progresso da inspeção

## 📋 Categorias de Inspeção

### 1. Inspeção Visual e Estrutural
- Garfos (rachaduras e deformidades)
- Rodas e rolamentos
- Vazamentos de óleo hidráulico
- Estrutura geral

### 2. Sistema Hidráulico e Comandos
- Elevação dos garfos
- Alavancas e botões
- Sistema de direção

### 3. Equipamentos Elétricos (Transpaleteiras Elétricas)
- Bateria
- Botão de emergência
- Freios
- Buzina e sinais sonoros

## 🚀 Como Usar

### Instalação

```bash
# Clonar o repositório
git clone <repo-url>
cd checklist-transpaleteira

# Abrir no navegador
# Basta abrir o arquivo index.html em um navegador web
```

### Utilizando o Checklist

1. Preencha as informações do operador
2. Insira o ID da transpaleteira
3. Selecione a data da inspeção
4. Marque cada item conforme verifica
5. Adicione observações se necessário
6. Clique em "Finalizar Inspeção"

### Exportar Dados

Os dados são salvos automaticamente no localStorage. Para exportar:

```javascript
exportToCSV(); // Exporta todos os checklists em CSV
```

## 🎨 Customização

### Cores Mercado Livre
- **Azul Primário**: #3483FA
- **Amarelo Destaque**: #FFED4E
- **Cinza Escuro**: #1F2937

### Estrutura de Arquivos

```
checklist-transpaleteira/
├── index.html      # Estrutura HTML
├── styles.css      # Estilos e responsividade
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 📱 Responsividade

- **Desktop**: Layout completo com 2 colunas
- **Tablet**: Layout adaptado
- **Mobile**: Layout único com todos elementos em coluna

## 🔒 Segurança

- Dados armazenados localmente (localStorage)
- Validação de entrada no cliente
- Sem envio de dados pessoais para terceiros

## 📊 Estrutura de Dados

Cada checklist salvo contém:

```json
{
  "id": "CHECKLIST-1234567890",
  "timestamp": "2024-01-15T10:30:00Z",
  "operador": "João Silva",
  "equipamento_id": "TP-001",
  "data_inspecao": "2024-01-15",
  "observacoes_gerais": "Equipamento funcionando normalmente",
  "secoes": {
    "secao_1": [...],
    "secao_2": [...],
    "secao_3": [...]
  }
}
```

## 🔧 Integração com Backend

Para integrar com um servidor backend, modifique a função `submitToServer()` em `script.js`:

```javascript
async function submitToServer(data) {
  const response = await fetch('/api/checklists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

## 📋 Conformidade

- ✅ Atende à **Norma NR-11** (Operações com Transpaleteiras)
- ✅ Inclui itens de segurança essenciais
- ✅ Documentação para auditoria

## 🤝 Contribuindo

Para melhorias, abra um pull request com:
- Descrição da mudança
- Testes aplicáveis
- Documentação atualizada

## 📤 Deploy no Grid (Mercado Livre)

Para fazer upload deste checklist ao **Grid** (plataforma de Mercado Livre):

### Rápido (1 minuto)

```bash
# 1. Gere um token em: https://grid.adminml.com/my → Configurações → API Tokens

# 2. Instale dependências
pip install requests

# 3. Faça upload
python3 upload-to-grid.py --token "seu_token_aqui"
```

Pronto! Seu checklist estará disponível em uma URL compartilhável.

**[→ Guia Completo de Deploy](GRID_DEPLOYMENT.md)**

### Arquivos para Grid

- `checklist-standalone.html` - Versão autocontendida (recomendada para upload)
- `upload-to-grid.py` - Script Python para automatizar o upload

## 📞 Suporte

Contate o time de Operações Um para dúvidas ou sugestões.

## 📝 Licença

Mercado Livre - Uso Interno

---

**Versão**: 1.0.0  
**Última atualização**: 2024-01-15  
**Mantidor**: Operações Um - Segurança & Conformidade  
**Deploy**: Grid Mercado Livre
