# n8n Random Node

Um conector personalizado para a plataforma de automação n8n que gera números aleatórios verdadeiros usando a API do Random.org.

## 📋 Pré-requisitos

- **Node.js** 20+ (LTS recomendado)
- **Docker** e **Docker Compose**
- **Git** (para clonar o repositório)

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/caiov/n8n-nodes-random.git
cd n8n-nodes-random
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Compile o projeto

```bash
npm run build
```

## 🐳 Executando o Serviço Localmente

### Usando Docker Compose (Recomendado)

1. **Inicie os serviços:**
   ```bash
   docker-compose up -d
   ```

2. **Aguarde os serviços iniciarem** (aproximadamente 30 segundos)

3. **Acesse o n8n:**
   - URL: http://localhost:5678
   - Usuário: `admin`
   - Senha: `admin`

4. **Verifique o status dos containers:**
   ```bash
   docker-compose ps
   ```

### Parando os serviços

```bash
docker-compose down
```

### Limpando dados (reset completo)

```bash
docker-compose down -v
```

## ⚙️ Configuração do Ambiente

### Variáveis de Ambiente

O projeto utiliza as seguintes variáveis de ambiente (configuradas no `docker-compose.yml`):

#### Banco de Dados PostgreSQL
- `POSTGRES_DB=n8n`
- `POSTGRES_USER=n8n`
- `POSTGRES_PASSWORD=n8n`
- `DB_POSTGRESDB_HOST=postgres`
- `DB_POSTGRESDB_PORT=5432`

#### n8n
- `N8N_BASIC_AUTH_ACTIVE=true`
- `N8N_BASIC_AUTH_USER=admin`
- `N8N_BASIC_AUTH_PASSWORD=admin`
- `WEBHOOK_URL=http://localhost:5678/`
- `GENERIC_TIMEZONE=America/Sao_Paulo`

### Personalizando a Configuração

Para alterar as credenciais ou configurações, edite o arquivo `docker-compose.yml`:

```yaml
environment:
  - N8N_BASIC_AUTH_USER=seu_usuario
  - N8N_BASIC_AUTH_PASSWORD=sua_senha
  - GENERIC_TIMEZONE=America/Sao_Paulo
```

## 🧪 Executando os Testes

### Teste Manual do Conector

1. **Acesse o n8n** em http://localhost:5678
2. **Crie um novo workflow**
3. **Adicione o nó "Random"** na categoria "Transform"
4. **Configure os parâmetros:**
   - **Minimum Value**: 1
   - **Maximum Value**: 100
5. **Execute o workflow**

### Teste de Validação

O conector deve retornar um JSON similar a:

```json
{
  "randomNumber": 42,
  "min": 1,
  "max": 100,
  "timestamp": "2025-24-24T12:00:00.000Z"
}
```

### Casos de Teste

| Teste | Min | Max | Resultado Esperado |
|-------|-----|-----|-------------------|
| Valores normais | 1 | 100 | Número entre 1-100 |
| Valores iguais | 50 | 50 | Sempre 50 |
| Valores negativos | -10 | 10 | Número entre -10 e 10 |
| Valores inválidos | 100 | 1 | Erro de validação |

## 🔧 Desenvolvimento

### Estrutura do Projeto

```
├── dist/                    # Arquivos compilados
│   └── nodes/
│       └── Random/
├── nodes/                   # Código fonte
│   └── Random/
│       ├── Random.node.ts   # Implementação do conector
├── docker-compose.yml       # Configuração Docker
├── n8n.config.js           # Configuração n8n
├── package.json            # Dependências
└── tsconfig.json           # Configuração TypeScript
```

### Scripts Disponíveis

```bash
# Compilar o projeto
npm run build

# Publicar o pacote
npm run prepublishOnly
```

### Modo de Desenvolvimento

1. **Compile em modo watch:**
   ```bash
   npx tsc --watch
   ```

2. **Em outro terminal, inicie o Docker:**
   ```bash
   docker-compose up -d
   ```

3. **As alterações serão refletidas automaticamente** após a recompilação

## 📚 Como Usar o Conector

### Parâmetros

- **Minimum Value**: Valor mínimo para o número aleatório (inclusivo)
- **Maximum Value**: Valor máximo para o número aleatório (inclusivo)

### Validações

- Ambos os valores devem ser inteiros
- Valor mínimo deve ser menor que o valor máximo
- Suporte a valores negativos

### API Utilizada

O conector utiliza a API pública do Random.org:
- **Endpoint**: `https://www.random.org/integers/`
- **Parâmetros**: `num=1&min={min}&max={max}&col=1&base=10&format=plain&rnd=new`

## 🐛 Solução de Problemas

### Conector não aparece no n8n

1. Verifique se o projeto foi compilado:
   ```bash
   npm run build
   ```

2. Verifique se o volume está montado corretamente:
   ```bash
   docker-compose logs n8n
   ```

3. Reinicie o container:
   ```bash
   docker-compose restart n8n
   ```

### Erro de API

1. Verifique a conexão com a internet
2. Verifique se a API do Random.org está funcionando
3. Consulte os logs:
   ```bash
   docker-compose logs n8n
   ```

### Erro de Compilação

1. Verifique se todas as dependências estão instaladas:
   ```bash
   npm install
   ```

2. Limpe e reinstale as dependências:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```


