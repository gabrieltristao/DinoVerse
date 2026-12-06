
# DinoVerse — Museu Virtual de Dinossauros

O DinoVerse é um museu virtual interativo desenvolvido como projeto acadêmico para a disciplina de Interação Humano-Computador (IHC).

A proposta é oferecer uma forma diferente de explorar a história dos dinossauros, reunindo informações sobre diferentes espécies, modelos tridimensionais e recursos de interação. O visitante pode navegar pelos períodos Triássico, Jurássico e Cretáceo e conhecer algumas das espécies que viveram em cada época.

## Funcionalidades

- **Exploração dos períodos:** navegação entre as eras Triássica, Jurássica e Cretácea.
- **Fichas de espécies:** informações sobre características e curiosidades de cada dinossauro.
- **Modelos 3D:** visualização de versões vivas e esqueletos de diferentes espécies.
- **Interação por gestos:** utilização da câmera para reconhecer movimentos das mãos e controlar elementos da interface.
- **Comandos de voz:** reconhecimento de fala para facilitar a interação.
- **Assistente virtual FOSSIL:** chat com inteligência artificial para responder a perguntas relacionadas ao conteúdo do museu.

## Tecnologias utilizadas

- HTML, CSS e JavaScript
- Vite
- Three.js
- MediaPipe
- Web Speech API
- Node.js e Express
- Groq API

## Como executar o projeto

### Requisitos

- Node.js instalado
- Navegador com suporte à câmera e à Web Speech API
- Chave de API da Groq para utilizar o assistente FOSSIL

### Instalação

Clone o repositório:

```bash
git clone https://github.com/gabrieltristao/DinoVerse.git
```

Entre na pasta do projeto:

```bash
cd DinoVerse
```

Instale as dependências:

```bash
npm install
```

### Configuração do assistente virtual

Na raiz do projeto, crie um arquivo `.env` e adicione sua chave da Groq:

```env
GROQ_API_KEY=sua_chave_aqui
```

A chave é utilizada pelo servidor e não deve ser compartilhada ou publicada no repositório.

### Inicialização

Abra dois terminais na pasta do projeto.

No primeiro, execute o servidor da API:

```bash
node server.js
```

No segundo, inicie a aplicação:

```bash
npm run dev
```

O Vite exibirá o endereço local para acessar o museu, geralmente:

```text
http://localhost:5173
```

## Sobre o projeto

O DinoVerse foi desenvolvido como atividade acadêmica, com foco na aplicação de conceitos de Interação Humano-Computador. O desenvolvimento buscou explorar diferentes formas de interação com uma mesma aplicação, combinando recursos tradicionais, gestuais e de voz.

Os dados apresentados são utilizados para fins demonstrativos, sem necessidade de cadastro ou armazenamento persistente.

## Repositório

[GitHub — DinoVerse](https://github.com/gabrieltristao/DinoVerse)
