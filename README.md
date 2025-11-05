<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerador de Senhas - React Native App</title>
</head>
<body>

<header>
    <h1>🔐 Gerador de Senhas</h1>
    
    <p>
        <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
        <img src="https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
        <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
    </p>
    
    <p><em>Um aplicativo mobile desenvolvido com <strong>React Native</strong> e <strong>Expo</strong> para gerar senhas seguras e gerenciar suas senhas salvas de forma prática e intuitiva.</em></p>
</header>

<nav>
    <h2>📑 Índice</h2>
    <ul>
        <li><a href="#sobre">Sobre o Projeto</a></li>
        <li><a href="#funcionalidades">Funcionalidades</a></li>
        <li><a href="#tecnologias">Tecnologias</a></li>
        <li><a href="#estrutura">Estrutura do Projeto</a></li>
        <li><a href="#instalacao">Como Executar</a></li>
        <li><a href="#uso">Como Usar</a></li>
        <li><a href="#scripts">Scripts Disponíveis</a></li>
        <li><a href="#arquitetura">Arquitetura</a></li>
        <li><a href="#seguranca">Segurança</a></li>
        <li><a href="#contribuindo">Contribuindo</a></li>
    </ul>
</nav>

<main>
    <section id="sobre">
        <h2>📱 Sobre o Projeto</h2>
        <p>O <strong>Gerador de Senhas</strong> é um aplicativo que permite aos usuários criar senhas seguras e personalizáveis, com a possibilidade de salvar e gerenciar suas senhas localmente no dispositivo. O app oferece uma interface limpa e intuitiva para uma experiência de usuário otimizada.</p>
    </section>

    <section id="funcionalidades">
        <h2>✨ Funcionalidades</h2>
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

    <section id="tecnologias">
        <h2>🛠️ Tecnologias Utilizadas</h2>
        
        <article>
            <h3>Core</h3>
            <ul>
                <li><strong>React Native 0.81.5</strong> - Framework principal</li>
                <li><strong>Expo ~54.0.22</strong> - Plataforma de desenvolvimento</li>
                <li><strong>JavaScript</strong> - Linguagem de programação</li>
            </ul>
        </article>

        <article>
            <h3>Navegação</h3>
            <ul>
                <li><strong>@react-navigation/native</strong> - Sistema de navegação</li>
                <li><strong>@react-navigation/bottom-tabs</strong> - Navegação por abas</li>
            </ul>
        </article>

        <article>
            <h3>Componentes e UI</h3>
            <ul>
                <li><strong>@react-native-community/slider</strong> - Slider para ajuste de tamanho</li>
                <li><strong>@expo/vector-icons</strong> - Ícones do aplicativo</li>
                <li><strong>react-native-safe-area-context</strong> - Gerenciamento de área segura</li>
            </ul>
        </article>

        <article>
            <h3>Armazenamento e Funcionalidades</h3>
            <ul>
                <li><strong>@react-native-async-storage/async-storage</strong> - Armazenamento local</li>
                <li><strong>expo-clipboard</strong> - Funcionalidade de área de transferência</li>
            </ul>
        </article>
    </section>

    <section id="estrutura">
        <h2>📁 Estrutura do Projeto</h2>
        <pre><code>gerador-senhas/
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
└── jsconfig.json                 # Configuração JavaScript</code></pre>
    </section>

    <section id="instalacao">
        <h2>🚀 Como Executar o Projeto</h2>
        
        <article>
            <h3>Pré-requisitos</h3>
            <ul>
                <li><strong>Node.js</strong> (versão 16 ou superior)</li>
                <li><strong>npm</strong> ou <strong>yarn</strong></li>
                <li><strong>Expo CLI</strong> (instalado globalmente)</li>
                <li><strong>Expo Go</strong> (app móvel) ou emulador Android/iOS</li>
            </ul>
        </article>

        <article>
            <h3>Instalação</h3>
            <ol>
                <li>
                    <strong>Clone o repositório</strong>
                    <pre><code>git clone https://github.com/seu-usuario/gerador-senhas.git
cd gerador-senhas</code></pre>
                </li>
                <li>
                    <strong>Instale as dependências</strong>
                    <pre><code>npm install</code></pre>
                </li>
                <li>
                    <strong>Inicie o projeto</strong>
                    <pre><code>npm start</code></pre>
                    <p>ou</p>
                    <pre><code>npx expo start</code></pre>
                </li>
                <li>
                    <strong>Execute no dispositivo</strong>
                    <ul>
                        <li><strong>Expo Go</strong>: Escaneie o QR code com o app Expo Go</li>
                        <li><strong>Android</strong>: Pressione <code>a</code> no terminal ou use <code>npm run android</code></li>
                        <li><strong>iOS</strong>: Pressione <code>i</code> no terminal ou use <code>npm run ios</code></li>
                        <li><strong>Web</strong>: Pressione <code>w</code> no terminal ou use <code>npm run web</code></li>
                    </ul>
                </li>
            </ol>
        </article>
    </section>

    <section id="uso">
        <h2>📱 Como Usar</h2>
        
        <article>
            <h3>🏠 Tela Principal (Home)</h3>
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
            <h3>🔐 Tela de Senhas</h3>
            <ol>
                <li><strong>Visualize todas</strong> as senhas salvas</li>
                <li><strong>Toque longo</strong> em uma senha para copiá-la</li>
                <li><strong>Toque no ícone de lixeira</strong> para remover uma senha</li>
            </ol>
        </article>
    </section>

    <section id="scripts">
        <h2>🔧 Scripts Disponíveis</h2>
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

    <section id="arquitetura">
        <h2>🏗️ Arquitetura do Código</h2>
        
        <article>
            <h3>Hook <code>useStorage</code></h3>
            <p>Gerencia todas as operações de armazenamento local:</p>
            <ul>
                <li><code>getItem(key)</code>: Recupera itens do storage</li>
                <li><code>saveItem(key, value)</code>: Salva novos itens</li>
                <li><code>removeItem(key, item)</code>: Remove itens específicos</li>
            </ul>
        </article>

        <article>
            <h3>Componentes Principais</h3>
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

    <section id="seguranca">
        <h2>🔒 Segurança e Privacidade</h2>
        <ul>
            <li>✅ <strong>Armazenamento Local</strong>: Todas as senhas ficam apenas no seu dispositivo</li>
            <li>✅ <strong>Sem Conexão Externa</strong>: Não há envio de dados para servidores</li>
            <li>✅ <strong>Algoritmo Seguro</strong>: Uso de <code>Math.random()</code> com charset robusto</li>
            <li>✅ <strong>Charset Completo</strong>: Inclui maiúsculas, minúsculas, números e símbolos</li>
        </ul>
    </section>

    <section id="contribuindo">
        <h2>🤝 Contribuindo</h2>
        <ol>
            <li>Faça um fork do projeto</li>
            <li>Crie uma branch para sua feature (<code>git checkout -b feature/AmazingFeature</code>)</li>
            <li>Commit suas mudanças (<code>git commit -m 'Add some AmazingFeature'</code>)</li>
            <li>Push para a branch (<code>git push origin feature/AmazingFeature</code>)</li>
            <li>Abra um Pull Request</li>
        </ol>
    </section>
</main>

<footer>
    <h2>📝 Licença</h2>
    <p>Este projeto está sob a licença MIT. Veja o arquivo <code>LICENSE</code> para mais detalhes.</p>

    <h2>📞 Contato</h2>
    <address>
        <strong>Seu Nome</strong> - <a href="mailto:seu-email@email.com">seu-email@email.com</a><br>
        Link do Projeto: <a href="https://github.com/seu-usuario/gerador-senhas">https://github.com/seu-usuario/gerador-senhas</a>
    </address>

    <hr>
    <p><strong>⭐ Se este projeto te ajudou, deixe uma estrela no repositório!</strong></p>
</footer>

</body>
</html>
