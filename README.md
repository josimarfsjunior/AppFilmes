Este é um novo projeto [**React Native**](https://reactnative.dev), inicializado utilizando o [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Primeiros Passos

> **Nota**: Certifique-se de ter concluído o guia de [Configuração do Ambiente](https://reactnative.dev/docs/set-up-your-environment) antes de prosseguir.

## Passo 1: Iniciar o Metro

Primeiro, você precisará executar o **Metro**, a ferramenta de build JavaScript para React Native.

Para iniciar o servidor de desenvolvimento do Metro, execute o seguinte comando a partir da raiz do seu projeto React Native:

```sh
# Usando npm
npm start

# OU usando Yarn
yarn start
```

## Passo 2: Compilar e executar seu aplicativo

Com o Metro em execução, abra uma nova janela ou aba de terminal na raiz do seu projeto React Native e use um dos comandos a seguir para compilar e executar seu aplicativo Android ou iOS:

### Android

```sh
# Usando npm
npm run android

# OU usando Yarn
yarn android
```

### iOS

Para iOS, lembre-se de instalar as dependências do CocoaPods (isso só precisa ser feito no primeiro clone ou após atualizar dependências nativas).

Na primeira vez que criar um novo projeto, execute o bundler do Ruby para instalar o próprio CocoaPods:

```sh
bundle install
```

Em seguida, e sempre que atualizar suas dependências nativas, execute:

```sh
bundle exec pod install
```

Para mais informações, visite o [guia de primeiros passos do CocoaPods](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Usando npm
npm run ios

# OU usando Yarn
yarn ios
```

Se tudo estiver configurado corretamente, você deverá ver seu novo aplicativo em execução no Emulador Android, no Simulador iOS ou no seu dispositivo conectado.

Esta é uma maneira de executar seu aplicativo — você também pode compilá-lo diretamente pelo Android Studio ou Xcode.

## Passo 3: Modificar seu aplicativo

Agora que você executou o aplicativo com sucesso, vamos fazer algumas alterações!

Abra o arquivo `App.js` no editor de texto de sua preferência e faça algumas modificações. Ao salvar, seu aplicativo será atualizado automaticamente para refletir essas alterações — isso é possível graças ao [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

Quando quiser forçar uma recarga, por exemplo, para redefinir o estado do aplicativo, você pode realizar uma recarga completa:

- **Android**: Pressione a tecla <kbd>R</kbd> duas vezes ou selecione **"Reload"** no **Dev Menu** (Menu de Desenvolvimento), acessado via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) ou <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Pressione <kbd>R</kbd> no Simulador do iOS.

## # Experiência Desenvolvida – Aplicativo de Filmes

Desenvolvi um aplicativo mobile de filmes utilizando React Native, JavaScript e TypeScript, com o objetivo de aprimorar conhecimentos no desenvolvimento de aplicações multiplataforma e integração com serviços externos por meio de APIs REST.

Durante o desenvolvimento, implementei uma interface moderna e responsiva, utilizando componentes nativos do React Native e gerenciamento de estado com React Hooks, proporcionando uma experiência de navegação fluida e dinâmica para o usuário.

O aplicativo realiza o consumo de uma API REST para obtenção de informações sobre filmes, exibindo dados como títulos, sinopses, avaliações, imagens e demais informações relevantes. Também desenvolvi funcionalidades de navegação entre telas, carregamento assíncrono de dados, tratamento de erros nas requisições e renderização dinâmica das informações recebidas da API.

Além da lógica de negócio, organizei a estrutura do projeto seguindo boas práticas de desenvolvimento, com separação de responsabilidades, componentização da interface, reutilização de código e tipagem estática utilizando TypeScript, tornando a aplicação mais escalável, legível e de fácil manutenção.

## Tecnologias utilizadas

- React Native
- JavaScript (ES6+)
- TypeScript
- React Hooks (useState e useEffect)
- Consumo de API REST
- Componentes nativos (View, Text, Image, FlatList, ScrollView e TouchableOpacity)
- StyleSheet
- Navegação entre telas (React Navigation)
- Programação assíncrona com Fetch API ou Axios
- Manipulação de estados e renderização condicional
- Desenvolvimento de interfaces mobile responsivas
- Organização de componentes e boas práticas de arquitetura

Esse projeto proporcionou experiência prática no desenvolvimento de aplicações móveis integradas a APIs REST, fortalecendo conhecimentos em React Native, TypeScript, consumo de serviços web, gerenciamento de estado, navegação entre telas, tratamento de dados assíncronos e construção de interfaces responsivas voltadas para uma melhor experiência do usuário.
