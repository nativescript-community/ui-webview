// Types of the attribute this plugin adds to the `awebview` element, for Svelte 5 (svelte-check).
// No runtime: get them with `import type {} from '@nativescript-community/ui-webview-rtc/svelte5';`.
import type {} from '@nativescript-community/ui-webview/svelte5';

declare global {
    namespace svelteNative.JSX {
        interface AWebViewAttributes {
            /** Enable WebRTC in the page */
            webRTC?: boolean;
        }
    }
}
