# AutoSpec

### 👥 Integrantes do Grupo

| Nome          | RM         | 
| ------------- | --------   |
| Fernando Carlos | RM558095 |
| Julia Carolina | RM000000  |

## 📝 Sobre o projeto
### O problema
Na hora de pesquisar carros, a experiência normalmente fica espalhada entre dezenas de abas, sites diferentes e comparações manuais. O usuário precisa abrir páginas separadas para consultar desempenho, preço, consumo, porta-malas, potência, conectividade e outros detalhes importantes antes de decidir qual veículo faz mais sentido para o seu perfil.

Além disso, muitas plataformas acabam focando apenas em anúncios de venda, deixando a comparação técnica entre veículos em segundo plano.

### A solução
O **AutoSpec** foi desenvolvido como um aplicativo mobile de comparação inteligente de veículos, permitindo que o usuário pesquise modelos, selecione carros simultaneamente e visualize diferenças técnicas de forma centralizada e organizada.

O aplicativo oferece um fluxo rápido de comparação, histórico de comparações realizadas e autenticação local de usuários, criando uma experiência simples, mas funcional, para consulta automotiva.

### Desafio Ford Escolhido
#### Comparação e experiência digital automotiva.
Escolhemos este desafio porque a experiência de pesquisa automotiva ainda é extremamente fragmentada. A ideia do projeto foi transformar esse processo em algo mais visual, rápido e intuitivo dentro de um aplicativo mobile moderno.

Além disso, o tema permitiu trabalhar conceitos importantes de desenvolvimento mobile como autenticação, persistência local, gerenciamento global de estado, navegação protegida, componentização e manipulação de listas dinâmicas.

### Funcionalidades Implementadas

### 🔐 Sistema de autenticação
- **Cadastro de usuários**
- **Login persistente com AsyncStorage**
- **Logout seguro**
- **Proteção de rotas privadas**
- **Bloqueio de acesso às tabs sem autenticação**


### 🚗 Sistema de comparação de veículos
- **Pesquisa dinâmica de carros**
- **Seleção de até 3 veículos simultaneamente**
- **Comparação técnica entre modelos**
- **Cards dinâmicos de seleção**
- **Remoção individual de veículos selecionados**

### 📊 Dados técnicos completos
Cada veículo presente no aplicativo possui uma estrutura detalhada de especificações técnicas. O sistema apresenta informações relacionadas a motorização, potência, torque, transmissão, tração, consumo urbano e rodoviário, velocidade máxima, aceleração, capacidade do tanque, dimensões do veículo, porta-malas, airbags, central multimídia e conectividade. A ideia foi criar uma comparação realmente útil para o usuário, simulando a experiência de plataformas automotivas reais.

### 🕘 Histórico de comparações
- **Salvamento automático das comparações realizadas**
- **Histórico persistente via AsyncStorage**
- **Limitação inteligente de registros para evitar armazenamento excessivo**

### 📦 Dataset automotivo
- **30 carros reais cadastrados**
- **SUVs, Sedans, Hatchs e Pickups**
- **Dados inspirados em especificações reais**
- **Imagens online integradas ao app**

### 🎨 Interface e experiência visual
A interface do aplicativo foi desenvolvida utilizando uma proposta visual moderna em dark mode, buscando transmitir uma aparência mais próxima de plataformas automotivas atuais. Durante a navegação, o usuário recebe feedback visual constante sobre os carros selecionados, além de conseguir navegar pelas comparações através de scroll horizontal e componentes reutilizáveis. Também foi implementada navegação por Tabs para facilitar o acesso rápido às principais áreas do aplicativo.

### 🛠️ Decisões Técnicas
#### Stack escolhida
O projeto foi desenvolvido utilizando:
**React Native**, **Expo**, **Expo Router**, **AsyncStorage** e **Context API**

Optamos pelo React Native com Expo pela velocidade de desenvolvimento, facilidade de testes mobile e excelente integração com navegação, armazenamento local e componentização.

O Expo Router foi escolhido para simplificar o sistema de rotas utilizando estrutura baseada em pastas, o que deixou a navegação mais organizada e escalável.

📁 **Estrutura de pastas**
```
└── app/
    ├── (tabs)/
    components/
    context/
    public/
    storage/
    styles/
```

### Gerenciamento de estado
- **AuthContext:** foi criado para centralizar toda a lógica de autenticação da aplicação. Ele é responsável pelo gerenciamento do usuário autenticado, persistência de login via AsyncStorage, cadastro, login, logout e proteção das rotas privadas. Isso permitiu evitar repetição de lógica entre telas e facilitou bastante o controle de acesso do aplicativo.
- **CarsContext:**  foi utilizado para armazenar globalmente os dados relacionados aos veículos da aplicação. Através dele, foi possível controlar a lista de carros disponíveis, seleção de veículos para comparação, histórico de comparações e sincronização das informações entre diferentes telas sem precisar passar props manualmente entre múltiplos componentes.

### Navegação
A navegação foi estruturada utilizando:

 - **Stack Navigation**
- **Tabs Navigation**
- **Rotas protegidas**

O arquivo app/(tabs)/_layout.js realiza a verificação de autenticação antes da renderização das tabs privadas.

## 🚀 Como Rodar o Projeto

Pré-requisitos
- Node.js instalado.
- Expo Go instalado no seu smartphone (para teste físico) ou um emulador Android/iOS configurado.

### Passo a Passo
#### 1. Clone o repositório:
```
git clone https://github.com/seu-usuario/fiap-mdi-sprint-autospec.git
```

#### 2. Acesse a pasta do projeto:
```
cd fiap-mdi-sprint-autospec
```
#### 3. Instale as dependências:
```
npm install
```
#### 4. Inicie o projeto:
```
npx expo start
```
#### 5. Escaneie o QR Code com o app Expo Go ou pressione a para Android / i para iOS se estiver usando emulador.

## 📸 Telas do App
<div style="display: flex; flex-direction: row; gap: 10px;">
<img src="https://i.imgur.com/vQUIB7A.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/N0m81Mq.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/OAsz1EL.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/XoFIQxK.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/f0dPK8W.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/x2ELFTT.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/iohWg8B.png" width="200px" height="450px"/>
<img src="https://i.imgur.com/CvB4qhs.png" width="200px" height="450px"/>
</div>

## 📸 Fluxo do App em funcionamento
[Clique aqui para ver o vídeo no YouTube](https://youtube.com/shorts/vxKSlNy3uvM?feature=share)

## 🔧 Problemas resolvidos durante o desenvolvimento
Durante o desenvolvimento do projeto, encontramos alguns problemas que precisaram ser resolvidos rápidamente para o funcionamento da aplicação. Entre os principais ajustes realizados, estão a correção de duplicação de keys em listas renderizadas pelo React e a sincronização incorreta da seleção de veículos. Também foram feitos ajustes relacionados à renderização dinâmica dos componentes e atualização visual correta dos cards selecionados, problemas que ajudaram bastante no entendimento prático do funcionamento interno do React Native e do gerenciamento global de estado.

## 📈 Próximos Passos
Como próximos passos para o desenvolvimento futuro do projeto, há opções como:

 - integração com API automotiva real
- filtros avançados de comparação
- favoritos
- autenticação com backend real
- comparação gráfica de desempenho

Entre outros, que iremos aplicando na medida do que julguemos necessário e o que poderia ser interessante para o nosso projeto.

#### 2026 - CarSpec
