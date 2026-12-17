// The single entry of a Svelte 5 app: `register()` for the `awebview` element and its JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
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

/** Register the `awebview` element. The plugin is only loaded when the tag is first used. */
export function register() {
    registerNativeViewElement('awebview', () => require('..').AWebView);
}

/** The attributes of the `awebview` element: use it to type the element when registered under another name. */
export type AWebViewAttributes = svelteNative.JSX.AWebViewAttributes;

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
