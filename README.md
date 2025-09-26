# Remind

O projeto é um aplicativo de lembrete com lista de receitas para medicamentos.

Esse é um dos projetos da formação Swift, um dos conteúdos disponíveis para alunos da Rocketseat.

Esta versão recria a interface em React Native com Expo e TypeScript para Android e iOS. O [design original da Rocketseat](https://www.figma.com/design/8WMM9fNKfs9QYsaiGULmd3/Lembrete-de-Rem%C3%A9dio--Community-?node-id=3-377) serviu de referência para as telas e os vetores.

## Telas de referência do Figma

<p>
  <img src="./docs/screens/splash-screen.png" width="18%" alt="Abertura">
  <img src="./docs/screens/login-screen.png" width="18%" alt="Login">
  <img src="./docs/screens/home-screen.png" width="18%" alt="Início">
  <img src="./docs/screens/reminder-screen.png" width="18%" alt="Minhas receitas">
  <img src="./docs/screens/form-screen.png" width="18%" alt="Nova receita">
</p>

## Como experimentar

Com Node.js 22 LTS e npm, execute na raiz do projeto

```sh
npm ci
npm start
```

Abra o projeto em um cliente compatível com o Expo SDK 54. Com um emulador Android configurado, pressione **a**. Para o simulador iOS no macOS, pressione **i**.

1. Entre com um e-mail fictício válido e uma senha de pelo menos seis caracteres. O app valida os campos e descarta as credenciais.
2. Abra **Minhas receitas** para ver os três exemplos ou toque em **Nova receita**.
3. Escolha o horário e a recorrência. **Tomar agora** usa o horário local do cadastro.
4. Confirme a exclusão pelo ícone de lixeira. A lista fica salva no dispositivo, inclusive quando vazia.

Use apenas dados fictícios. Esta demonstração não envia notificações nem registra doses. Todos os logins compartilham a mesma lista local. A foto da página inicial vem do perfil [bw3sley](https://github.com/bw3sley), com uma cópia local para uso offline.

## Implementação

- Expo Router para navegação e Reanimated para transições.
- NativeWind, Tailwind Variants e Tailwind Merge para os componentes compostos.
- Nunito Sans e Lucide para tipografia e ícones.
- React Hook Form e Zod para validação.
- AsyncStorage para persistência local.

## Verificações

```sh
npm run typecheck
npm run lint
npx expo export --platform all
```
