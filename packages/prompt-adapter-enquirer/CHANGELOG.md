## @listr2/prompt-adapter-enquirer [5.0.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.1...@listr2/prompt-adapter-enquirer@5.0.2) (2026-12-12)


### Dependencies

* **listr2:** upgraded to 12.1.0

## @listr2/prompt-adapter-enquirer [5.0.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0...@listr2/prompt-adapter-enquirer@5.0.1) (2026-12-12)

### Bug Fixes

* require the stable listr2 12 instead of its first beta ([77f692b](https://github.com/listr2/listr2/commit/77f692bba8efe520221cf147cae5c5fc0b9a2e11))

## @listr2/prompt-adapter-enquirer [5.0.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.4...@listr2/prompt-adapter-enquirer@5.0.0) (2026-12-12)

### ⚠ BREAKING CHANGES

* listr2 and its packages require Node.js ^22.24.0,
^24.24.0 or >=26.15.0.

Amp-Thread-ID: https://ampcode.com/threads/T-01a2002f-3f67-75ca-96d9-978c054b9eaa
* **renderer:** invalid options throw ListrValidationError instead of
RangeError, and cancelling an inquirer prompt reports the failure once.

Amp-Thread-ID: https://ampcode.com/threads/T-01a2002f-3f67-75ca-96d9-978c054b9eaa
* listr2 and its companion packages require Node.js
^22.23.5, ^24.22.3 or >=26.13.1.

Co-authored-by: Cenk Kılıç <cenk1cenk2cenk3@gmail.com>
Amp-Thread-ID: https://ampcode.com/threads/T-01a1d9bb-c4f0-74ab-a083-497dfc14f242
* **renderer:** the default renderer persists finished tasks while it
runs. Concurrent lists show their tasks in the order they finish, a
parent with `collapseSubtasks: [secure]` prints its final title line after
its subtasks, and output captured from stdout and stderr is written above
the task list as it arrives instead of after it. `DefaultRenderer.create()`,
which rendered the whole task list into a string and was no longer used
by the renderer, is removed.

Co-authored-by: Cenk Kılıç <cenk1cenk2cenk3@gmail.com>
Amp-Thread-ID: https://ampcode.com/threads/T-01a1d9bb-c4f0-74ab-a083-497dfc14f242

### Features

* **renderer:** freeze finished tasks into the scrollback ([1f7b9b8](https://github.com/listr2/listr2/commit/1f7b9b868071a7c96943bd8a5cca829f25a69913))

### Bug Fixes

* **renderer:** draw the live region without log-update and move the input lock into ProcessInputLock ([71bf834](https://github.com/listr2/listr2/commit/71bf8341db40927a0836d08662c14875a7afcaa2))
* **renderer:** end the line of a prompt under the simple renderer ([f675124](https://github.com/listr2/listr2/commit/f675124da95ed6dfe099ac0eb30c8219d5ae70b5))
* **renderer:** throw ListrValidationError and let prompts end their own line ([7251d52](https://github.com/listr2/listr2/commit/7251d52959f2ea1f4df80a1d34845a2198d77bc1))
* **renderer:** write each frame as one synchronized update ([9883021](https://github.com/listr2/listr2/commit/9883021001d3f4177b3b604e7d7a083281d64e98))

### Miscellaneous Chores

* require patched Node.js 22, 24 or 26 ([7d71530](https://github.com/listr2/listr2/commit/7d71530c3972e7d058ab726c73ec196ba5eba93c))
* require the December 2026 security releases of Node.js 22, 24 and 26 ([aa5c15b](https://github.com/listr2/listr2/commit/aa5c15bdd02888e7add1667acb7ef405b8d1fa2d))


### Dependencies

* **listr2:** upgraded to 12.0.0

## @listr2/prompt-adapter-enquirer [5.0.0-beta.35](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.34...@listr2/prompt-adapter-enquirer@5.0.0-beta.35) (2026-12-12)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.41

## @listr2/prompt-adapter-enquirer [5.0.0-beta.34](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.33...@listr2/prompt-adapter-enquirer@5.0.0-beta.34) (2026-12-12)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.40

## @listr2/prompt-adapter-enquirer [5.0.0-beta.33](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.32...@listr2/prompt-adapter-enquirer@5.0.0-beta.33) (2026-12-12)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.39

## @listr2/prompt-adapter-enquirer [5.0.0-beta.32](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.31...@listr2/prompt-adapter-enquirer@5.0.0-beta.32) (2026-12-12)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.38

## @listr2/prompt-adapter-enquirer [5.0.0-beta.31](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.30...@listr2/prompt-adapter-enquirer@5.0.0-beta.31) (2026-12-11)

### ⚠ BREAKING CHANGES

* listr2 and its packages require Node.js ^22.24.0,
^24.24.0 or >=26.15.0.

Amp-Thread-ID: https://ampcode.com/threads/T-01a2002f-3f67-75ca-96d9-978c054b9eaa

### Miscellaneous Chores

* require the December 2026 security releases of Node.js 22, 24 and 26 ([aa5c15b](https://github.com/listr2/listr2/commit/aa5c15bdd02888e7add1667acb7ef405b8d1fa2d))


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.37

## @listr2/prompt-adapter-enquirer [5.0.0-beta.30](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.29...@listr2/prompt-adapter-enquirer@5.0.0-beta.30) (2026-12-11)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.36

## @listr2/prompt-adapter-enquirer [5.0.0-beta.29](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.28...@listr2/prompt-adapter-enquirer@5.0.0-beta.29) (2026-12-11)

### ⚠ BREAKING CHANGES

* **renderer:** invalid options throw ListrValidationError instead of
RangeError, and cancelling an inquirer prompt reports the failure once.

Amp-Thread-ID: https://ampcode.com/threads/T-01a2002f-3f67-75ca-96d9-978c054b9eaa

### Bug Fixes

* **renderer:** throw ListrValidationError and let prompts end their own line ([7251d52](https://github.com/listr2/listr2/commit/7251d52959f2ea1f4df80a1d34845a2198d77bc1))

## @listr2/prompt-adapter-enquirer [5.0.0-beta.28](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.27...@listr2/prompt-adapter-enquirer@5.0.0-beta.28) (2026-11-22)

### Bug Fixes

* **renderer:** draw the live region without log-update and move the input lock into ProcessInputLock ([71bf834](https://github.com/listr2/listr2/commit/71bf8341db40927a0836d08662c14875a7afcaa2))


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.28

## @listr2/prompt-adapter-enquirer [5.0.0-beta.27](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.26...@listr2/prompt-adapter-enquirer@5.0.0-beta.27) (2026-11-22)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.27

## @listr2/prompt-adapter-enquirer [5.0.0-beta.26](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.25...@listr2/prompt-adapter-enquirer@5.0.0-beta.26) (2026-11-22)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.26

## @listr2/prompt-adapter-enquirer [5.0.0-beta.25](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.24...@listr2/prompt-adapter-enquirer@5.0.0-beta.25) (2026-11-22)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.25

## @listr2/prompt-adapter-enquirer [5.0.0-beta.24](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.23...@listr2/prompt-adapter-enquirer@5.0.0-beta.24) (2026-11-21)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.24

## @listr2/prompt-adapter-enquirer [5.0.0-beta.23](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.22...@listr2/prompt-adapter-enquirer@5.0.0-beta.23) (2026-11-18)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.23

## @listr2/prompt-adapter-enquirer [5.0.0-beta.22](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.21...@listr2/prompt-adapter-enquirer@5.0.0-beta.22) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.22

## @listr2/prompt-adapter-enquirer [5.0.0-beta.21](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.20...@listr2/prompt-adapter-enquirer@5.0.0-beta.21) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.21

## @listr2/prompt-adapter-enquirer [5.0.0-beta.20](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.19...@listr2/prompt-adapter-enquirer@5.0.0-beta.20) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.20

## @listr2/prompt-adapter-enquirer [5.0.0-beta.19](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.18...@listr2/prompt-adapter-enquirer@5.0.0-beta.19) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.19

## @listr2/prompt-adapter-enquirer [5.0.0-beta.18](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.17...@listr2/prompt-adapter-enquirer@5.0.0-beta.18) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.18

## @listr2/prompt-adapter-enquirer [5.0.0-beta.17](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.16...@listr2/prompt-adapter-enquirer@5.0.0-beta.17) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.17

## @listr2/prompt-adapter-enquirer [5.0.0-beta.16](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.15...@listr2/prompt-adapter-enquirer@5.0.0-beta.16) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.16

## @listr2/prompt-adapter-enquirer [5.0.0-beta.15](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.14...@listr2/prompt-adapter-enquirer@5.0.0-beta.15) (2026-11-16)

### Bug Fixes

* **renderer:** end the line of a prompt under the simple renderer ([f675124](https://github.com/listr2/listr2/commit/f675124da95ed6dfe099ac0eb30c8219d5ae70b5))


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.15

## @listr2/prompt-adapter-enquirer [5.0.0-beta.14](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.13...@listr2/prompt-adapter-enquirer@5.0.0-beta.14) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.14

## @listr2/prompt-adapter-enquirer [5.0.0-beta.13](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.12...@listr2/prompt-adapter-enquirer@5.0.0-beta.13) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.13

## @listr2/prompt-adapter-enquirer [5.0.0-beta.12](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.11...@listr2/prompt-adapter-enquirer@5.0.0-beta.12) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.12

## @listr2/prompt-adapter-enquirer [5.0.0-beta.11](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.10...@listr2/prompt-adapter-enquirer@5.0.0-beta.11) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.11

## @listr2/prompt-adapter-enquirer [5.0.0-beta.10](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.9...@listr2/prompt-adapter-enquirer@5.0.0-beta.10) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.10

## @listr2/prompt-adapter-enquirer [5.0.0-beta.9](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.8...@listr2/prompt-adapter-enquirer@5.0.0-beta.9) (2026-11-16)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.9

## @listr2/prompt-adapter-enquirer [5.0.0-beta.8](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.7...@listr2/prompt-adapter-enquirer@5.0.0-beta.8) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.8

## @listr2/prompt-adapter-enquirer [5.0.0-beta.7](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.6...@listr2/prompt-adapter-enquirer@5.0.0-beta.7) (2026-11-15)

### Bug Fixes

* **renderer:** write each frame as one synchronized update ([9883021](https://github.com/listr2/listr2/commit/9883021001d3f4177b3b604e7d7a083281d64e98))


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.7

## @listr2/prompt-adapter-enquirer [5.0.0-beta.6](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.5...@listr2/prompt-adapter-enquirer@5.0.0-beta.6) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.6

## @listr2/prompt-adapter-enquirer [5.0.0-beta.5](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.4...@listr2/prompt-adapter-enquirer@5.0.0-beta.5) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.5

## @listr2/prompt-adapter-enquirer [5.0.0-beta.4](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.3...@listr2/prompt-adapter-enquirer@5.0.0-beta.4) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.4

## @listr2/prompt-adapter-enquirer [5.0.0-beta.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.2...@listr2/prompt-adapter-enquirer@5.0.0-beta.3) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.3

## @listr2/prompt-adapter-enquirer [5.0.0-beta.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@5.0.0-beta.1...@listr2/prompt-adapter-enquirer@5.0.0-beta.2) (2026-11-15)


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.2

## @listr2/prompt-adapter-enquirer [5.0.0-beta.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.4...@listr2/prompt-adapter-enquirer@5.0.0-beta.1) (2026-11-15)

### ⚠ BREAKING CHANGES

* listr2 and its companion packages require Node.js
^22.23.5, ^24.22.3 or >=26.13.1.

* **renderer:** the default renderer persists finished tasks while it
runs. Concurrent lists show their tasks in the order they finish, a
parent with `collapseSubtasks: false` prints its final title line after
its subtasks, and output captured from stdout and stderr is written above
the task list as it arrives instead of after it. `DefaultRenderer.create()`,
which rendered the whole task list into a string and was no longer used
by the renderer, is removed.

### Features

* **renderer:** freeze finished tasks into the scrollback ([1f7b9b8](https://github.com/listr2/listr2/commit/1f7b9b868071a7c96943bd8a5cca829f25a69913))

### Miscellaneous Chores

* require patched Node.js 22, 24 or 26 ([7d71530](https://github.com/listr2/listr2/commit/7d71530c3972e7d058ab726c73ec196ba5eba93c))


### Dependencies

* **listr2:** upgraded to 12.0.0-beta.1

## @listr2/prompt-adapter-enquirer [4.4.4](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.3...@listr2/prompt-adapter-enquirer@4.4.4) (2026-11-08)


### Dependencies

* **listr2:** upgraded to 11.4.1

## @listr2/prompt-adapter-enquirer [4.4.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.2...@listr2/prompt-adapter-enquirer@4.4.3) (2026-10-17)


### Dependencies

* **listr2:** upgraded to 11.4.0

## @listr2/prompt-adapter-enquirer [4.4.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.1...@listr2/prompt-adapter-enquirer@4.4.2) (2026-10-17)


### Dependencies

* **listr2:** upgraded to 11.3.0

## @listr2/prompt-adapter-enquirer [4.4.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.4.0...@listr2/prompt-adapter-enquirer@4.4.1) (2026-10-12)

### Bug Fixes

* **deps:** link listr2 to the workspace through pnpm ([6cb5e49](https://github.com/listr2/listr2/commit/6cb5e4970c18828ab123a4b3d50d63ae5a806cfc))

## @listr2/prompt-adapter-enquirer [4.4.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.3...@listr2/prompt-adapter-enquirer@4.4.0) (2026-10-12)

### Features

* **test:** write junit and cobertura reports natively ([bacdfc2](https://github.com/listr2/listr2/commit/bacdfc2cbd3737fde67a652850c8556ce006bd4a))


### Dependencies

* **listr2:** upgraded to 11.2.0

## @listr2/prompt-adapter-enquirer [4.3.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.2...@listr2/prompt-adapter-enquirer@4.3.3) (2026-09-28)


### Dependencies

* **listr2:** upgraded to 11.1.1

## @listr2/prompt-adapter-enquirer [4.3.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.1...@listr2/prompt-adapter-enquirer@4.3.2) (2026-09-02)





### Dependencies

* **listr2:** upgraded to 11.1.0

## @listr2/prompt-adapter-enquirer [4.3.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0...@listr2/prompt-adapter-enquirer@4.3.1) (2026-08-25)





### Dependencies

* **listr2:** upgraded to 11.0.1

# @listr2/prompt-adapter-enquirer [4.3.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.2.2...@listr2/prompt-adapter-enquirer@4.3.0) (2026-07-21)


### Bug Fixes

* **renderer:** serialize the cancelled state in the test renderer ([f703f09](https://github.com/listr2/listr2/commit/f703f09d8838760b2b8f2bb66a40ff840bd6d349))


### Features

* **lib:** replace eventemitter3 with Node built-in EventEmitter ([#760](https://github.com/listr2/listr2/issues/760)) ([3154aaa](https://github.com/listr2/listr2/commit/3154aaa566edd168882ecb043696a028dc3811e6))





### Dependencies

* **listr2:** upgraded to 11.0.0

# @listr2/prompt-adapter-enquirer [4.3.0-beta.8](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.7...@listr2/prompt-adapter-enquirer@4.3.0-beta.8) (2026-07-21)


### Bug Fixes

* **renderer:** serialize the cancelled state in the test renderer ([f703f09](https://github.com/listr2/listr2/commit/f703f09d8838760b2b8f2bb66a40ff840bd6d349))





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.7

# @listr2/prompt-adapter-enquirer [4.3.0-beta.7](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.6...@listr2/prompt-adapter-enquirer@4.3.0-beta.7) (2026-07-21)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.6

# @listr2/prompt-adapter-enquirer [4.3.0-beta.6](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.5...@listr2/prompt-adapter-enquirer@4.3.0-beta.6) (2026-07-21)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.5

# @listr2/prompt-adapter-enquirer [4.3.0-beta.5](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.4...@listr2/prompt-adapter-enquirer@4.3.0-beta.5) (2026-07-20)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.4

# @listr2/prompt-adapter-enquirer [4.3.0-beta.4](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.3...@listr2/prompt-adapter-enquirer@4.3.0-beta.4) (2026-07-20)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.3

# @listr2/prompt-adapter-enquirer [4.3.0-beta.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.2...@listr2/prompt-adapter-enquirer@4.3.0-beta.3) (2026-07-13)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.2

# @listr2/prompt-adapter-enquirer [4.3.0-beta.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.3.0-beta.1...@listr2/prompt-adapter-enquirer@4.3.0-beta.2) (2026-07-12)





### Dependencies

* **listr2:** upgraded to 11.0.0-beta.1

# @listr2/prompt-adapter-enquirer [4.3.0-beta.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.2.2...@listr2/prompt-adapter-enquirer@4.3.0-beta.1) (2026-07-12)


### Features

* **lib:** replace eventemitter3 with Node built-in EventEmitter ([#760](https://github.com/listr2/listr2/issues/760)) ([3154aaa](https://github.com/listr2/listr2/commit/3154aaa566edd168882ecb043696a028dc3811e6))





### Dependencies

* **listr2:** upgraded to 10.3.0-beta.1

## @listr2/prompt-adapter-enquirer [4.2.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.2.1...@listr2/prompt-adapter-enquirer@4.2.2) (2026-06-24)


### Bug Fixes

* **deps:** update dependencies ([#770](https://github.com/listr2/listr2/issues/770)) ([f14584e](https://github.com/listr2/listr2/commit/f14584e0a92bbd2776d8a2ccc42f7c1f40c94ded))





### Dependencies

* **listr2:** upgraded to 10.2.2

## @listr2/prompt-adapter-enquirer [4.2.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.2.0...@listr2/prompt-adapter-enquirer@4.2.1) (2026-03-02)





### Dependencies

* **listr2:** upgraded to 10.2.1

# @listr2/prompt-adapter-enquirer [4.2.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.1.2...@listr2/prompt-adapter-enquirer@4.2.0) (2026-03-02)


### Features

* **utils:** replace colorette with util.styleText ([#758](https://github.com/listr2/listr2/issues/758)) ([6d71d38](https://github.com/listr2/listr2/commit/6d71d38b0c0b73c3dcbe08b692643c86ee9c4bd2))





### Dependencies

* **listr2:** upgraded to 10.2.0

## @listr2/prompt-adapter-enquirer [4.1.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.1.1...@listr2/prompt-adapter-enquirer@4.1.2) (2026-03-01)


### Bug Fixes

* revert logupdate to older version ([96bad10](https://github.com/listr2/listr2/commit/96bad105272f94be811f805346c974a7ea482a28))





### Dependencies

* **listr2:** upgraded to 10.1.2

## @listr2/prompt-adapter-enquirer [4.1.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.1.0...@listr2/prompt-adapter-enquirer@4.1.1) (2026-02-23)


### Bug Fixes

* update packages manually ([306d331](https://github.com/listr2/listr2/commit/306d3319c239107284c8efff7afbb400c2e1dc89))





### Dependencies

* **listr2:** upgraded to 10.1.1

# @listr2/prompt-adapter-enquirer [4.1.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@4.0.0...@listr2/prompt-adapter-enquirer@4.1.0) (2026-01-26)


### Features

* **build:** update bundle mechanism ([28b5f48](https://github.com/listr2/listr2/commit/28b5f4843eafafa0e705604a42a55ed81f86e688))





### Dependencies

* **listr2:** upgraded to 10.1.0

# @listr2/prompt-adapter-enquirer [4.0.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.5...@listr2/prompt-adapter-enquirer@4.0.0) (2026-01-14)


### Performance Improvements

* **deps:** update major dependencies ([#754](https://github.com/listr2/listr2/issues/754)) ([0e4003f](https://github.com/listr2/listr2/commit/0e4003fb8e8765e845ea7ef8a2ee2e1260a5a57c)), closes [nodejs/node#53497](https://github.com/nodejs/node/issues/53497) [nodejs/node#57678](https://github.com/nodejs/node/issues/57678) [nodejs/node#53497](https://github.com/nodejs/node/issues/53497) [nodejs/node#57678](https://github.com/nodejs/node/issues/57678)


### BREAKING CHANGES

* **deps:** This change drops node 20 support since it is reaching end of life.

* fix: tiny bug with spinner

* chore: update auxilary dependency versions

* ci: update ci configuration for new node versions

WIP:

Signed-off-by: Cenk Kılıç <cenk@kilic.dev>

* fix: suppress readline close errors in enquirer adapter for Node.js 22+

Node.js 22 and 24 introduced breaking changes to readline behavior that
cause "readline was closed" errors when enquirer attempts to clean up
after cancellation. This is a race condition in enquirer 2.4.1 that
hasn't been fixed upstream (package hasn't been updated in 2 years).

This commit adds error handling to suppress these specific errors while
still allowing the prompt to be properly cancelled and cleaned up.

References:





### Dependencies

* **listr2:** upgraded to 10.0.0

## @listr2/prompt-adapter-enquirer [3.0.5](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.4...@listr2/prompt-adapter-enquirer@3.0.5) (2025-10-20)





### Dependencies

* **listr2:** upgraded to 9.0.5

## @listr2/prompt-adapter-enquirer [3.0.4](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.3...@listr2/prompt-adapter-enquirer@3.0.4) (2025-09-14)





### Dependencies

* **listr2:** upgraded to 9.0.4

## @listr2/prompt-adapter-enquirer [3.0.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.2...@listr2/prompt-adapter-enquirer@3.0.3) (2025-08-30)





### Dependencies

* **listr2:** upgraded to 9.0.3

## @listr2/prompt-adapter-enquirer [3.0.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.1...@listr2/prompt-adapter-enquirer@3.0.2) (2025-08-20)





### Dependencies

* **listr2:** upgraded to 9.0.2

## @listr2/prompt-adapter-enquirer [3.0.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.0...@listr2/prompt-adapter-enquirer@3.0.1) (2025-07-11)


### Bug Fixes

* migrate build system from tsup to tsdown ([2f71695](https://github.com/listr2/listr2/commit/2f716955ab64a270cab9a2db464b77d5191bb8ba))





### Dependencies

* **listr2:** upgraded to 9.0.1

# @listr2/prompt-adapter-enquirer [3.0.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.16...@listr2/prompt-adapter-enquirer@3.0.0) (2025-07-07)


### Bug Fixes

* list `listr2` as a peer dependency ([af4a5cc](https://github.com/listr2/listr2/commit/af4a5ccd7e2e1ab548ff3f1ae2d135ea5451ce89))


### Performance Improvements

* drop node 18 support ([12f02e7](https://github.com/listr2/listr2/commit/12f02e7b3600d36a0f4762c7e865557d4c2c8b32))
* update core dependencies and styling ([56f4d64](https://github.com/listr2/listr2/commit/56f4d647f6020c4227dce8322ec38d030f4897f2))


### BREAKING CHANGES

* This commit drops support for Node.js 18, which is no longer LTS.
* This includes breaking changes in the inqurer setup.

The styling is completely changed.





### Dependencies

* **listr2:** upgraded to 9.0.0

# @listr2/prompt-adapter-enquirer [3.0.0-beta.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@3.0.0-beta.2...@listr2/prompt-adapter-enquirer@3.0.0-beta.3) (2025-07-07)


### Bug Fixes

* list `listr2` as a peer dependency ([af4a5cc](https://github.com/listr2/listr2/commit/af4a5ccd7e2e1ab548ff3f1ae2d135ea5451ce89))


### Performance Improvements

* drop node 18 support ([12f02e7](https://github.com/listr2/listr2/commit/12f02e7b3600d36a0f4762c7e865557d4c2c8b32))


### BREAKING CHANGES

* This commit drops support for Node.js 18, which is no longer LTS.





### Dependencies

* **listr2:** upgraded to 9.0.0-beta.3

## @listr2/prompt-adapter-enquirer [2.0.17](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.16...@listr2/prompt-adapter-enquirer@2.0.17) (2025-06-02)

### Bug Fixes

* list `listr2` as a peer dependency ([af4a5cc](https://github.com/listr2/listr2/commit/af4a5ccd7e2e1ab548ff3f1ae2d135ea5451ce89))

## @listr2/prompt-adapter-enquirer [2.0.16](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.15...@listr2/prompt-adapter-enquirer@2.0.16) (2025-05-06)

### Dependencies

* **listr2:** upgraded to 8.3.3

## @listr2/prompt-adapter-enquirer [2.0.15](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.14...@listr2/prompt-adapter-enquirer@2.0.15) (2025-04-10)

### Dependencies

* **listr2:** upgraded to 8.3.2

## @listr2/prompt-adapter-enquirer [2.0.14](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.13...@listr2/prompt-adapter-enquirer@2.0.14) (2025-04-09)

### Dependencies

* **listr2:** upgraded to 8.3.1

## @listr2/prompt-adapter-enquirer [2.0.13](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.12...@listr2/prompt-adapter-enquirer@2.0.13) (2025-04-09)

### Dependencies

* **listr2:** upgraded to 8.3.0

## @listr2/prompt-adapter-enquirer [2.0.12](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.11...@listr2/prompt-adapter-enquirer@2.0.12) (2024-10-03)

### Dependencies

* **listr2:** upgraded to 8.2.5

## @listr2/prompt-adapter-enquirer [2.0.11](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.10...@listr2/prompt-adapter-enquirer@2.0.11) (2024-07-27)

### Dependencies

* **listr2:** upgraded to 8.2.4

## @listr2/prompt-adapter-enquirer [2.0.10](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.9...@listr2/prompt-adapter-enquirer@2.0.10) (2024-06-21)

### Dependencies

* **listr2:** upgraded to 8.2.3

## @listr2/prompt-adapter-enquirer [2.0.9](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.8...@listr2/prompt-adapter-enquirer@2.0.9) (2024-06-19)

### Dependencies

* **listr2:** upgraded to 8.2.2

## @listr2/prompt-adapter-enquirer [2.0.8](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.7...@listr2/prompt-adapter-enquirer@2.0.8) (2024-04-03)

### Dependencies

* **listr2:** upgraded to 8.2.1

## @listr2/prompt-adapter-enquirer [2.0.7](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.6...@listr2/prompt-adapter-enquirer@2.0.7) (2024-04-02)

### Dependencies

* **listr2:** upgraded to 8.2.0

## @listr2/prompt-adapter-enquirer [2.0.6](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.5...@listr2/prompt-adapter-enquirer@2.0.6) (2024-03-31)

### Dependencies

* **listr2:** upgraded to 8.1.3

## @listr2/prompt-adapter-enquirer [2.0.5](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.4...@listr2/prompt-adapter-enquirer@2.0.5) (2024-03-29)

### Dependencies

* **listr2:** upgraded to 8.1.2

## @listr2/prompt-adapter-enquirer [2.0.4](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.3...@listr2/prompt-adapter-enquirer@2.0.4) (2024-03-27)

### Dependencies

* **listr2:** upgraded to 8.1.1

## @listr2/prompt-adapter-enquirer [2.0.3](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.2...@listr2/prompt-adapter-enquirer@2.0.3) (2024-03-27)

### Dependencies

* **listr2:** upgraded to 8.1.0

## @listr2/prompt-adapter-enquirer [2.0.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.1...@listr2/prompt-adapter-enquirer@2.0.2) (2024-01-27)

### Dependencies

* **listr2:** upgraded to 8.0.2

## @listr2/prompt-adapter-enquirer [2.0.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@2.0.0...@listr2/prompt-adapter-enquirer@2.0.1) (2023-12-20)

### Dependencies

* **listr2:** upgraded to 8.0.1

# @listr2/prompt-adapter-enquirer [2.0.0](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@1.0.2...@listr2/prompt-adapter-enquirer@2.0.0) (2023-11-24)

### Performance Improvements

* drop node 16 support ([6f4f9f8](https://github.com/listr2/listr2/commit/6f4f9f84564195a8485c44d4862b22fe2323283a))

### BREAKING CHANGES

* node16 is EOL therefore the support is dropped with the minimum
supported version being >= 18.

### Dependencies

* **listr2:** upgraded to 8.0.0

## @listr2/prompt-adapter-enquirer [1.0.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@1.0.1...@listr2/prompt-adapter-enquirer@1.0.2) (2023-10-18)

### Dependencies

* **listr2:** upgraded to 7.0.2

## @listr2/prompt-adapter-enquirer [1.0.1](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@1.0.0...@listr2/prompt-adapter-enquirer@1.0.1) (2023-09-19)

### Bug Fixes

* update badges ([fcd0915](https://github.com/listr2/listr2/commit/fcd0915a30952959140c27b7f82a63cb4eb7fdd5))

# @listr2/prompt-adapter-enquirer 1.0.0 (2023-09-19)

### Bug Fixes

* dont list self as peer due to fixed version ([18f7841](https://github.com/listr2/listr2/commit/18f78416f6d887871a830f3a6cf21ffff29b630d))
* **npm:** add publish config public ([a186982](https://github.com/listr2/listr2/commit/a1869821c94a3b73018a07ba7b721e3523575946))

### Performance Improvements

* **repository:** break in to monorepo ([d830c33](https://github.com/listr2/listr2/commit/d830c338ae8f0ee9e65d4102fc067ffb3e5ac820))
* update linting rules ([1ffb46b](https://github.com/listr2/listr2/commit/1ffb46bf7a62724ee10dc1bd8c5d5f40819945b5))

### BREAKING CHANGES

* **repository:** This commit breaks the repository in to a monorepo.

Projects that use `enquirer` requires to install the complimentary adapter `@listr2/prompt-adapter-enquirer`. Since there was a breaking change with this anyway it should be another hassle to tackle.
Projects that use _Manager_ requires to install the complimentary package `@listr2/manager`.

# @listr2/prompt-adapter-enquirer [1.0.0-beta.2](https://github.com/listr2/listr2/compare/@listr2/prompt-adapter-enquirer@1.0.0-beta.1...@listr2/prompt-adapter-enquirer@1.0.0-beta.2) (2023-09-19)

### Bug Fixes

* dont list self as peer due to fixed version ([18f7841](https://github.com/listr2/listr2/commit/18f78416f6d887871a830f3a6cf21ffff29b630d))

# @listr2/prompt-adapter-enquirer 1.0.0-beta.1 (2023-09-19)

### Bug Fixes

* **npm:** add publish config public ([a186982](https://github.com/listr2/listr2/commit/a1869821c94a3b73018a07ba7b721e3523575946))

### Performance Improvements

* **repository:** break in to monorepo ([d830c33](https://github.com/listr2/listr2/commit/d830c338ae8f0ee9e65d4102fc067ffb3e5ac820))
* update linting rules ([1ffb46b](https://github.com/listr2/listr2/commit/1ffb46bf7a62724ee10dc1bd8c5d5f40819945b5))

### BREAKING CHANGES

* **repository:** This commit breaks the repository in to a monorepo.

Projects that use `enquirer` requires to install the complimentary adapter `@listr2/prompt-adapter-enquirer`. Since there was a breaking change with this anyway it should be another hassle to tackle.
Projects that use _Manager_ requires to install the complimentary package `@listr2/manager`.

### Dependencies

* **listr2:** upgraded to 7.0.0-beta.5
