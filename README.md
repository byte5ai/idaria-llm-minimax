<div align="center">

# @idaria/plugin-llm-minimax

### Run your idaria agents on MiniMax, including the 1M-context MiniMax-M3.

A signed idaria plugin that adds MiniMax as a provider you pick on the Providers page of idaria Admin. Declarative: no runtime code, the model list ships in the manifest.

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Built for idaria](https://img.shields.io/badge/built%20for-idaria-2496ED.svg)](https://github.com/byte5ai/idaria)
[![TypeScript](https://img.shields.io/badge/built%20with-TypeScript-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[**Main repo**](https://github.com/byte5ai/idaria) · [**Website**](https://idaria.ai) · [**idaria Hub**](https://hub.idaria.ai) · [**Models**](#models) · [**Install**](#install)

🇩🇪 Diese Anleitung gibt es auch [auf Deutsch](./README.de.md).

</div>

---

idaria is a self-hostable agentic OS: compose multi-agent teams from signed plugins, run them on your own machine, and get an auditable trail for every action. This plugin makes MiniMax one of the model providers those agents can run on. Main repo: [byte5ai/idaria](https://github.com/byte5ai/idaria).

## Models

| Model | Class | Context |
| --- | --- | --- |
| MiniMax M3 | frontier | 1,048,576 |
| MiniMax M2.7 | balanced | 204,800 |
| MiniMax M2.7 (high-speed) | fast | 204,800 |

Agents ask for a class (`fast`, `balanced`, `frontier`). idaria maps the class to the model, so an agent never hard-codes one.

## How it works in idaria

A model plugin (kind `model`); only the kernel's model gateway calls it. It is a declarative provider plugin, so it ships no runtime provider code. The idaria kernel reads the `llm_provider` block from `manifest.yaml` when the plugin loads, before any agent activates, and registers it in the provider catalog. MiniMax speaks an OpenAI-compatible wire format, so idaria drives it through its built-in OpenAI-compatible adapter. The manifest declares MiniMax's wire quirks (the modern `max_completion_tokens` field, the reasoning split) so requests stay valid.

## Install

1. Install from the [idaria Hub](https://hub.idaria.ai) in idaria Admin (Store, Upload), or drop the built ZIP in directly.
2. On the Providers page of idaria Admin, paste your MiniMax API key. idaria stores it encrypted in the vault under `provider:minimax/api_key`.
3. Assign MiniMax and a model to an agent, one of its helpers, or the fact check.

## Configuration

| Setup field | Required | Default | Notes |
| --- | :---: | --- | --- |
| `minimax_base_url` | no | `https://api.minimax.io/v1` | Administrators in China use `https://api.minimaxi.com/v1`. |

The key is set centrally on the Providers page, not per plugin, so the agent runtime reads it from the shared vault scope.

## Build from source

```bash
npm ci
npm run build   # tsc, emits dist/
npm test        # validates manifest.yaml against the kernel's invariants
```

`npm ci` is the whole setup: the types come from `@idaria/plugin-api` on npm, pinned exactly in `devDependencies`. That version is also the lower bound of `compat.core` in `manifest.yaml`; `npm run package` fails if they differ, so raise both together. `@idaria/plugin-api` and `@idaria/llm-provider` are provided by the idaria host at runtime (optional peer deps).

## License

[MIT](LICENSE), byte5 GmbH