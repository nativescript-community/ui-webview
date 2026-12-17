// Types of the `awebview` element for Svelte 5 (svelte-check), for @nativescript-community/svelte-native >= 5.
// No runtime: the app registers the element itself (`registerNativeViewElement('awebview', () => AWebView)`),
// and gets the typings with `import type {} from '@nativescript-community/ui-webview/svelte5';`.
import type {
    AWebView,
    EnterFullscreenEventData,
    ExitFullscreenEventData,
    LoadFinishedEventData,
    LoadProgressEventData,
    LoadStartedEventData,
    PopupNavigateEventData,
    RequestPermissionsEventData,
    ShouldOverrideUrlLoadEventData,
    TitleChangedEventData,
    WebAlertEventData,
    WebConfirmEventData,
    WebConsoleEventData,
    WebPromptEventData,
    WebViewExtProperties
} from '..';
// brings in the `svelteNative.JSX` types declared below
import type {} from '@nativescript-community/svelte-native';

// The attributes are the `WebViewExtProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface AWebViewAttributes extends ContainerViewAttributes, Partial<WebViewExtProperties> {
            /** @deprecated not read by the plugin anymore (the `normalizeUrl` method was removed) */
            normalizeUrls?: boolean;
            /** Android only. Create the native `WebViewClient`, `clientClass` is the one the plugin uses by default. */
            createWebViewClient?: (webview: AWebView, clientClass: new (owner: AWebView) => object) => object;
            /** Android only. Create the native `WebChromeClient`, `clientClass` is the one the plugin uses by default. */
            createWebChromeClient?: (webview: AWebView, clientClass: new (owner: AWebView) => object) => object;
            'on:loadStarted'?: (args: LoadStartedEventData) => void;
            'on:loadFinished'?: (args: LoadFinishedEventData) => void;
            'on:loadProgress'?: (args: LoadProgressEventData) => void;
            'on:shouldOverrideUrlLoading'?: (args: ShouldOverrideUrlLoadEventData) => void;
            'on:popupNavigate'?: (args: PopupNavigateEventData) => void;
            'on:titleChanged'?: (args: TitleChangedEventData) => void;
            'on:webAlert'?: (args: WebAlertEventData) => void;
            'on:webConfirm'?: (args: WebConfirmEventData) => void;
            'on:webPrompt'?: (args: WebPromptEventData) => void;
            'on:webConsole'?: (args: WebConsoleEventData) => void;
            'on:enterFullscreen'?: (args: EnterFullscreenEventData) => void;
            'on:exitFullscreen'?: (args: ExitFullscreenEventData) => void;
            'on:requestPermissions'?: (args: RequestPermissionsEventData) => void;
        }
        interface IntrinsicElements {
            awebview: AWebViewAttributes;
        }
    }
}
