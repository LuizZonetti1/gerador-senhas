<div align="center">

# 🔐 Gerador de Senhas

<p>
<img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
<img src="https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<em>Um aplicativo mobile desenvolvido com <strong>React Native</strong> e <strong>Expo</strong> para gerar senhas seguras e gerenciar suas senhas salvas de forma prática e intuitiva.</em>

</div>

---

<nav>
<details>
<summary><strong>📑 Índice</strong></summary>

- [📱 Sobre o Projeto](#-sobre-o-projeto)
- [✨ Funcionalidades](#-funcionalidades)
- [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [📁 Estrutura do Projeto](#-estrutura-do-projeto)
- [🚀 Como Executar o Projeto](#-como-executar-o-projeto)
- [📱 Como Usar](#-como-usar)
- [🔧 Scripts Disponíveis](#-scripts-disponíveis)
- [🏗️ Arquitetura do Código](#️-arquitetura-do-código)
- [🔒 Segurança e Privacidade](#-segurança-e-privacidade)
- [🤝 Contribuindo](#-contribuindo)
- [📝 Licença](#-licença)
- [📞 Contato](#-contato)

</details>
</nav>

---

<main>

<section id="sobre-o-projeto">

## 📱 Sobre o Projeto

O **Gerador de Senhas** é um aplicativo que permite aos usuários criar senhas seguras e personalizáveis, com a possibilidade de salvar e gerenciar suas senhas localmente no dispositivo. O app oferece uma interface limpa e intuitiva para uma experiência de usuário otimizada.

</section>

<section id="funcionalidades">

## ✨ Funcionalidades

<ul>
<li>🎯 <strong>Geração de Senhas Personalizadas</strong>: Controle o tamanho da senha através de um slider interativo</li>
<li>🔒 <strong>Senhas Seguras</strong>: Combinação de letras (maiúsculas e minúsculas), números e símbolos especiais</li>
<li>💾 <strong>Armazenamento Local</strong>: Salve suas senhas favoritas no dispositivo</li>
<li>📋 <strong>Cópia Rápida</strong>: Copie senhas para a área de transferência com um toque longo</li>
<li>📱 <strong>Gerenciamento de Senhas</strong>: Visualize e remova senhas salvas</li>
<li>🎨 <strong>Interface Intuitiva</strong>: Design limpo com navegação por abas</li>
<li>🌙 <strong>Suporte a Temas</strong>: Interface adaptável ao tema do sistema</li>
</ul>

</section>

<section id="tecnologias-utilizadas">

## 🛠️ Tecnologias Utilizadas

<details>
<summary><strong>Core</strong></summary>

- **React Native 0.81.5** - Framework principal
- **Expo ~54.0.22** - Plataforma de desenvolvimento
- **JavaScript** - Linguagem de programação

</details>

<details>
<summary><strong>Navegação</strong></summary>

- **@react-navigation/native** - Sistema de navegação
- **@react-navigation/bottom-tabs** - Navegação por abas

</details>

<details>
<summary><strong>Componentes e UI</strong></summary>

- **@react-native-community/slider** - Slider para ajuste de tamanho
- **@expo/vector-icons** - Ícones do aplicativo
- **react-native-safe-area-context** - Gerenciamento de área segura

</details>

<details>
<summary><strong>Armazenamento e Funcionalidades</strong></summary>

- **@react-native-async-storage/async-storage** - Armazenamento local
- **expo-clipboard** - Funcionalidade de área de transferência

</details>

</section>

<section id="estrutura-do-projeto">

## 📁 Estrutura do Projeto

```
gerador-senhas/
├── src/
│   ├── assets/
│   │   └── logo.png              # Logo do aplicativo
│   ├── components/
│   │   └── modal/
│   │       └── index.jsx         # Modal de senha gerada
│   ├── hooks/
│   │   └── useStorage.js         # Hook para gerenciamento de storage
│   ├── pages/
│   │   ├── Home/
│   │   │   └── index.jsx         # Tela de geração de senhas
│   │   └── Passwords/
│   │       ├── index.jsx         # Tela de senhas salvas
│   │       └── components/
│   └── routes.js                 # Configuração de rotas
├── assets/
│   └── images/                   # Ícones e imagens do app
├── app.json                      # Configuração do Expo
├── package.json                  # Dependências do projeto
└── jsconfig.json                 # Configuração JavaScript
```

</section>

<section id="como-executar-o-projeto">

## 🚀 Como Executar o Projeto

<article>

### Pré-requisitos

<ul>
<li><strong>Node.js</strong> (versão 16 ou superior)</li>
<li><strong>npm</strong> ou <strong>yarn</strong></li>
<li><strong>Expo CLI</strong> (instalado globalmente)</li>
<li><strong>Expo Go</strong> (app móvel) ou emulador Android/iOS</li>
</ul>

</article>

<article>

### Instalação

<ol>
<li>
<strong>Clone o repositório</strong>

```bash
git clone https://github.com/LuizZonetti1/gerador-senhas.git
cd gerador-senhas
```

</li>
<li>
<strong>Instale as dependências</strong>

```bash
npm install
```

</li>
<li>
<strong>Inicie o projeto</strong>

```bash
npm start
```

ou

```bash
npx expo start
```

</li>
<li>
<strong>Execute no dispositivo</strong>

- **Expo Go**: Escaneie o QR code com o app Expo Go
- **Android**: Pressione `a` no terminal ou use `npm run android`
- **iOS**: Pressione `i` no terminal ou use `npm run ios`
- **Web**: Pressione `w` no terminal ou use `npm run web`

</li>
</ol>

</article>

</section>

<section id="como-usar">

## 📱 Como Usar

<article>

### 🏠 Tela Principal (Home)

<ol>
<li><strong>Ajuste o tamanho</strong> da senha usando o slider (4-30 caracteres)</li>
<li><strong>Toque em "Gerar Senha"</strong> para criar uma nova senha</li>
<li><strong>No modal que aparecer</strong>:
<ul>
<li>Toque longo na senha para <strong>copiar e salvar</strong></li>
<li>Toque em <strong>"Salvar senha"</strong> para apenas salvar</li>
<li>Toque em <strong>"Voltar"</strong> para gerar outra senha</li>
</ul>
</li>
</ol>

</article>

<article>

### 🔐 Tela de Senhas

<ol>
<li><strong>Visualize todas</strong> as senhas salvas</li>
<li><strong>Toque longo</strong> em uma senha para copiá-la</li>
<li><strong>Toque no ícone de lixeira</strong> para remover uma senha</li>
</ol>

</article>

</section>

<section id="scripts-disponíveis">

## 🔧 Scripts Disponíveis

<table>
<thead>
<tr>
<th>Comando</th>
<th>Descrição</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>npm start</code></td>
<td>Iniciar o projeto em modo desenvolvimento</td>
</tr>
<tr>
<td><code>npm run android</code></td>
<td>Executar no Android</td>
</tr>
<tr>
<td><code>npm run ios</code></td>
<td>Executar no iOS</td>
</tr>
<tr>
<td><code>npm run web</code></td>
<td>Executar na web</td>
</tr>
<tr>
<td><code>npm run lint</code></td>
<td>Executar linter</td>
</tr>
<tr>
<td><code>npm run reset-project</code></td>
<td>Resetar projeto (limpar cache)</td>
</tr>
</tbody>
</table>

</section>

<section id="arquitetura-do-código">

## 🏗️ Arquitetura do Código

<article>

### Hook `useStorage`

Gerencia todas as operações de armazenamento local:

- `getItem(key)`: Recupera itens do storage
- `saveItem(key, value)`: Salva novos itens
- `removeItem(key, item)`: Remove itens específicos

</article>

<article>

### Componentes Principais

<dl>
<dt><strong>Home</strong></dt>
<dd>Tela de geração com slider e modal</dd>

<dt><strong>Passwords</strong></dt>
<dd>Lista de senhas salvas com funcionalidades de cópia e remoção</dd>

<dt><strong>ModalPassword</strong></dt>
<dd>Modal para exibir senha gerada com opções de ação</dd>

<dt><strong>Routes</strong></dt>
<dd>Configuração de navegação por abas</dd>
</dl>

</article>

</section>

<section id="segurança-e-privacidade">

## 🔒 Segurança e Privacidade

<ul>
<li>✅ <strong>Armazenamento Local</strong>: Todas as senhas ficam apenas no seu dispositivo</li>
<li>✅ <strong>Sem Conexão Externa</strong>: Não há envio de dados para servidores</li>
<li>✅ <strong>Algoritmo Seguro</strong>: Uso de <code>Math.random()</code> com charset robusto</li>
<li>✅ <strong>Charset Completo</strong>: Inclui maiúsculas, minúsculas, números e símbolos</li>
</ul>

</section>

<section id="contribuindo">

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

</section>

</main>

---

<footer>

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Contato

<address>
<strong>Luiz Zonetti</strong> - <a href="mailto:seu-email@email.com">seu-email@email.com</a><br>
Link do Projeto: <a href="https://github.com/LuizZonetti1/gerador-senhas">https://github.com/LuizZonetti1/gerador-senhas</a>
</address>

---

<div align="center">
<strong>⭐ Se este projeto te ajudou, deixe uma estrela no repositório!</strong>
</div>

</footer>
