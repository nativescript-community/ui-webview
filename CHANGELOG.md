# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.8.0](https://github.com/nativescript-community/ui-webview/compare/v1.7.0...v1.8.0) (2026-12-17)

### Features

* **svelte5:** add `register()` and export `AWebViewAttributes` from the svelte5 entry ([90776e5](https://github.com/nativescript-community/ui-webview/commit/90776e5f977b768e9ed1d7ade140cb704b7f9705))
* **svelte5:** type the awebview element attributes from `WebViewExtProperties` ([6a5efca](https://github.com/nativescript-community/ui-webview/commit/6a5efcabf1c2fcd862b9979844eae50094885b4c))

## [1.7.0](https://github.com/nativescript-community/ui-webview/compare/v1.6.2...v1.7.0) (2026-11-02)

### Features

* android popup support ([fd9d498](https://github.com/nativescript-community/ui-webview/commit/fd9d498779f12e7ba8b8952e4084b3065655e55c))
* **android:** add keepNightMode to restore activity night mode after WebView creation ([e1dab77](https://github.com/nativescript-community/ui-webview/commit/e1dab77dab54717f4a1507d438112b2f0d833940))

### Bug Fixes

* **android:** allow popups only from user gestures, as on iOS ([731312a](https://github.com/nativescript-community/ui-webview/commit/731312ad196cea702ae09ef4fba65849a9258ac3))
* **android:** enable popup client and multi-window only with supportPopups ([345ac41](https://github.com/nativescript-community/ui-webview/commit/345ac4182bdc70ebf67b3ed3b2ad3ca5612a8c7e))
* **ios:** guard against double webViewDidClose on popup dismiss ([acaa8dd](https://github.com/nativescript-community/ui-webview/commit/acaa8dd5a59c985b3ad858095383f96cf24337bc))
* **ios:** skip subframe intercepts, improve auth popup support ([7e0ebe3](https://github.com/nativescript-community/ui-webview/commit/7e0ebe364726c77af02724d3858a70bb20d40157))
* **webview-rtc:** pin WKWebViewRTC to a WebRTC-lib build ([328ddab](https://github.com/nativescript-community/ui-webview/commit/328ddabe2718e771799d5a5f2650889f3364804f))

## [1.6.2](https://github.com/nativescript-community/ui-webview/compare/v1.6.1...v1.6.2) (2026-07-30)

### Features

* **ios:** emit loadStarted on server-side redirects ([f2d6927](https://github.com/nativescript-community/ui-webview/commit/f2d6927dc25be2735db137e3b0f86fe6d657b4c4))

### Bug Fixes

* **ios:** always call the navigation decision handler when cancelling ([4d3afbd](https://github.com/nativescript-community/ui-webview/commit/4d3afbd0a49ad8032ee07ad199e76b43b7cbf565))
* **ios:** set the navigation delegate on popup webviews ([814d42a](https://github.com/nativescript-community/ui-webview/commit/814d42a8e841c674e41c17967c0a9b1664de02ba))

## [1.6.1](https://github.com/nativescript-community/ui-webview/compare/v1.6.0...v1.6.1) (2026-05-22)

### Bug Fixes

* **android:** unblock WebView JS thread during bridge event dispatch ([aaaacbf](https://github.com/nativescript-community/ui-webview/commit/aaaacbfba5d25e2ed6565cb43ecac603cd758ac2))
* **android:** wrap shouldInterceptRequest in try/catch to prevent ([86bba55](https://github.com/nativescript-community/ui-webview/commit/86bba55a6641ae1aee4d15d3e4a5d9c956f4b02d))
* **ios:** isolate popup webviews from parent userContentController ([d2babcb](https://github.com/nativescript-community/ui-webview/commit/d2babcbab29ab12a76a356ed453c78c3ea5f96b2))

## [1.6.0](https://github.com/nativescript-community/ui-webview/compare/v1.5.3...v1.6.0) (2025-09-13)

### Features

* **ios:** add `supportPopups` property ([8a5d9f7](https://github.com/nativescript-community/ui-webview/commit/8a5d9f7b51c9300850ed07df66a0451974f456b2))

### Bug Fixes

* avoid global variable conflicts in bridge-loader scripts ([3e42ade](https://github.com/nativescript-community/ui-webview/commit/3e42ade8b0933c5253013ceeb8d1ffa7064668dc))

## [1.5.3](https://github.com/nativescript-community/ui-webview/compare/v1.5.2...v1.5.3) (2025-09-13)

### Bug Fixes

* **android:** trying to fix runtime exception ([0bea13f](https://github.com/nativescript-community/ui-webview/commit/0bea13f165c9bcc03d946b6eaf261029694bf921))

## [1.5.2](https://github.com/nativescript-community/ui-webview/compare/v1.5.1...v1.5.2) (2024-12-09)

### Features

* `userAgent` property ([fc696e7](https://github.com/nativescript-community/ui-webview/commit/fc696e7a1242acc975643ea8a0b110bbf2e1e1b1))

## [1.5.1](https://github.com/nativescript-community/ui-webview/compare/v1.5.0...v1.5.1) (2024-12-09)

### Bug Fixes

* **android:** `nestedScrollView` is now a setting defaulting to false ([2a2069d](https://github.com/nativescript-community/ui-webview/commit/2a2069d44586d1a07148c2443fd850b4f4938078))
* cleanup and optimisations ([0534b87](https://github.com/nativescript-community/ui-webview/commit/0534b870ecba59417c87271fff2996888dd7f69f))

## [1.5.0](https://github.com/nativescript-community/ui-webview/compare/v1.4.11...v1.5.0) (2024-08-29)

### Features

* added support for more js events like new permissions, 'fileChooser', `favIcon`, `touchIcon` ([9b75f36](https://github.com/nativescript-community/ui-webview/commit/9b75f361f157904c380f222268717672d4b0a632))
* **webview:** implement nested scroll on Android ([07a51cd](https://github.com/nativescript-community/ui-webview/commit/07a51cdbf434d8bd0d776e3ba87ff9fc466c1521))

## [1.4.11](https://github.com/nativescript-community/ui-webview/compare/v1.4.10...v1.4.11) (2024-02-15)

### Bug Fixes

* **webview-rtc:** ios build fix ([1171644](https://github.com/nativescript-community/ui-webview/commit/1171644b27e30a7617842839c5fe7c49180a414d))

## [1.4.10](https://github.com/nativescript-community/ui-webview/compare/v1.4.9...v1.4.10) (2023-12-13)

### Bug Fixes

* **android:** remove `appCachePath` as it was removed from android ([d696d4c](https://github.com/nativescript-community/ui-webview/commit/d696d4c393bcfd97a7eeb6d6daaea19471d68761))
* **webview:** Fix emitting events without payload on iOS ([6cac60f](https://github.com/nativescript-community/ui-webview/commit/6cac60f8b3f43ceebb8f5089f469986f1abce9f8))
* **webview:** Remove normalizeUrl method ([300f3bb](https://github.com/nativescript-community/ui-webview/commit/300f3bb70e616a376a65d0447dfd6cf281257d3d))

### Features

* **webview:** Add debugMode property to iOS, closes [#8](https://github.com/nativescript-community/ui-webview/issues/8) ([23816ee](https://github.com/nativescript-community/ui-webview/commit/23816ee5463c8242f7b31201e3b885a0401f2130))

## [1.4.9](https://github.com/nativescript-community/ui-webview/compare/v1.4.8...v1.4.9) (2023-08-03)

### Bug Fixes

* **webview:** ios ensure configuration is correctly set in view creation ([8fefa5e](https://github.com/nativescript-community/ui-webview/commit/8fefa5e9546419d3995b61292fd516b3e7ad1b83))

## [1.4.8](https://github.com/nativescript-community/ui-webview/compare/v1.4.7...v1.4.8) (2023-08-02)

**Note:** Version bump only for package @nativescript-community/ui-webview-root

## [1.4.7](https://github.com/nativescript-community/ui-webview/compare/v1.4.6...v1.4.7) (2023-08-02)

### Bug Fixes

* angular register fix ([2a373ec](https://github.com/nativescript-community/ui-webview/commit/2a373ec1e811e2364a07ad1ce5b290b5bd835117))

## [1.4.6](https://github.com/nativescript-community/ui-webview/compare/v1.4.5...v1.4.6) (2023-06-20)

**Note:** Version bump only for package @nativescript-community/ui-webview-root

## [1.4.5](https://github.com/nativescript-community/ui-webview/compare/v1.4.4...v1.4.5) (2023-06-20)

### Bug Fixes

* angular build fix ([5552ca4](https://github.com/nativescript-community/ui-webview/commit/5552ca4b55240963d0317a34be8b8c4e62b2b155))

## [1.4.4](https://github.com/nativescript-community/ui-webview/compare/v1.4.3...v1.4.4) (2023-02-15)

**Note:** Version bump only for package @nativescript-community/ui-webview-root

## [1.4.3](https://github.com/nativescript-community/ui-webview/compare/v1.4.2...v1.4.3) (2023-01-24)

### Bug Fixes

* **ui-webview:** android native-api-usage fix ([9343cc7](https://github.com/nativescript-community/ui-webview/commit/9343cc707295c8e1b970a5e068b37fde55359714))

## [1.4.2](https://github.com/nativescript-community/ui-webview/compare/v1.4.1...v1.4.2) (2022-09-02)

### Bug Fixes

* rename trace category ([33d1f60](https://github.com/nativescript-community/ui-webview/commit/33d1f6058a4defd29eedbf390465504faab3e1d9))

## [1.4.1](https://github.com/nativescript-community/ui-webview/compare/v1.4.0...v1.4.1) (2022-09-02)

### Bug Fixes

* **android:** cacheMode improvements ([01aeb59](https://github.com/nativescript-community/ui-webview/commit/01aeb595192f5d3e429c5b4e1e098739628c93ae))

### Features

* **webview:** `useWideViewPort` for android ([88f9e38](https://github.com/nativescript-community/ui-webview/commit/88f9e389e7f01e24198e045694edef12bed5799e))

# [1.4.0](https://github.com/nativescript-community/ui-webview/compare/v1.3.5...v1.4.0) (2022-08-18)

### Features

* **webview:** iOS support for `limitsNavigationsToAppBoundDomains` ([ab1435b](https://github.com/nativescript-community/ui-webview/commit/ab1435b4b1f2e76836df8534f5cf5ef01240bdcf))

## [1.3.5](https://github.com/nativescript-community/ui-webview/compare/v1.3.4...v1.3.5) (2022-05-25)

**Note:** Version bump only for package @nativescript-community/ui-webview

## [1.3.4](https://github.com/nativescript-community/ui-webview/compare/v1.3.3...v1.3.4) (2021-12-26)

### Bug Fixes

* dont load polyfill. Let the user handle that ([bda760d](https://github.com/nativescript-community/ui-webview/commit/bda760d54e341d856653c1cb22865bb07964842a))

## [1.3.3](https://github.com/nativescript-community/ui-webview/compare/v1.3.2...v1.3.3) (2021-12-24)

### Bug Fixes

* bridge loader fix ([9ad6485](https://github.com/nativescript-community/ui-webview/commit/9ad64852fdade3f1702dfccc342592b6532f5996))

### Features

* allow to disable bridge and polyfills ([ab6dd67](https://github.com/nativescript-community/ui-webview/commit/ab6dd67511c533c7d8a44d0a7043eac889de1733))
* **android:** appCachePath property ([5577446](https://github.com/nativescript-community/ui-webview/commit/55774460332ee4e58f72acf0baa8b65eaa76b861))

## [1.3.2](https://github.com/nativescript-community/ui-webview/compare/v1.3.1...v1.3.2) (2021-11-05)

### Features

* **android:** allow custom native WebViewClient ([5caf8aa](https://github.com/nativescript-community/ui-webview/commit/5caf8aa31ecea813aff34e17c9584811980a9e1a))

## [1.3.1](https://github.com/nativescript-community/ui-webview/compare/v1.3.0...v1.3.1) (2021-11-01)

### Bug Fixes

* **android:** correctly clean nativeView on dispose ([dee5ae3](https://github.com/nativescript-community/ui-webview/commit/dee5ae397f34f069b76f9c428cb977601561e16f))

# [1.3.0](https://github.com/nativescript-community/ui-webview/compare/v1.2.7...v1.3.0) (2021-10-15)

### Bug Fixes

* **ios:** removed logs ([05ae314](https://github.com/nativescript-community/ui-webview/commit/05ae314b852e2e23dbe92d522d830e72b0c79ded))

### Features

* native-api-usage support ([62d92a1](https://github.com/nativescript-community/ui-webview/commit/62d92a1c27499df46227ddc7d3a5a48967a8c4ec))

## [1.2.7](https://github.com/nativescript-community/ui-webview/compare/v1.2.6...v1.2.7) (2021-09-18)

### Bug Fixes

* had to rollback but now you can ignore ‘url’ if disabling normalizeUrls ([f8a733e](https://github.com/nativescript-community/ui-webview/commit/f8a733e7a8ed34ffb235a02902efa425f859b0b7))

## [1.2.6](https://github.com/nativescript-community/ui-webview/compare/v1.2.5...v1.2.6) (2021-09-18)

### Bug Fixes

* “smaller” normalize url + normalizeUrls && normalizeUrlsOptions options ([082c032](https://github.com/nativescript-community/ui-webview/commit/082c032d015d99c670af20c1107fc3b30bdb2bbe))

## [1.2.5](https://github.com/nativescript-community/ui-webview/compare/v1.2.4...v1.2.5) (2021-08-05)

**Note:** Version bump only for package @nativescript-community/ui-webview
