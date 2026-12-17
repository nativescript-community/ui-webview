/* eslint-disable @typescript-eslint/unified-signatures */
/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { CSSType, ContainerView, EventData, File, Property, Trace, booleanConverter, knownFolders, path } from '@nativescript/core';
import { isEnabledProperty } from '@nativescript/core/ui/core/view';
import { metadataViewPort, webViewBridge } from './nativescript-webview-bridge-loader';

export interface ViewPortProperties {
    width?: number | 'device-width';
    height?: number | 'device-height';
    initialScale?: number;
    maximumScale?: number;
    minimumScale?: number;
    userScalable?: boolean;
}

export const WebViewTraceCategory = 'AWebView';

export type CacheMode = 'default' | 'cache_first' | 'no_cache' | 'cache_only' | 'normal';

export const autoInjectJSBridgeProperty = new Property<WebViewExtBase, boolean>({
    name: 'autoInjectJSBridge',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const builtInZoomControlsProperty = new Property<WebViewExtBase, boolean>({
    name: 'builtInZoomControls',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const cacheModeProperty = new Property<WebViewExtBase, CacheMode>({
    name: 'cacheMode',
    defaultValue: 'default'
});

export const databaseStorageProperty = new Property<WebViewExtBase, boolean>({
    name: 'databaseStorage',
    defaultValue: false,
    valueConverter: booleanConverter
});

export const domStorageProperty = new Property<WebViewExtBase, boolean>({
    name: 'domStorage',
    defaultValue: false,
    valueConverter: booleanConverter
});

export const debugModeProperty = new Property<WebViewExtBase, boolean>({
    name: 'debugMode',
    defaultValue: false,
    valueConverter: booleanConverter
});
export const webConsoleProperty = new Property<WebViewExtBase, boolean>({
    name: 'webConsoleEnabled',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const displayZoomControlsProperty = new Property<WebViewExtBase, boolean>({
    name: 'displayZoomControls',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const supportZoomProperty = new Property<WebViewExtBase, boolean>({
    name: 'supportZoom',
    defaultValue: false,
    valueConverter: booleanConverter
});
export const mediaPlaybackRequiresUserActionProperty = new Property<WebViewExtBase, boolean>({
    name: 'mediaPlaybackRequiresUserAction',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const allowsInlineMediaPlaybackProperty = new Property<WebViewExtBase, boolean>({
    name: 'allowsInlineMediaPlayback',
    valueConverter: booleanConverter
});

export const supportPopupsProperty = new Property<WebViewExtBase, boolean>({
    name: 'supportPopups',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const keepNightModeProperty = new Property<WebViewExtBase, boolean>({
    name: 'keepNightMode',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const srcProperty = new Property<WebViewExtBase, string>({
    name: 'src'
});

export const scrollBounceProperty = new Property<WebViewExtBase, boolean>({
    name: 'scrollBounce',
    valueConverter: booleanConverter
});

export const scalesPageToFitProperty = new Property<WebViewExtBase, boolean>({
    name: 'scalesPageToFit',
    defaultValue: false,
    valueConverter: booleanConverter
});

export const isScrollEnabledProperty = new Property<WebViewExtBase, boolean>({
    name: 'isScrollEnabled',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const limitsNavigationsToAppBoundDomainsProperty = new Property<WebViewExtBase, boolean>({
    name: 'limitsNavigationsToAppBoundDomains',
    valueConverter: booleanConverter
});

export const scrollBarIndicatorVisibleProperty = new Property<WebViewExtBase, boolean>({
    name: 'scrollBarIndicatorVisible',
    defaultValue: true,
    valueConverter: booleanConverter
});

export const useWideViewPortProperty = new Property<WebViewExtBase, boolean>({
    name: 'useWideViewPort',
    defaultValue: true,
    valueConverter: booleanConverter
});
export const customUserAgentProperty = new Property<WebViewExtBase, string>({
    name: 'userAgent'
});

export type ViewPortValue = boolean | ViewPortProperties;
export const viewPortProperty = new Property<WebViewExtBase, ViewPortValue>({
    name: 'viewPortSize',
    defaultValue: false,
    valueConverter(value: string | ViewPortProperties): ViewPortValue {
        const defaultViewPort: ViewPortProperties = {
            initialScale: 1.0
        };

        const valueLowerCaseStr = `${value || ''}`.toLowerCase();
        if (valueLowerCaseStr === 'false') {
            return false;
        } else if (valueLowerCaseStr === 'true' || valueLowerCaseStr === '') {
            return defaultViewPort;
        }

        let viewPortInputValues = { ...defaultViewPort };

        if (typeof value === 'object') {
            viewPortInputValues = { ...value };
        } else if (typeof value === 'string') {
            try {
                viewPortInputValues = JSON.parse(value) as ViewPortProperties;
            } catch (err) {
                for (const part of value.split(',').map((v) => v.trim())) {
                    if (!part) {
                        continue;
                    }

                    const [key, v] = part.split('=').map((v) => v.trim());
                    if (!key || !v) {
                        continue;
                    }

                    const lcValue = `${v}`.toLowerCase();
                    switch (key) {
                        case 'user-scalable':
                        case 'userScalable': {
                            switch (lcValue) {
                                case 'yes':
                                case 'true': {
                                    viewPortInputValues.userScalable = true;
                                    break;
                                }
                                case 'no':
                                case 'false': {
                                    viewPortInputValues.userScalable = false;
                                    break;
                                }
                            }
                            break;
                        }

                        case 'width': {
                            if (lcValue === 'device-width') {
                                viewPortInputValues.width = 'device-width';
                            } else {
                                viewPortInputValues.width = Number(v);
                            }
                            break;
                        }

                        case 'height': {
                            if (lcValue === 'device-height') {
                                viewPortInputValues.height = 'device-height';
                            } else {
                                viewPortInputValues.height = Number(v);
                            }
                            break;
                        }

                        case 'minimumScale':
                        case 'minimum-scale': {
                            viewPortInputValues.minimumScale = Number(v);
                            break;
                        }
                        case 'maximumScale':
                        case 'maximum-scale': {
                            viewPortInputValues.maximumScale = Number(v);
                            break;
                        }
                        case 'initialScale':
                        case 'initial-scale': {
                            viewPortInputValues.initialScale = Number(v);
                            break;
                        }
                    }
                }
            }
        }

        const { initialScale = defaultViewPort.initialScale, width, height, userScalable, minimumScale, maximumScale } = viewPortInputValues;

        return {
            initialScale,
            width,
            height,
            userScalable,
            minimumScale,
            maximumScale
        };
    }
});

export enum EventNames {
    LoadFinished = 'loadFinished',
    LoadProgress = 'loadProgress',
    LoadStarted = 'loadStarted',
    ShouldOverrideUrlLoading = 'shouldOverrideUrlLoading',
    PopupNavigate = 'popupNavigate',
    TitleChanged = 'titleChanged',
    WebAlert = 'webAlert',
    WebConfirm = 'webConfirm',
    WebConsole = 'webConsole',
    EnterFullscreen = 'enterFullscreen',
    ExitFullscreen = 'exitFullscreen',
    WebPrompt = 'webPrompt',
    RequestPermissions = 'requestPermissions'
}

export interface LoadJavaScriptResource {
    resourceName: string;
    filepath: string;
}

export interface LoadStyleSheetResource {
    resourceName: string;
    filepath: string;
    insertBefore?: boolean;
}

export interface InjectExecuteJavaScript {
    scriptCode: string;
    name: string;
}

export interface WebViewExtEventData extends EventData {
    object: WebViewExtBase;
}

/**
 * Event data containing information for the loading events of a WebView.
 */
export interface LoadEventData extends WebViewExtEventData {
    /**
     * Gets the url of the web-view.
     */
    url: string;

    /**
     * Gets the navigation type of the web-view.
     */
    navigationType?: NavigationType;

    /**
     * Gets the error (if any).
     */
    error?: string;
}

export interface LoadStartedEventData extends LoadEventData {
    eventName: EventNames.LoadStarted;
}

export interface LoadFinishedEventData extends LoadEventData {
    eventName: EventNames.LoadFinished;
}

export interface ShouldOverrideUrlLoadEventData extends LoadEventData {
    eventName: EventNames.ShouldOverrideUrlLoading;

    httpMethod: string;

    /** Flip this to true in your callback, if you want to cancel the url-loading */
    cancel?: boolean;
}

/** BackForward compat for spelling error... */
export interface ShouldOverideUrlLoadEventData extends ShouldOverrideUrlLoadEventData {}

export interface LoadProgressEventData extends WebViewExtEventData {
    eventName: EventNames.LoadProgress;
    url: string;
    progress: number;
}

export interface TitleChangedEventData extends WebViewExtEventData {
    eventName: EventNames.TitleChanged;
    url: string;
    title: string;
}

export interface WebAlertEventData extends WebViewExtEventData {
    eventName: EventNames.WebAlert;
    url: string;
    message: string;
    callback: () => void;
}

export interface WebPromptEventData extends WebViewExtEventData {
    eventName: EventNames.WebPrompt;
    url: string;
    message: string;
    defaultText?: string;
    callback: (response?: string) => void;
}

export interface WebConfirmEventData extends WebViewExtEventData {
    eventName: EventNames.WebConfirm;
    url: string;
    message: string;
    callback: (response: boolean) => void;
}

export interface WebConsoleEventData extends WebViewExtEventData {
    eventName: EventNames.WebConsole;
    url: string;
    data: {
        lineNo: number;
        message: string;
        level: string;
    };
}

export interface RequestPermissionsEventData extends WebViewExtEventData {
    eventName: EventNames.RequestPermissions;
    url: string;
    permissions: string[];
}

/**
 * Event data containing information for the loading events of a WebView.
 */
export interface WebViewEventData extends WebViewExtEventData {
    data?: any;
}

export interface PopupNavigateEventData extends WebViewExtEventData {
    eventName: EventNames.PopupNavigate;
    url: string;
    /** Set to true to prevent the popup navigation */
    cancel: boolean;
}

export interface EnterFullscreenEventData extends WebViewExtEventData {
    eventName: EventNames.EnterFullscreen;
    url: string;
    exitFullscreen(): void;
}

export interface ExitFullscreenEventData extends WebViewExtEventData {
    eventName: EventNames.ExitFullscreen;
    url: string;
}

/**
 * Represents navigation type
 */
export type NavigationType = 'linkClicked' | 'formSubmitted' | 'backForward' | 'reload' | 'formResubmitted' | 'other' | void;

export class UnsupportedSDKError extends Error {
    constructor(minSdk: number) {
        super(`Android API < ${minSdk} not supported`);

        Object.setPrototypeOf(this, UnsupportedSDKError.prototype);
    }
}

/**
 * The attributes of an `<awebview>`: the JSX typings of the svelte 5 binding are built from this interface, so a
 * property is an element attribute when it is declared here. Merged into `WebViewExtBase` below.
 */
export interface WebViewExtProperties {
    /**
     * ANDROID: should the webview support nested scroll. Default to true
     *
     * Note: This can break some web views like maps pinch to zoom.
     */
    nestedScrollView: boolean;

    /**
     * Enable/disable the `webConsole` event
     */
    webConsoleEnabled: boolean;

    /** Show the scroll bar indicators */
    scrollBarIndicatorVisible: boolean;

    /** Allow the page to open popups (`window.open`) */
    supportPopups: boolean;

    /**
     * ANDROID: keep the activity night mode when the native WebView is created. Default to true
     *
     * Note: best effort, native defaults (e.g. text colors) can still be light. Set colors explicitly.
     */
    keepNightMode: boolean;

    /**
     * Gets or sets the url, local file path or HTML string.
     */
    src: string;

    /**
     * Auto Inject WebView JavaScript Bridge on load finished? Defaults to true.
     */
    autoInjectJSBridge: boolean;

    /**
     * Android: Enable/disable debug-mode
     */
    debugMode: boolean;

    /**
     * Android: Is the built-in zoom mechanisms being used
     */
    builtInZoomControls: boolean;

    /**
     * Android: displays on-screen zoom controls when using the built-in zoom mechanisms
     */
    displayZoomControls: boolean;

    /**
     * Android: Enable/Disabled database storage API.
     * Note: It affects all webviews in the process.
     */
    databaseStorage: boolean;

    /**
     * Android: Enable/Disabled DOM Storage API. E.g localStorage
     */
    domStorage: boolean;

    /**
     * Android: should the webview support zoom
     */
    supportZoom: boolean;

    /**
     * iOS: Should the scrollView bounce? Defaults to true.
     */
    scrollBounce: boolean;

    /**
     * Set viewport metadata for the webview.
     * Set to false to disable.
     *
     * **Note**: WkWebView defaults initial-scale=1.0.
     */
    viewPortSize: ViewPortValue;

    cacheMode: CacheMode;

    /** Custom user agent string */
    userAgent: string;

    /** Android: should the webview use the wide viewport */
    useWideViewPort: boolean;

    /** Should the page be scaled to fit the webview */
    scalesPageToFit: boolean;

    /** Can the user scroll the page */
    isScrollEnabled: boolean;

    /** Should media playback need a user gesture. Defaults to true */
    mediaPlaybackRequiresUserAction: boolean;

    /** Should media play inline instead of fullscreen */
    allowsInlineMediaPlayback: boolean;

    /** iOS: limit the navigations to the app bound domains */
    limitsNavigationsToAppBoundDomains: boolean;
}
export interface WebViewExtBase extends WebViewExtProperties {}

@CSSType('WebView')
export abstract class WebViewExtBase extends ContainerView {
    //TODO: remove as it needs to be added after TS 5.7 change https://github.com/microsoft/TypeScript/pull/59860
    [key: symbol]: (...args: any[]) => any | void;
    public static readonly supportXLocalScheme: boolean;

    /**
     * Is Fetch API supported?
     *
     * Note: Android's Native Fetch API needs to be replaced with the polyfill.
     */
    public static isFetchSupported: boolean;

    /**
     * Does this platform's WebView support promises?
     */
    public static isPromiseSupported: boolean;

    public get interceptScheme() {
        return 'x-local';
    }

    /**
     * String value used when hooking to loadStarted event.
     */
    public static get loadStartedEvent() {
        return EventNames.LoadStarted;
    }

    /**
     * String value used when hooking to loadFinished event.
     */
    public static get loadFinishedEvent() {
        return EventNames.LoadFinished;
    }

    /** String value used when hooking to shouldOverrideUrlLoading event */
    public static get shouldOverrideUrlLoadingEvent() {
        return EventNames.ShouldOverrideUrlLoading;
    }

    public static get popupNavigateEvent() {
        return EventNames.PopupNavigate;
    }

    public static get loadProgressEvent() {
        return EventNames.LoadProgress;
    }

    public static get titleChangedEvent() {
        return EventNames.TitleChanged;
    }
    public static get webAlertEvent() {
        return EventNames.WebAlert;
    }
    public static get webConfirmEvent() {
        return EventNames.WebConfirm;
    }
    public static get webPromptEvent() {
        return EventNames.WebPrompt;
    }
    public static get webConsoleEvent() {
        return EventNames.WebConsole;
    }
    public static get enterFullscreenEvent() {
        return EventNames.EnterFullscreen;
    }
    public static get exitFullscreenEvent() {
        return EventNames.ExitFullscreen;
    }
    public static get requestPermissionsEvent() {
        return EventNames.RequestPermissions;
    }

    public readonly supportXLocalScheme: boolean;

    public autoInjectJSBridge = true;

    /**
     * List of js-files to be auto injected on load finished
     */
    protected autoInjectScriptFiles = [] as LoadJavaScriptResource[];

    /**
     * List of css-files to be auto injected on load finished
     */
    protected autoInjectStyleSheetFiles = [] as LoadStyleSheetResource[];

    /**
     * List of code blocks to be executed after JS-files and CSS-files have been loaded.
     */
    protected autoInjectJavaScriptBlocks = [] as InjectExecuteJavaScript[];

    /**
     * Prevent this.src loading changes from the webview's onLoadFinished-event
     */
    protected tempSuspendSrcLoading = false;

    /**
     * Whether to install promise polyfill
     */
    injectPolyfills = true;

    /**
     * Whether to install event bridge
     */
    injectBridge = true;

    /**
     * Callback for the loadFinished-event. Called from the native-webview
     */
    public async _onLoadFinished(url: string, error?: string): Promise<LoadFinishedEventData> {
        if (!error) {
            // When this is called without an error, update with this.src value without loading the url.
            // This is needed to keep src up-to-date when linked are clicked inside the webview.
            try {
                this.tempSuspendSrcLoading = true;
                this.src = url;
                this.tempSuspendSrcLoading = false;
            } finally {
                this.tempSuspendSrcLoading = false;
            }
        }

        const args = {
            error,
            eventName: WebViewExtBase.loadFinishedEvent,
            url
        } as LoadFinishedEventData;

        if (error) {
            this.notify(args);
            throw args;
        }

        if (Trace.isEnabled()) {
            Trace.write(`WebViewExt._onLoadFinished("${url}", ${error || void 0}) - > Injecting webview-bridge JS code`, WebViewTraceCategory, Trace.messageType.info);
        }

        if (!this.autoInjectJSBridge) {
            return args;
        }

        try {
            await this.injectWebViewBridge();

            await this.loadJavaScriptFiles(this.autoInjectScriptFiles);
            await this.loadStyleSheetFiles(this.autoInjectStyleSheetFiles);
            await this.executePromises(
                this.autoInjectJavaScriptBlocks.map((data) => data.scriptCode),
                -1
            );
        } catch (error) {
            console.error(error);
            args.error = error;
        }

        this.notify(args);

        if (this.hasListeners(WebViewExtBase.titleChangedEvent)) {
            this.getTitle().then((title) => title && this._titleChanged(title));
        }

        return args;
    }

    /**
     * Callback for onLoadStarted-event from the native webview
     *
     * @param url URL being loaded
     * @param navigationType Type of navigation (iOS-only)
     */
    public _onLoadStarted(url: string, navigationType?: NavigationType) {
        const args = {
            eventName: WebViewExtBase.loadStartedEvent,
            navigationType,
            url
        } as LoadStartedEventData;

        this.notify(args);
    }

    /**
     * Callback for navigations inside a popup window.
     * Called from the native-webview
     *
     * @param url
     * @returns true if the app cancelled the navigation and the popup should be closed
     */
    public _onPopupNavigate(url: string): boolean {
        const args = {
            eventName: WebViewExtBase.popupNavigateEvent,
            url,
            cancel: false
        };
        this.notify(args);
        return args.cancel === true;
    }

    /**
     * Callback for should override url loading.
     * Called from the native-webview
     *
     * @param url
     * @param httpMethod GET, POST etc
     * @param navigationType Type of navigation (iOS-only)
     */
    public _onShouldOverrideUrlLoading(url: string, httpMethod: string, navigationType?: NavigationType) {
        const args = {
            eventName: WebViewExtBase.shouldOverrideUrlLoadingEvent,
            httpMethod,
            navigationType,
            url
        } as ShouldOverrideUrlLoadEventData;
        this.notify(args);
        return args.cancel;
    }

    public _loadProgress(progress: number) {
        const args = {
            eventName: WebViewExtBase.loadProgressEvent,
            progress,
            url: this.src
        } as LoadProgressEventData;

        this.notify(args);
    }

    public _titleChanged(title: string) {
        this.notify({
            eventName: WebViewExtBase.titleChangedEvent,
            title,
            url: this.src
        } as TitleChangedEventData);
    }

    public _webAlert(message: string, callback: () => void) {
        if (!this.hasListeners(WebViewExtBase.webAlertEvent)) {
            return false;
        }

        const args = {
            eventName: WebViewExtBase.webAlertEvent,
            message,
            url: this.src,
            callback
        } as WebAlertEventData;

        this.notify(args);

        return true;
    }

    public _webConfirm(message: string, callback: (response: boolean | null) => void) {
        if (!this.hasListeners(WebViewExtBase.webConfirmEvent)) {
            return false;
        }

        const args = {
            eventName: WebViewExtBase.webConfirmEvent,
            message,
            url: this.src,
            callback
        } as WebConfirmEventData;

        this.notify(args);

        return true;
    }

    public _webPrompt(message: string, defaultText: string, callback: (response: string | null) => void) {
        if (!this.hasListeners(WebViewExtBase.webPromptEvent)) {
            return false;
        }

        const args = {
            eventName: WebViewExtBase.webPromptEvent,
            message,
            defaultText,
            url: this.src,
            callback
        } as WebPromptEventData;

        this.notify(args);

        return true;
    }

    public _webConsole(message: string, lineNo: number, level: string) {
        if (!this.hasListeners(WebViewExtBase.webConsoleEvent)) {
            return false;
        }

        const args = {
            eventName: WebViewExtBase.webConsoleEvent,
            data: {
                message,
                lineNo,
                level
            },
            url: this.src
        } as WebConsoleEventData;

        this.notify(args);

        return true;
    }

    public _onEnterFullscreen(exitFullscreen: () => void) {
        if (!this.hasListeners(WebViewExtBase.enterFullscreenEvent)) {
            return false;
        }

        const args = {
            eventName: WebViewExtBase.enterFullscreenEvent,
            exitFullscreen,
            url: this.src
        } as EnterFullscreenEventData;

        this.notify(args);

        return true;
    }

    public _onExitFullscreen() {
        const args = {
            eventName: WebViewExtBase.exitFullscreenEvent,
            url: this.src
        } as ExitFullscreenEventData;

        this.notify(args);

        return true;
    }

    /**
     * Platform specific loadURL-implementation.
     */
    abstract _loadUrl(src: string): void;

    /**
     * Platform specific loadData-implementation.
     */
    abstract _loadData(src: string): void;

    /**
     * Stops loading the current content (if any).
     */
    abstract stopLoading();

    /**
     * Gets a value indicating whether the WebView can navigate back.
     */
    abstract get canGoBack(): boolean;

    /**
     * Gets a value indicating whether the WebView can navigate forward.
     */
    abstract get canGoForward(): boolean;

    /**
     * Navigates back.
     */
    abstract goBack();

    /**
     * Navigates forward.
     */
    abstract goForward();

    /**
     * Reloads the current url.
     */
    abstract reload();

    [srcProperty.getDefault](): string {
        return '';
    }

    [srcProperty.setNative](src: string) {
        if (!src || this.tempSuspendSrcLoading) {
            return;
        }
        const originSrc = src;

        this.stopLoading();

        // Add file:/// prefix for local files.
        // They should be loaded with _loadUrl() method as it handles query params.
        if (src.startsWith('~/')) {
            src = `file://${knownFolders.currentApp().path}/${src.substring(2)}`;
            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.src = "${originSrc}" startsWith ~/ resolved to "${src}"`, WebViewTraceCategory, Trace.messageType.info);
            }
        } else if (src.startsWith('/')) {
            src = `file://${src}`;
            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.src = "${originSrc}" startsWith "/" resolved to ${src}`, WebViewTraceCategory, Trace.messageType.info);
            }
        }

        const lcSrc = src.toLowerCase();

        // loading local files from paths with spaces may fail
        if (lcSrc.startsWith('file:///')) {
            src = encodeURI(src);
            if (lcSrc !== src) {
                if (Trace.isEnabled()) {
                    Trace.write(`WebViewExt.src = "${originSrc}" escaped to "${src}"`, WebViewTraceCategory, Trace.messageType.info);
                }
            }
        }

        if (lcSrc.startsWith(this.interceptScheme) || lcSrc.startsWith('http://') || lcSrc.startsWith('https://') || lcSrc.startsWith('file:///')) {
            if (originSrc !== src) {
                // Make sure the src-property reflects the actual value.
                try {
                    this.tempSuspendSrcLoading = true;
                    this.src = src;
                } catch {
                    // ignore
                } finally {
                    this.tempSuspendSrcLoading = false;
                }
            }

            this._loadUrl(src);

            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.src = "${originSrc}" - LoadUrl("${src}")`, WebViewTraceCategory, Trace.messageType.info);
            }
        } else {
            this._loadData(src);
            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.src = "${originSrc}" - LoadData("${src}")`, WebViewTraceCategory, Trace.messageType.info);
            }
        }
    }

    [viewPortProperty.setNative](value: ViewPortProperties) {
        if (this.src) {
            this.injectViewPortMeta();
        }
    }

    public resolveLocalResourceFilePath(filepath: string): string | void {
        if (!filepath) {
            if (Trace.isEnabled()) {
                Trace.write('WebViewExt.resolveLocalResourceFilePath() no filepath', WebViewTraceCategory, Trace.messageType.error);
            }

            return;
        }

        if (filepath.startsWith('~')) {
            filepath = path.normalize(knownFolders.currentApp().path + filepath.substring(1));
        }

        if (filepath.startsWith('file://')) {
            filepath = filepath.replace(/^file:\/\//, '');
        }

        if (!File.exists(filepath)) {
            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.resolveLocalResourceFilePath("${filepath}") - no such file`, WebViewTraceCategory, Trace.messageType.error);
            }
            return;
        }

        return filepath;
    }

    /**
     * Register a local resource.
     * This resource can be loaded via "x-local://{name}" inside the webview
     */
    abstract registerLocalResource(name: string, filepath: string): void;

    /**
     * Unregister a local resource.
     */
    abstract unregisterLocalResource(name: string): void;

    /**
     * Resolve a "x-local://{name}" to file-path.
     */
    abstract getRegisteredLocalResource(name: string): string | void;
    /**
     * Load URL - Wait for promise
     *
     * @param {string} src
     * @returns {Promise<LoadFinishedEventData>}
     */
    public loadUrl(src: string): Promise<LoadFinishedEventData> {
        if (!src) {
            return this._onLoadFinished(src, 'empty src');
        }

        return new Promise<LoadFinishedEventData>((resolve, reject) => {
            const loadFinishedEvent = (args: LoadFinishedEventData) => {
                this.off(WebViewExtBase.loadFinishedEvent, loadFinishedEvent);
                if (args.error) {
                    reject(args);
                } else {
                    resolve(args);
                }
            };

            this.on(WebViewExtBase.loadFinishedEvent, loadFinishedEvent);

            this.src = src;
        });
    }

    /**
     * Load a JavaScript file on the current page in the webview.
     */
    public loadJavaScriptFile(scriptName: string, filepath: string) {
        return this.loadJavaScriptFiles([
            {
                resourceName: scriptName,
                filepath
            }
        ]);
    }

    /**
     * Load multiple JavaScript-files on the current page in the webview.
     */
    public async loadJavaScriptFiles(files: LoadStyleSheetResource[]) {
        if (!files || !files.length) {
            return;
        }

        const promiseScriptCodes = [] as Promise<string>[];

        for (const { resourceName, filepath } of files) {
            const scriptCode = this.generateLoadJavaScriptFileScriptCode(resourceName, filepath);
            promiseScriptCodes.push(scriptCode);
            if (Trace.isEnabled()) {
                Trace.write(`WebViewExt.loadJavaScriptFiles() - > Loading javascript file: "${filepath}" "${scriptCode}"`, WebViewTraceCategory, Trace.messageType.info);
            }
        }

        if (promiseScriptCodes.length !== files.length) {
            if (Trace.isEnabled()) {
                Trace.write(
                    `WebViewExt.loadJavaScriptFiles() - > Num of generated scriptCodes ${promiseScriptCodes.length} differ from num files ${files.length}`,
                    WebViewTraceCategory,
                    Trace.messageType.error
                );
            }
        }

        if (!promiseScriptCodes.length) {
            if (Trace.isEnabled()) {
                Trace.write('WebViewExt.loadJavaScriptFiles() - > No files', WebViewTraceCategory, Trace.messageType.info);
            }

            return;
        }

        if (!promiseScriptCodes.length) {
            return;
        }

        await this.executePromises(await Promise.all(promiseScriptCodes));
    }

    /**
     * Load a stylesheet file on the current page in the webview.
     */
    public loadStyleSheetFile(stylesheetName: string, filepath: string, insertBefore = true) {
        return this.loadStyleSheetFiles([
            {
                resourceName: stylesheetName,
                filepath,
                insertBefore
            }
        ]);
    }

    /**
     * Load multiple stylesheet-files on the current page in the webview
     */
    public async loadStyleSheetFiles(files: LoadStyleSheetResource[]) {
        if (!files || !files.length) {
            return;
        }

        const promiseScriptCodes = [] as Promise<string>[];

        for (const { resourceName, filepath, insertBefore } of files) {
            const scriptCode = this.generateLoadCSSFileScriptCode(resourceName, filepath, insertBefore);
            promiseScriptCodes.push(scriptCode);
        }

        if (promiseScriptCodes.length !== files.length) {
            if (Trace.isEnabled()) {
                Trace.write(
                    `WebViewExt.loadStyleSheetFiles() - > Num of generated scriptCodes ${promiseScriptCodes.length} differ from num files ${files.length}`,
                    WebViewTraceCategory,
                    Trace.messageType.error
                );
            }
        }

        if (!promiseScriptCodes.length) {
            if (Trace.isEnabled()) {
                Trace.write('WebViewExt.loadStyleSheetFiles() - > No files', WebViewTraceCategory, Trace.messageType.info);
            }

            return;
        }

        await this.executePromises(await Promise.all(promiseScriptCodes));
    }

    /**
     * Auto-load a JavaScript-file after the page have been loaded.
     */
    public autoLoadJavaScriptFile(resourceName: string, filepath: string) {
        if (this.src) {
            this.loadJavaScriptFile(resourceName, filepath);
        }

        this.autoInjectScriptFiles.push({ resourceName, filepath });
    }

    public removeAutoLoadJavaScriptFile(resourceName: string) {
        this.autoInjectScriptFiles = this.autoInjectScriptFiles.filter((data) => data.resourceName !== resourceName);
    }

    /**
     * Auto-load a stylesheet-file after the page have been loaded.
     */
    public autoLoadStyleSheetFile(resourceName: string, filepath: string, insertBefore?: boolean) {
        if (this.src) {
            this.loadStyleSheetFile(resourceName, filepath, insertBefore);
        }

        this.autoInjectStyleSheetFiles.push({
            resourceName,
            filepath,
            insertBefore
        });
    }

    public removeAutoLoadStyleSheetFile(resourceName: string) {
        this.autoInjectStyleSheetFiles = this.autoInjectStyleSheetFiles.filter((data) => data.resourceName !== resourceName);
    }

    public autoExecuteJavaScript(scriptCode: string, name: string) {
        if (this.src) {
            this.executePromise(scriptCode);
        }

        this.removeAutoExecuteJavaScript(name);

        const fixedCodeBlock = scriptCode.trim();
        this.autoInjectJavaScriptBlocks.push({
            scriptCode: fixedCodeBlock,
            name
        });
    }

    public removeAutoExecuteJavaScript(name: string) {
        this.autoInjectJavaScriptBlocks = this.autoInjectJavaScriptBlocks.filter((data) => data.name !== name);
    }

    /**
     * Ensure fetch-api is available.
     */
    // protected async ensureFetchSupport(): Promise<void> {
    //     if (WebViewExtBase.isFetchSupported) {
    //         return Promise.resolve();
    //     }

    //     if (typeof WebViewExtBase.isFetchSupported === 'undefined') {
    //         if (Trace.isEnabled()) {
    //             Trace.write('WebViewExtBase.ensureFetchSupport() - need to check for fetch support.', WebViewTraceCategory, Trace.messageType.info);
    //         }

    //         WebViewExtBase.isFetchSupported = await this.executeJavaScript<boolean>("typeof fetch !== 'undefined'");
    //     }

    //     if (WebViewExtBase.isFetchSupported) {
    //         if (Trace.isEnabled()) {
    //             Trace.write('WebViewExtBase.ensureFetchSupport() - fetch is supported - polyfill not needed.', WebViewTraceCategory, Trace.messageType.info);
    //         }

    //         return;
    //     }

    //     if (Trace.isEnabled()) {
    //         Trace.write('WebViewExtBase.ensureFetchSupport() - fetch is not supported - polyfill needed.', WebViewTraceCategory, Trace.messageType.info);
    //     }

    //     return this.loadFetchPolyfill();
    // }

    // protected async loadFetchPolyfill() {
    //     // await this.executeJavaScript<void>(fetchPolyfill, false);
    // }

    /**
     * Older Android WebView don't support promises.
     * Inject the promise-polyfill if needed.
     */
    // protected async ensurePromiseSupport() {
    //     if (WebViewExtBase.isPromiseSupported) {
    //         return;
    //     }

    //     if (typeof WebViewExtBase.isPromiseSupported === 'undefined') {
    //         if (Trace.isEnabled()) {
    //             Trace.write('WebViewExtBase.ensurePromiseSupport() - need to check for promise support.', WebViewTraceCategory, Trace.messageType.info);
    //         }

    //         WebViewExtBase.isPromiseSupported = await this.executeJavaScript<boolean>("typeof Promise !== 'undefined'");
    //     }

    //     if (WebViewExtBase.isPromiseSupported) {
    //         if (Trace.isEnabled()) {
    //             Trace.write('WebViewExtBase.ensurePromiseSupport() - promise is supported - polyfill not needed.', WebViewTraceCategory, Trace.messageType.info);
    //         }

    //         return;
    //     }

    //     if (Trace.isEnabled()) {
    //         Trace.write('WebViewExtBase.ensurePromiseSupport() - promise is not supported - polyfill needed.', WebViewTraceCategory, Trace.messageType.info);
    //     }
    //     await this.loadPromisePolyfill();
    // }

    // protected async loadPromisePolyfill() {
    // await this.executeJavaScript<void>(promisePolyfill, false);
    // }

    // protected async ensurePolyfills() {
    // await this.ensurePromiseSupport();
    // await this.ensureFetchSupport();
    // }

    /**
     * Execute JavaScript inside the webview.
     * The code should be wrapped inside an anonymous-function.
     * Larger scripts should be injected with loadJavaScriptFile.
     * NOTE: stringifyResult only applies on iOS.
     */
    abstract executeJavaScript<T>(scriptCode: string, stringifyResult?: boolean): Promise<T>;

    /**
     * Execute a promise inside the webview and wait for it to resolve.
     * Note: The scriptCode must return a promise.
     */
    public async executePromise<T>(scriptCode: string, timeout = 2000): Promise<T> {
        const results = await this.executePromises<T>([scriptCode], timeout);

        return results && results[0];
    }

    public async executePromises<T>(scriptCodes: string[], timeout = 2000): Promise<T | void> {
        if (scriptCodes.length === 0) {
            return;
        }
        if (Trace.isEnabled()) {
            Trace.write(`WebViewExt.executePromises: ${scriptCodes}`, WebViewTraceCategory, Trace.messageType.info);
        }

        const scriptBody = [] as string[];

        for (const scriptCode of scriptCodes) {
            if (typeof scriptCode !== 'string') {
                if (Trace.isEnabled()) {
                    Trace.write('WebViewExt.executePromises() - scriptCode is not a string', WebViewTraceCategory, Trace.messageType.info);
                }
                continue;
            }
            // Wrapped in a Promise.then to delay executing scriptCode till the previous promise have finished
            scriptBody.push(`p = p.then(() => {${scriptCode.trim()}});promises.push(p);`);
        }

        const scriptCode = `(() => {
            var promises = [];
            var p = Promise.resolve();
            ${scriptBody.join(';')}
            return Promise.all(promises);
        })()`.trim();

        const reqId = `${Math.round(Math.random() * 1000)}`;
        const eventName = `tmp-promise-event-${reqId}`;
        const promiseScriptCode = `
            (() => {
                var n = ${JSON.stringify(eventName)};
                try {
                    window.nsWebViewBridge.executePromise(${scriptCode}, n);
                } catch (err) {
                    console.error(err, err.stack);
                    window.nsWebViewBridge.emitError(err, n);
                }
            })();
        `.trim();

        return new Promise<T>((resolve, reject) => {
            let timer: any;
            const tmpPromiseEvent = (args: any) => {
                clearTimeout(timer);
                const { data, err } = args.data || ({} as any);

                // Was it a success? No 'err' received.
                if (!err) {
                    resolve(data);
                    return;
                }

                // Rejected promise.
                if (typeof err === 'object') {
                    // err is an object. Might be a serialized Error-object.
                    const error = new Error(err.message || err.name || err);
                    if (err.stack) {
                        // Add the web stack to the Error object.
                        (error as any).webStack = err.stack;
                    }

                    for (const [key, value] of Object.entries(err)) {
                        if (key in error) {
                            continue;
                        }
                        error[key] = value;
                    }
                    reject(error);
                } else {
                    reject(new Error(err));
                }
            };

            this.once(eventName, tmpPromiseEvent);
            this.executeJavaScript(promiseScriptCode, false);

            if (timeout > 0) {
                timer = setTimeout(() => {
                    reject(new Error(`Timed out after: ${timeout}`));
                    this.off(eventName);
                }, timeout);
            }
        });
    }

    /**
     * Generate script code for loading javascript-file.
     */
    public async generateLoadJavaScriptFileScriptCode(resourceName: string, path: string) {
        if (this.supportXLocalScheme) {
            const fixedResourceName = this.fixLocalResourceName(resourceName);
            if (path) {
                this.registerLocalResource(fixedResourceName, path);
            }

            const scriptHref = `${this.interceptScheme}://${fixedResourceName}`;

            return `window.nsWebViewBridge.injectJavaScriptFile(${JSON.stringify(scriptHref)});`;
        } else {
            const elId = resourceName.replace(/^[:]*:\/\//, '').replace(/[^a-z0-9]/g, '');
            const scriptCode = await File.fromPath(this.resolveLocalResourceFilePath(path) as string).readText();

            return `window.nsWebViewBridge.injectJavaScript(${JSON.stringify(elId)}, ${scriptCode});`;
        }
    }

    /**
     * Generate script code for loading CSS-file.generateLoadCSSFileScriptCode
     */
    public async generateLoadCSSFileScriptCode(resourceName: string, path: string, insertBefore = false) {
        if (this.supportXLocalScheme) {
            resourceName = this.fixLocalResourceName(resourceName);
            if (path) {
                this.registerLocalResource(resourceName, path);
            }

            const stylesheetHref = `${this.interceptScheme}://${resourceName}`;

            return `window.nsWebViewBridge.injectStyleSheetFile(${JSON.stringify(stylesheetHref)}, ${!!insertBefore});`;
        } else {
            const elId = resourceName.replace(/^[:]*:\/\//, '').replace(/[^a-z0-9]/g, '');

            const stylesheetCode = await File.fromPath(this.resolveLocalResourceFilePath(path) as string).readText();

            return `window.nsWebViewBridge.injectStyleSheet(${JSON.stringify(elId)}, ${JSON.stringify(stylesheetCode)}, ${!!insertBefore})`;
        }
    }

    /**
     * Inject WebView JavaScript Bridge.
     */
    protected async injectWebViewBridge(): Promise<void> {
        if (this.injectBridge) {
            await this.executeJavaScript(webViewBridge, false);
        }
        // if (this.injectPolyfills) {
        //     await this.ensurePolyfills();
        // }
        await this.injectViewPortMeta();
    }

    protected async injectViewPortMeta(): Promise<void> {
        const scriptCode = await this.generateViewPortCode();
        if (!scriptCode) {
            return;
        }

        await this.executeJavaScript(scriptCode, false);
    }

    public async generateViewPortCode(): Promise<string | null> {
        if (this.viewPortSize === false) {
            return null;
        }

        const scriptCodeTmpl = metadataViewPort;

        const viewPortCode = JSON.stringify(this.viewPortSize || {});

        return scriptCodeTmpl.replace('"<%= VIEW_PORT %>"', viewPortCode);
    }

    /**
     * Convert response from WebView into usable JS-type.
     */
    protected parseWebViewJavascriptResult(result: any) {
        if (result === undefined) {
            return;
        }

        if (typeof result !== 'string') {
            return result;
        }

        try {
            return JSON.parse(result);
        } catch (err) {
            return result;
        }
    }

    public writeTrace(message: string, type = Trace.messageType.info) {
        if (Trace.isEnabled()) {
            Trace.write(message, WebViewTraceCategory, type);
        }
    }

    /**
     * Emit event into the webview.
     */
    public emitToWebView(eventName: string, data: any) {
        const scriptCode = `
            window.nsWebViewBridge && nsWebViewBridge.onNativeEvent(${JSON.stringify(eventName)}, ${JSON.stringify(data)});
        `;

        this.executeJavaScript(scriptCode, false);
    }

    /**
     * Called from delegate on webview event.
     * Triggered by: window.nsWebViewBridge.emit(eventName: string, data: any); inside the webview
     */
    public onWebViewEvent(eventName: string, data: any) {
        this.notify({
            eventName,
            data
        });
    }

    /**
     * Get document.title
     * NOTE: On Android, if empty returns filename
     */
    abstract getTitle(): Promise<string | void>;

    abstract zoomIn(): boolean;

    abstract zoomOut(): boolean;

    abstract zoomBy(zoomFactor: number);

    /**
     * Helper function, strips 'x-local://' from a resource name
     */
    public fixLocalResourceName(resourceName: string) {
        if (resourceName.startsWith(this.interceptScheme)) {
            return resourceName.substring(this.interceptScheme.length + 3);
        }

        return resourceName;
    }

    [isEnabledProperty.getDefault]() {
        return true;
    }

    async _onRequestPermissions(permissions) {
        if (!this.hasListeners(EventNames.RequestPermissions)) {
            return false;
        }
        return new Promise<void>((resolve, reject) => {
            const args = {
                eventName: EventNames.RequestPermissions,
                url: this.src,
                permissions,
                callback(allow) {
                    if (allow) {
                        resolve();
                    } else {
                        reject();
                    }
                }
            };
            this.notify(args);
        });
    }
}

// eslint-disable-next-line no-redeclare
export interface WebViewExtBase {
    /**
     * A basic method signature to hook an event listener (shortcut alias to the addEventListener method).
     * @param eventNames - String corresponding to events (e.g. "propertyChange"). Optionally could be used more events separated by `,` (e.g. "propertyChange", "change").
     * @param callback - Callback function which will be executed when event is raised.
     * @param thisArg - An optional parameter which will be used as `this` context for callback execution.
     */
    on(eventNames: string, callback: (data: WebViewEventData) => void, thisArg?: any);
    once(eventNames: string, callback: (data: WebViewEventData) => void, thisArg?: any);

    /**
     * Raised before the webview requests an URL.
     * Can be cancelled by settings args.cancel = true in your event handler.
     */
    on(event: EventNames.ShouldOverrideUrlLoading, callback: (args: ShouldOverrideUrlLoadEventData) => void, thisArg?: any);
    once(event: EventNames.ShouldOverrideUrlLoading, callback: (args: ShouldOverrideUrlLoadEventData) => void, thisArg?: any);

    /**
     * Raised when a loadStarted event occurs.
     */
    on(event: EventNames.LoadStarted, callback: (args: LoadStartedEventData) => void, thisArg?: any);
    once(event: EventNames.LoadStarted, callback: (args: LoadStartedEventData) => void, thisArg?: any);

    /**
     * Raised when a loadFinished event occurs.
     */
    on(event: EventNames.LoadFinished, callback: (args: LoadFinishedEventData) => void, thisArg?: any);
    once(event: EventNames.LoadFinished, callback: (args: LoadFinishedEventData) => void, thisArg?: any);

    /**
     * Raised when a loadProgress event occurs.
     */
    on(event: EventNames.LoadProgress, callback: (args: LoadProgressEventData) => void, thisArg?: any);
    once(event: EventNames.LoadProgress, callback: (args: LoadProgressEventData) => void, thisArg?: any);

    /**
     * Raised when a titleChanged event occurs.
     */
    on(event: EventNames.TitleChanged, callback: (args: TitleChangedEventData) => void, thisArg?: any);
    once(event: EventNames.TitleChanged, callback: (args: TitleChangedEventData) => void, thisArg?: any);

    /**
     * Override web alerts to replace them.
     * Call args.cancel() on close.
     */
    on(event: EventNames.WebAlert, callback: (args: WebAlertEventData) => void, thisArg?: any);
    once(event: EventNames.WebAlert, callback: (args: WebAlertEventData) => void, thisArg?: any);

    /**
     * Override web confirm dialogs to replace them.
     * Call args.cancel(res) on close.
     */
    on(event: EventNames.WebConfirm, callback: (args: WebConfirmEventData) => void, thisArg?: any);
    once(event: EventNames.WebConfirm, callback: (args: WebConfirmEventData) => void, thisArg?: any);

    /**
     * Override web confirm prompts to replace them.
     * Call args.cancel(res) on close.
     */
    on(event: EventNames.WebPrompt, callback: (args: WebPromptEventData) => void, thisArg?: any);
    once(event: EventNames.WebPrompt, callback: (args: WebPromptEventData) => void, thisArg?: any);

    /**
     * Get Android WebView console entries.
     */
    on(event: EventNames.WebConsole, callback: (args: WebConsoleEventData) => void, thisArg?: any);
    once(event: EventNames.WebConsole, callback: (args: WebConsoleEventData) => void, thisArg?: any);
    /**
     * Get Android WebView console entries.
     */
    on(event: EventNames.RequestPermissions, callback: (args: WebConsoleEventData) => void, thisArg?: any);
    once(event: EventNames.RequestPermissions, callback: (args: WebConsoleEventData) => void, thisArg?: any);
}

customUserAgentProperty.register(WebViewExtBase);
autoInjectJSBridgeProperty.register(WebViewExtBase);
builtInZoomControlsProperty.register(WebViewExtBase);
cacheModeProperty.register(WebViewExtBase);
databaseStorageProperty.register(WebViewExtBase);
debugModeProperty.register(WebViewExtBase);
webConsoleProperty.register(WebViewExtBase);
displayZoomControlsProperty.register(WebViewExtBase);
domStorageProperty.register(WebViewExtBase);
srcProperty.register(WebViewExtBase);
supportZoomProperty.register(WebViewExtBase);
scrollBounceProperty.register(WebViewExtBase);
viewPortProperty.register(WebViewExtBase);
isScrollEnabledProperty.register(WebViewExtBase);
scalesPageToFitProperty.register(WebViewExtBase);
mediaPlaybackRequiresUserActionProperty.register(WebViewExtBase);
supportPopupsProperty.register(WebViewExtBase);
keepNightModeProperty.register(WebViewExtBase);
limitsNavigationsToAppBoundDomainsProperty.register(WebViewExtBase);
scrollBarIndicatorVisibleProperty.register(WebViewExtBase);
