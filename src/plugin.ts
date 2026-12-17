/**
 * @idaria/plugin-llm-minimax — entry point.
 *
 * MiniMax is an OpenAI-compatible provider, so it needs NO runtime provider
 * code: the kernel reads the `llm_provider` block from this plugin's
 * `manifest.yaml` at manifest-load time and registers MiniMax (id, baseURL,
 * models, quirks) into the kernel-owned `LlmProviderCatalog` BEFORE any plugin
 * activates. That ordering is what lets the agent runtime resolve a MiniMax
 * provider at its own activation regardless of plugin load order.
 *
 * `activate()` therefore only performs an optional sanity log — the provider is
 * already live by the time we get here. The administrator supplies the API key via
 * the Providers page of idaria Admin (vault key `provider:minimax/api_key`).
 */
import type { PluginContext } from '@idaria/plugin-api';

export interface MinimaxPluginHandle {
  close(): Promise<void>;
}

export async function activate(
  ctx: PluginContext,
): Promise<MinimaxPluginHandle> {
  ctx.log(
    '[plugin-llm-minimax] active — MiniMax provider declared in manifest; ' +
      'set the API key on the Providers page of idaria Admin (provider:minimax/api_key).',
  );
  return {
    async close(): Promise<void> {
      ctx.log('[plugin-llm-minimax] deactivating');
    },
  };
}
