# AI Agent Platform

AI Agent Platform is a single-page application for working with an AI agent. It
has a streaming chat, where replies appear as they are generated, and a skills
page where users define instructions for the agent. Built with Angular 21 and
NgRx SignalStore as a technical assessment for Deloitte Greece.

Figma: [AI Agent Platform - Design System and Screens](https://www.figma.com/design/xBQj71WxlpVkf8mj6zOFyy/AI-Agent-Platform---Design-System-and-Screens)

## Getting started

You need Node.js 22 and npm. Chrome is needed for the e2e tests, and Docker is
optional.

```bash
git clone https://github.com/rzhuka/ai-agent-platform.git
cd ai-agent-platform
npm ci
npm start
```

The app runs at http://localhost:4200.

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit tests (Jest) |
| `npm run e2e` | Run end-to-end tests (Playwright) |

The e2e tests start the dev server themselves and use the Chrome that is
already installed, so no browser download is needed.

## Docker

```bash
docker build -t ai-agent-platform .
docker run -p 8080:80 ai-agent-platform
```

The app is built with Node and served by Nginx, with a fallback to `index.html`
so client-side routes work on refresh. CI runs lint, tests and a production
build on every push to `main`.

## Design

The Figma file has the design system (color variables, text styles and
components with their states) and the screens: chat (empty, typing and error),
skills, and unauthorized. The color variables use the same names as the CSS
variables in `styles.scss`.

## Architecture

The app is a single shell with lazy-loaded routes: `/chat`, `/skills` and
`/unauthorized`. Each feature folder holds its page and its store, and shared
code lives in `core` (types, auth, guards, services, validation) and
`shared/ui`.

State is managed with one NgRx SignalStore per feature (`ChatStore` and
`SkillsStore`). Components only read signals and call store methods, so every
state change goes through one place and is easy to test. Derived values such as
`pendingCount` and `isEmpty` are `computed`, so they always match the state.

Saving a skill is optimistic. The skill appears immediately as "Saving…", and
when the mock API answers, it is marked as saved. If the request fails, the
store rolls back to the last list confirmed by the server and shows a toast with
a "Try again" action.

For streaming, a mock RxJS service emits chunks and the store appends them to one
message. The list is tracked by message id and the components use `OnPush`, so
only the streaming message updates. Auto-scroll follows the text while the user
is at the bottom and stops when they scroll up.

The route guard is a client-side check. In a real application the server has to
enforce access too.

## Scaling vision

- **Images and audio:** messages would hold a list of typed parts (text, image,
  audio), and files would upload directly to storage.
- **Real streaming:** replace the mock service with Server-Sent Events or
  WebSockets. The stores stay the same.
- **Caching:** stale-while-revalidate for reads, and conversation history in
  IndexedDB.

## License

Copyright © 2026 Renalda Zhuka. All rights reserved.