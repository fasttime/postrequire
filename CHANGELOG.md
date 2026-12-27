<a name="v2.0.1"></a>
## [v2.0.1](https://github.com/fasttime/postrequire/releases/tag/v2.0.1) (2026-12-27)

* Calling `postrequire` in an unsupported runtime such as Bun now throws an error with the message “Runtime not supported”.
* Updated documentation.

<a name="v2.0.0"></a>
## [v2.0.0](https://github.com/fasttime/postrequire/releases/tag/v2.0.0) (2022-08-08)

* Loading postrequire will now fail if no parent module is detected.
This can happen when any of the following is attempted:
  * Run postrequire as a main module (e.g. with `node ./postrequire.js`).
  * Load postrequire with a static or dynamic `import` statement instead of `require`.
  * Load postrequire with postrequire, or with another similar tool.
* Switched type declaration file to CommonJS style.
* Improved error messages.

<a name="v1.1.1"></a>
## [v1.1.1](https://github.com/fasttime/postrequire/releases/tag/v1.1.1) (2021-06-24)

* Fix for newer versions of Node.js.

<a name="v1.1.0"></a>
## [v1.1.0](https://github.com/fasttime/postrequire/releases/tag/v1.1.0) (2020-11-20)

* Patch for Node.js 15.

<a name="v1.0.0"></a>
## [v1.0.0](https://github.com/fasttime/postrequire/releases/tag/v1.0.0) (2020-05-05)

* A callback function can be used as a second parameter.

<a name="v0.2.2"></a>
## [v0.2.2](https://github.com/fasttime/postrequire/releases/tag/v0.2.2) (2020-05-02)

* Patch for `Module._load` in Node.js 0.x.

<a name="v0.2.1"></a>
## [v0.2.1](https://github.com/fasttime/postrequire/releases/tag/v0.2.1) (2020-05-01)

* TypeDoc for `PostrequireStubs`.

<a name="v0.2.0"></a>
## [v0.2.0](https://github.com/fasttime/postrequire/releases/tag/v0.2.0) (2020-04-26)

* Added ability to stub CommonJS global‐like variables and `this`.
* Using EcmaScript style type declarations.

<a name="v0.1.1"></a>
## [v0.1.1](https://github.com/fasttime/postrequire/releases/tag/v0.1.1) (2019-07-20)

* Fixed an issue with `module.children` not being set in Node.js < 4.

<a name="v0.1.0"></a>
## [v0.1.0](https://github.com/fasttime/postrequire/releases/tag/v0.1.0) (2019-07-06)

* Set project name to “postrequire”.
* Added section “Other similar software” to the documentation.

<a name="v0.0.0"></a>
## [v0.0.0](https://github.com/fasttime/postrequire/releases/tag/v0.0.0) (2019-05-30)

First release.
