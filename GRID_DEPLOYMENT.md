# 📤 Deployment a Grid - Mercado Livre

Guia completo para fazer upload do Checklist de Transpaleteira ao Grid.

## 🎯 O que é Grid?

**Grid** é a plataforma de Mercado Livre para armazenar, versionar e compartilhar documentos com agentes IA e colaboradores.

- **Upload**: Salve seus arquivos em object storage
- **Versioning**: Mantenha histórico de alterações
- **Search**: Busca por significado com vector search
- **Permissions**: Compartilhe com permissões específicas
- **API**: Acesso programático para agentes

## 📋 Pré-requisitos

1. Acesso a https://grid.adminml.com/my
2. Gerar um **API Token** (veja seção de Tokens)
3. Python 3.7+ (para usar o script de upload)

## 🔐 Gerando seu Token de API

1. Acesse https://grid.adminml.com/my
2. Vá para **⚙️ Configurações** (canto superior direito)
3. Selecione **🔑 API Tokens**
4. Clique em **+ Gerar Token**
5. Nomeie seu token (ex: "checklist-transpaleteira")
6. Copie o token gerado

⚠️ **Segurança**: Guarde seu token em segurança. Nunca compartilhe em repositórios públicos!

## 🚀 Método 1: Script Python (Recomendado)

### Instalação

```bash
# Instalar dependências
pip install requests

# Ou com requirements.txt
pip install -r requirements.txt
```

### Uso Básico

```bash
python3 upload-to-grid.py \
  --token "seu_token_aqui"
```

### Opções Avançadas

```bash
# Upload com arquivo específico
python3 upload-to-grid.py \
  --token "seu_token_aqui" \
  --file checklist-standalone.html

# Compartilhar com equipes específicas
python3 upload-to-grid.py \
  --token "seu_token_aqui" \
  --share-with operacoes-um@mercadolivre.com seguranca@mercadolivre.com

# Upload privado (sem compartilhamento)
python3 upload-to-grid.py \
  --token "seu_token_aqui" \
  --no-share

# Modo verbose (saída detalhada)
python3 upload-to-grid.py \
  --token "seu_token_aqui" -v
```

### Exemplo de Saída

```
🚀 Grid Upload - Checklist Transpaleteira
==================================================
📄 Arquivo: checklist-standalone.html
📊 Tamanho: 0.05 MB

🚀 Fazendo upload para: https://grid.adminml.com/api/v1/documents
📌 Título: Checklist de Transpaleteira - Operação Um
🏷️  Tags: transpaleteira, checklist, segurança, nr-11, operações

✅ Upload realizado com sucesso!
📋 ID do Documento: doc_abc123xyz
🔗 Link de Visualização: https://grid.adminml.com/d/doc_abc123xyz/view
📥 Link de Download: https://grid.adminml.com/d/doc_abc123xyz/download

✅ Permissões definidas: operacoes-um@mercadolivre.com

==================================================
✅ Sucesso! Seu checklist está em:
   https://grid.adminml.com/d/doc_abc123xyz/view
```

## 📱 Método 2: Upload Manual via Interface Web

1. Acesse https://grid.adminml.com/my
2. Clique em **📤 Upload** ou **+ Novo Documento**
3. Selecione o arquivo `checklist-standalone.html`
4. Preencha os metadados:
   - **Título**: Checklist de Transpaleteira - Operação Um
   - **Descrição**: Checklist interativo para inspeção de transpaleteiras conforme NR-11
   - **Tags**: transpaleteira, checklist, segurança, nr-11, operações
5. Clique em **Compartilhar** para definir permissões

## 🔗 Links Úteis

Após o upload, você terá:

- **Link de Visualização**: `/d/{doc_id}/view`
  - Abra no navegador para usar o checklist interativo

- **Link de Download**: `/d/{doc_id}/download`
  - Baixe o arquivo HTML

- **Link Curto**: `/d/{doc_id}`
  - Compartilhe de forma simplificada

## 🤖 Uso com Agentes IA

Agentes podem acessar o checklist via API do Grid:

```bash
# Buscar documentos por tag
curl -H "Authorization: Bearer {token}" \
  "https://grid.adminml.com/api/v1/search?query=transpaleteira"

# Obter conteúdo de um documento
curl -H "Authorization: Bearer {token}" \
  "https://grid.adminml.com/api/v1/documents/{doc_id}"

# Download do arquivo
curl -H "Authorization: Bearer {token}" \
  "https://grid.adminml.com/api/v1/documents/{doc_id}/download"
```

## 📊 Atualizar o Checklist

Quando fizer alterações no código:

1. Edite o arquivo `checklist-standalone.html`
2. Faça upload novamente:
   ```bash
   python3 upload-to-grid.py --token "seu_token"
   ```
3. Grid manterá o histórico de versões

## 🔐 Variáveis de Ambiente (Segurança)

Para evitar expor o token em scripts, use variáveis de ambiente:

```bash
# Linux/macOS
export GRID_TOKEN="seu_token_aqui"
python3 upload-to-grid.py --token $GRID_TOKEN

# Windows
set GRID_TOKEN=seu_token_aqui
python upload-to-grid.py --token %GRID_TOKEN%
```

Ou crie um arquivo `.env`:

```ini
GRID_TOKEN=seu_token_aqui
```

E use em um script:

```python
import os
from dotenv import load_dotenv

load_dotenv()
token = os.getenv('GRID_TOKEN')
```

## 🆘 Troubleshooting

### Erro: "Unauthorized"
- Verifique se o token está correto
- Confirme se o token não expirou
- Gere um novo token se necessário

### Erro: "File too large"
- Grid tem limite de 100MB por arquivo
- O checklist HTML está bem dentro deste limite

### Erro: "Invalid file type"
- Certifique-se que está fazendo upload de um `.html`
- O script valida automaticamente

## 📞 Suporte

Para problemas ou dúvidas:
1. Consulte a documentação do Grid: https://grid.adminml.com/docs
2. Abra uma issue no repositório
3. Contate o time de Operações Um

---

**Versão**: 1.0.0  
**Última atualização**: 2024-01-15
