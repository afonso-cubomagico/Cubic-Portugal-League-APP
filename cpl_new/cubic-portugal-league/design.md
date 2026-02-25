# Design da Aplicação Cubic Portugal League

## Visão Geral
Aplicação móvel que integra conteúdo de dois sites da Cubic Portugal League, permitindo aos utilizadores aceder a classificações e informações de jogos diretamente na app, sem necessidade de redirecionamento externo.

## Orientação & Princípios
- **Orientação**: Portrait (9:16)
- **Uso**: Uma mão
- **Padrão**: Segue Apple Human Interface Guidelines (HIG) — deve parecer uma app iOS nativa

## Lista de Ecrãs

1. **Home Screen** (Ecrã Principal)
   - Dois botões principais para aceder aos conteúdos
   - Cada botão abre um ecrã com WebView integrada

2. **Classificações Screen** (Ecrã de Classificações)
   - Exibe conteúdo de `cpl-classificacoes.netlify.app`
   - WebView integrada com o site
   - Botão de voltar para Home

3. **Jogos Screen** (Ecrã de Jogos)
   - Exibe conteúdo de `cpl-go.netlify.app`
   - WebView integrada com o site
   - Botão de voltar para Home

## Conteúdo e Funcionalidade Primária

### Home Screen
- **Título**: "Cubic Portugal League"
- **Subtítulo**: "Bem-vindo à aplicação oficial"
- **Botão 1**: "Classificações"
  - Ícone: Troféu ou ranking
  - Ação: Navega para Classificações Screen
- **Botão 2**: "Jogos & Resultados"
  - Ícone: Bola ou calendário
  - Ação: Navega para Jogos Screen
- **Cor de fundo**: Branca (light) ou escura (dark mode)

### Classificações Screen
- **Header**: Título "Classificações"
- **Conteúdo**: WebView carregando `cpl-classificacoes.netlify.app`
- **Controles**: Botão de voltar (back button)
- **Funcionalidade**: Scroll, interações do site funcionam normalmente

### Jogos Screen
- **Header**: Título "Jogos & Resultados"
- **Conteúdo**: WebView carregando `cpl-go.netlify.app`
- **Controles**: Botão de voltar (back button)
- **Funcionalidade**: Scroll, interações do site funcionam normalmente

## Fluxos de Utilizador Principais

1. **Aceder a Classificações**
   - Utilizador abre app → Home Screen
   - Utilizador toca "Classificações"
   - App navega para Classificações Screen
   - WebView carrega `cpl-classificacoes.netlify.app`
   - Utilizador pode interagir com o conteúdo
   - Utilizador toca "Voltar" para regressar a Home

2. **Aceder a Jogos**
   - Utilizador abre app → Home Screen
   - Utilizador toca "Jogos & Resultados"
   - App navega para Jogos Screen
   - WebView carrega `cpl-go.netlify.app`
   - Utilizador pode interagir com o conteúdo
   - Utilizador toca "Voltar" para regressar a Home

## Escolhas de Cor

- **Primária**: #0a7ea4 (Azul corporativo)
- **Fundo**: #ffffff (Branco) em light mode, #151718 (Escuro) em dark mode
- **Texto**: #11181C (Escuro) em light mode, #ECEDEE (Claro) em dark mode
- **Superfícies**: #f5f5f5 (Cinzento claro) em light mode, #1e2022 (Cinzento escuro) em dark mode
- **Acentos**: Verde (#22C55E) para sucesso, Laranja (#F59E0B) para avisos, Vermelho (#EF4444) para erros

## Componentes Principais

- **ScreenContainer**: Componente de SafeArea para cada ecrã
- **Botões**: TouchableOpacity com feedback visual (escala + opacidade)
- **WebView**: Componente nativa para carregar sites
- **Header**: Barra de navegação com título e botão de voltar
- **ScrollView**: Para conteúdo que pode exceder a altura do ecrã
