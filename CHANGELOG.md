# Changelog

## 1.0.0

### 1.0.6

- Exist

## 2.0.0

- Publish as ESM
- Remove `babel` and prepublish build step
- Replace `chalk` with `yoctocolors`
- Support Node >= 22
- Update to `commander` v14

## 3.0.0

- Remove external dependencies
- Fix date math to be non-negative
- Fix typo for `.npmignore`

### 3.1.0

- Add rainbow effect to message when it is Friday
- Add GitHub action to publish on tag push
- Add tests using Node's test runner
- Add `"exports": null` to `package.json`
- Add subpath imports to `package.json`

### 3.2.0

- Add messages for non-Friday days
- Apply rainbow style to whole message on Fridays
- Deprecate `-r` / `--red` flag
