# FloodVision

### Integrantes do Grupo

| Nome          | RM         | 
| ------------- | --------   |
| Fernando Carlos | RM558095 |
| Julia Carolina | RM558896  |

## Sobre o Projeto

### O Problema
Cidades sofrem com enchentes, alagamentos, transito parado, prejuizos e ate mortes. Mas muitas vezes:
- O alerta chega tarde
- As pessoas nao sabem o risco da regiao
- A prefeitura reage so depois

### A Solucao
O **FloodVision** foi desenvolvido como um aplicativo mobile de monitoramento inteligente de enchentes, permitindo que o usuario visualize focos de alagamento em tempo real, receba alertas de risco e reporte novas ocorrencias.

O aplicativo oferece um mapa visual de Sao Paulo com indicadores de enchente, informacoes climaticas, sistema de alertas e dicas de seguranca para a populacao.

### Desafio Escolhido
#### Monitoramento urbano e prevencao de desastres naturais.

Escolhemos este desafio porque enchentes sao um problema recorrente em grandes cidades brasileiras, especialmente em Sao Paulo. A ideia do projeto foi criar uma ferramenta visual e intuitiva que ajude cidadaos a se manterem informados e seguros.

## Funcionalidades Implementadas

### Sistema de Autenticacao
- Cadastro de usuarios
- Login persistente com AsyncStorage
- Logout seguro
- Protecao de rotas privadas
- Bloqueio de acesso as tabs sem autenticacao

### Mapa de Enchentes
- Visualizacao de Sao Paulo com focos de alagamento
- Pontos coloridos indicando nivel de risco (alto, medio, baixo)
- Legenda visual para interpretacao do mapa
- Zonas da cidade identificadas (Norte, Sul, Leste, Oeste)

### Sistema de Alertas
- Lista de alertas ativos em tempo real
- Classificacao por nivel de risco
- Status de cada ocorrencia (ativo/monitorando)
- Contagem de alertas e focos de alto risco

### Condicoes Climaticas
- Temperatura atual
- Umidade do ar
- Precipitacao (mm)
- Previsao de chuvas

### Reportar Enchentes
- Formulario para reportar novos focos
- Selecao de nivel de risco
- Descricao da situacao
- Historico de reportes do usuario

### Dicas de Seguranca
- Orientacoes para transito
- Cuidados com energia eletrica
- Numeros de emergencia (Defesa Civil, Bombeiros)
- Recomendacoes de abrigo

### Perfil do Usuario
- Informacoes da conta
- Estatisticas de reportes
- Configuracoes do app
- Informacoes sobre o projeto

## Tecnologias Utilizadas

- **React Native** - Framework mobile
- **Expo** - Plataforma de desenvolvimento
- **Expo Router** - Navegacao baseada em arquivos
- **AsyncStorage** - Persistencia local
- **Context API** - Gerenciamento de estado

## Estrutura do Projeto

```
app/
  _layout.js          # Layout raiz com providers
  index.js            # Tela de login
  cadastro.js         # Tela de cadastro
  (tabs)/
    _layout.js        # Layout das abas
    home.js           # Mapa de enchentes
    alertas.js        # Lista de alertas e reportes
    perfil.js         # Perfil do usuario

context/
  AuthContext.js      # Autenticacao
  FloodContext.js     # Estado de enchentes e clima

storage/
  floodStorage.js     # Persistencia de alertas
  userStorage.js      # Persistencia de usuarios
```

## Gerenciamento de Estado

- **AuthContext:** Centraliza a logica de autenticacao, gerenciamento do usuario, persistencia de login, cadastro, logout e protecao de rotas.

- **FloodContext:** Armazena dados de enchentes, pontos de alagamento, condicoes climaticas, filtros e historico de reportes do usuario.

## Navegacao

A navegacao foi estruturada utilizando:
- Stack Navigation (login, cadastro)
- Tabs Navigation (home, alertas, perfil)
- Rotas protegidas com verificacao de autenticacao

## Como Rodar o Projeto

### Pre-requisitos
- Node.js instalado
- Expo Go instalado no smartphone ou emulador configurado

### Passo a Passo

1. Clone o repositorio:
```bash
git clone https://github.com/seu-usuario/fiap-mdi-sprint-floodvision.git
```

2. Acesse a pasta do projeto:
```bash
cd fiap-mdi-sprint-floodvision
```

3. Instale as dependencias:
```bash
npm install
```

4. Inicie o projeto:
```bash
npx expo start
```

5. Escaneie o QR Code com o Expo Go ou pressione `a` para Android / `i` para iOS.

## Niveis de Risco

| Nivel | Cor | Descricao |
|-------|-----|-----------|
| Alto | Vermelho | Enchente ativa, evite a regiao |
| Medio | Amarelo | Acumulo de agua, transito lento |
| Baixo | Verde | Area sob monitoramento |

## Observacoes

Este app utiliza dados mockados para demonstracao. Em producao, integraria com:
- APIs de clima em tempo real
- Sistema de IA para previsao de enchentes
- Dados do CGE (Centro de Gerenciamento de Emergencias)
- Notificacoes push para alertas

---

**2026 - FloodVision | FIAP MDI - Sprint de Desenvolvimento Mobile**
