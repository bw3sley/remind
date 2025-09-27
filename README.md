# Remind

<p align="center">
  <img src="./src/assets/screens/splash-screen.png" width="19%" alt="Abertura do Remind" />
  <img src="./src/assets/screens/login-screen.png" width="19%" alt="Login com e-mail e senha" />
  <img src="./src/assets/screens/home-screen.png" width="19%" alt="Início com atalhos para consultar e cadastrar receitas" />
  <img src="./src/assets/screens/reminder-screen.png" width="19%" alt="Minhas receitas com horários e intervalos" />
  <img src="./src/assets/screens/form-screen.png" width="19%" alt="Cadastro de uma nova receita" />
</p>

<p align="center"><em>Telas do layout original da Rocketseat</em></p>

Você pode visualizar o layout do projeto [clicando aqui](https://www.figma.com/design/8WMM9fNKfs9QYsaiGULmd3/Lembrete-de-Rem%C3%A9dio--Community-?node-id=3-377). Note que uma conta no [Figma](https://figma.com) é necessária para acessá-lo.

## 💻 Sobre o projeto

O Remind é um aplicativo para organizar os horários dos medicamentos. Você cadastra o nome do remédio, escolhe o horário e define de quanto em quanto tempo ele se repete. Em **Minhas receitas**, dá para consultar essas informações sem precisar abrir cada cadastro.

O projeto original faz parte da formação Swift da Rocketseat. Resolvi recriar as cinco telas em React Native com Expo para praticar a construção de interfaces para Android e iOS a partir de um mesmo layout.

Usei o design do Figma para decidir quais componentes poderiam ser reaproveitados. O botão **Adicionar** do formulário e o botão circular **+** da lista, por exemplo, são duas variações do mesmo componente. Na lista, ele exibe só o ícone. No formulário, combina o ícone com o texto.

Esta versão é uma demonstração da interface. O login é simulado, as receitas ficam salvas no dispositivo e o app não envia notificações.

## :octocat: Como rodar o projeto

Com o Node.js 22 e o npm instalados, clone o repositório e inicie o Expo.

```bash
git clone https://github.com/bw3sley/remind.git
cd remind
npm ci
npm start
```

Abra o projeto em um dispositivo com um cliente compatível com o Expo SDK 54. Se já tiver um emulador Android configurado, pressione **a** no terminal. No macOS, pressione **i** para abrir o simulador do iOS.

Para explorar as telas, use um e-mail fictício válido e uma senha de pelo menos seis caracteres. A lista começa com três receitas de exemplo. Experimente adicionar uma quarta e reabrir o app para ver como ela fica salva.

## 🚀 Feito com

- React Native, Expo e TypeScript
- Expo Router
- NativeWind, Tailwind Variants e Tailwind Merge
- React Hook Form e Zod
- AsyncStorage
- React Native Reanimated
- Lucide e Nunito Sans

## 📩 Contato

Se você testou o Remind, vou gostar de saber o que achou da navegação e da organização dos componentes. Sugestões de melhoria são bem-vindas!

Você pode me escrever em [bw3sley@gmail.com](mailto:bw3sley@gmail.com) ou se conectar comigo no [LinkedIn](https://www.linkedin.com/in/bw3sley).
