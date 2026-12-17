# Change log

## 9.1.3

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `26.15.0` to `26.15.1`.
  Addressed in [#1700](https://github.com/cypress-io/cypress-docker-images/pull/1700).

## 9.1.2

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `26.14.0` to `26.15.0`.
  Addresses [#1686](https://github.com/cypress-io/cypress-docker-images/issues/1686).

## 9.1.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `26.13.1` to `26.14.0`.
  Addressed in [#1678](https://github.com/cypress-io/cypress-docker-images/pull/1678).

## 9.1.0

- Updated Debian `BASE_IMAGE` from `debian:13.7-slim` to `debian:13.8-slim`
  using [Debian 13.8 (trixie)](https://www.debian.org/releases/trixie/).
  Addresses [#1670](https://github.com/cypress-io/cypress-docker-images/issues/1670).

## 9.0.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `26.13.0` to `26.13.1`.
  Addressed in [#1656](https://github.com/cypress-io/cypress-docker-images/pull/1656).

## 9.0.0

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.22.1` (`Krypton` - Maintenance LTS)
  to `26.13.0` (`Lithium` - Active LTS) -
  see [Blog v26.13.0](https://nodejs.org/en/blog/release/v26.13.0).
  Addresses [#1620](https://github.com/cypress-io/cypress-docker-images/issues/1620).

## 8.6.2

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.22.0` to `24.22.1`.
  Addressed in [#1625](https://github.com/cypress-io/cypress-docker-images/pull/1625).

## 8.6.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.21.0` to `24.22.0`.
  Addressed in [#1619](https://github.com/cypress-io/cypress-docker-images/pull/1619).

## 8.6.0

- Updated Debian `BASE_IMAGE` from `debian:13.6-slim` to `debian:13.7-slim`
  using [Debian 13.7 (trixie)](https://www.debian.org/releases/trixie/).
  Addresses [#1590](https://github.com/cypress-io/cypress-docker-images/issues/1590).

## 8.5.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.20.0` to `24.21.0`.
  Addresses [#1587](https://github.com/cypress-io/cypress-docker-images/issues/1587).

## 8.5.0

- Add factory support for Chrome for Testing `arm64` with versions `153` and above.
  Addresses [#1555](https://github.com/cypress-io/cypress-docker-images/issues/1555).

## 8.4.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.19.0` to `24.20.0`.
  Addressed in [#1574](https://github.com/cypress-io/cypress-docker-images/pull/1574).

## 8.4.0

- Add factory support for Chrome `arm64` with versions `151` and above.
  Addresses [#1188](https://github.com/cypress-io/cypress-docker-images/issues/1188).

## 8.3.2

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.18.1` to `24.19.0`.
  Addressed in [#1549](https://github.com/cypress-io/cypress-docker-images/pull/1549).

## 8.3.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.18.0` to `24.18.1`.
  Addressed in [#1548](https://github.com/cypress-io/cypress-docker-images/pull/1548).

## 8.3.0

- Updated Debian `BASE_IMAGE` from `debian:13.5-slim` to `debian:13.6-slim`
  using [Debian 13.6 (trixie)](https://www.debian.org/releases/trixie/).
  Addresses [#1540](https://github.com/cypress-io/cypress-docker-images/issues/1540).

## 8.2.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.17.0` to `24.18.0`.
  Addresses [#1536](https://github.com/cypress-io/cypress-docker-images/issues/1536).

## 8.2.0

- Modified Cypress install script to use separate `cypress install`, instead of implicit `postinstall` script to install Cypress binary.
  Avoids `npm warn allow-scripts` warnings in npm>=11.16.0.
  Addresses [#1523](https://github.com/cypress-io/cypress-docker-images/issues/1523).

## 8.1.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.16.0` to `24.17.0`.
  Addressed in [#1529](https://github.com/cypress-io/cypress-docker-images/pull/1529).

## 8.1.0

- Updated Debian `BASE_IMAGE` from `debian:13.4-slim` to `debian:13.5-slim`
  using [Debian 13.5 (trixie)](https://www.debian.org/releases/trixie/).
  Addresses [#1510](https://github.com/cypress-io/cypress-docker-images/issues/1510).
- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.15.0` to `24.16.0`.
  Addresses [#1511](https://github.com/cypress-io/cypress-docker-images/issues/1511).

## 8.0.2

- Modified Cypress installation script to pin installation to `typescript@6` instead of `typescript@latest`. Addresses [#1491](https://github.com/cypress-io/cypress-docker-images/issues/1491).

## 8.0.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.14.1` to `24.15.0`. Addressed in [#1501](https://github.com/cypress-io/cypress-docker-images/pull/1501).

## 8.0.0

- `YARN_VERSION` is disallowed when `NODE_VERSION` is set to `>=26`. Addresses [#1495](https://github.com/cypress-io/cypress-docker-images/issues/1495).

## 7.4.0

- Yarn v1 Classic was [frozen](https://github.com/yarnpkg/yarn) in January 2020 with no further support or plans for new releases.
  Use of the parameter `YARN_VERSION` to include Yarn v1 Classic in custom Docker images
  is deprecated and support will be removed in a future [cypress/factory](../factory/README.md) major release.
  Addressed in [#1490](https://github.com/cypress-io/cypress-docker-images/pull/1490).

## 7.3.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.14.0` to `24.14.1`. Addressed in [#1486](https://github.com/cypress-io/cypress-docker-images/pull/1486).

## 7.3.0

- Updated Debian `BASE_IMAGE` from `debian:13.3-slim` to `debian:13.4-slim` using [Debian 13.4 (trixie)](https://www.debian.org/releases/trixie/). Addressed in [#1483](https://github.com/cypress-io/cypress-docker-images/pull/1483).

## 7.2.4

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.13.1` to `24.14.0`. Addressed in [#1476](https://github.com/cypress-io/cypress-docker-images/pull/1476).

## 7.2.3

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.13.0` to `24.13.1`. Addressed in [#1473](https://github.com/cypress-io/cypress-docker-images/pull/1473).

## 7.2.2

- Updated Yarn v1 Classic PGP signing key retrieval to avoid failure. Addresses [#1469](https://github.com/cypress-io/cypress-docker-images/issues/1469).

## 7.2.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.12.0` to `24.13.0`. Addressed in [#1463](https://github.com/cypress-io/cypress-docker-images/pull/1463).

## 7.2.0

- Updated Debian `BASE_IMAGE` from `debian:13.2-slim` to `debian:13.3-slim` using [Debian 13.3 (trixie)](https://www.debian.org/releases/trixie/). Addressed in [#1462](https://github.com/cypress-io/cypress-docker-images/pull/1462).

## 7.1.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.11.1` to `24.12.0`. Addressed in [#1457](https://github.com/cypress-io/cypress-docker-images/pull/1457).

## 7.1.0

- Updated Debian `BASE_IMAGE` from `debian:13.1-slim` to `debian:13.2-slim` using [Debian 13.2 (trixie)](https://www.debian.org/releases/trixie/). Addressed in [#1452](https://github.com/cypress-io/cypress-docker-images/pull/1452).

## 7.0.3

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `24.11.0` to `24.11.1`. Addressed in [#1451](https://github.com/cypress-io/cypress-docker-images/pull/1451).

## 7.0.2

- Fixed Geckodriver installation script logic for Geckodriver versions > `0.99.x`. Addresses [#1444](https://github.com/cypress-io/cypress-docker-images/issues/1444).

## 7.0.1

- Fixed Firefox installation script logic for Firefox versions > `999.x`. Addresses [#1443](https://github.com/cypress-io/cypress-docker-images/issues/1443).

## 7.0.0

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `22.21.0` (`Jod` - Maintenance LTS) to `24.11.0` (`Krypton` - Active LTS) - see [Blog v24.11.0](https://nodejs.org/en/blog/release/v24.11.0). Addressed in [#1439](https://github.com/cypress-io/cypress-docker-images/pull/1439).

## 6.1.2

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `22.20.0` to `22.21.0`. Addressed in [#1437](https://github.com/cypress-io/cypress-docker-images/pull/1437).

## 6.1.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `22.19.0` to `22.20.0`. Addressed in [#1425](https://github.com/cypress-io/cypress-docker-images/pull/1425).

## 6.1.0

- Updated Debian `BASE_IMAGE` from `debian:13.0-slim` to `debian:13.1-slim` using [Debian 13.1 (trixie)](https://www.debian.org/releases/trixie/). Addresses [#1412](https://github.com/cypress-io/cypress-docker-images/issues/1412).

## 6.0.2

- When installing Microsoft Edge, use only `/etc/apt/sources.list.d/microsoft-edge.list` to resolve a multiple configuration warning from Debian package management. Addresses [#1404](https://github.com/cypress-io/cypress-docker-images/issues/1404).

## 6.0.1

- Updated `FACTORY_DEFAULT_NODE_VERSION` from `22.18.0` to `22.19.0`. Addressed in [#1408](https://github.com/cypress-io/cypress-docker-images/pull/1408).

## 6.0.0

- Updated Debian base image from `debian:12.11-slim` to `debian:13.0-slim` using [Debian 13.0 (trixie)](https://www.debian.org/releases/trixie/). Addressed in [#1396](https://github.com/cypress-io/cypress-docker-images/pull/1396).

## 5.12.1

- Updated default node version from `22.17.1` to `22.18.0`. Addressed in [#1394](https://github.com/cypress-io/cypress-docker-images/pull/1394).

## 5.12.0

- Import all PGP keys for Node.js from `pgp` keyring in https://github.com/nodejs/release-keys repo. Addressed in [#1388](https://github.com/cypress-io/cypress-docker-images/pull/1388).

## 5.11.6

- Failed installs of Cypress no longer get cached as a docker layer. Addressed in [#1390](https://github.com/cypress-io/cypress-docker-images/pull/1390).

## 5.11.5

- When importing PGP keys for Node.js, allow individual key imports to fail. Log an error and continue to build. Resolves an issue when there is a network connectivity problem to the fallback keyserver keyserver.ubuntu.com. Addressed in [#1385](https://github.com/cypress-io/cypress-docker-images/pull/1385).

## 5.11.4

- Updated default node version from `22.17.0` to `22.17.1`. Addressed in [#1384](https://github.com/cypress-io/cypress-docker-images/pull/1384).

## 5.11.3

- Implement PGP key import checks for Node.js and restore the keyserver order to use hkps://keys.openpgp.org first with fallback to keyserver.ubuntu.com. Addressed in [#1380](https://github.com/cypress-io/cypress-docker-images/pull/1380).

## 5.11.2

- Load PGP keys for Node.js from keyserver.ubuntu.com with fallback to hkps://keys.openpgp.org, reversing the previous order. Addresses [#1375](https://github.com/cypress-io/cypress-docker-images/issues/1375) and [#1376](https://github.com/cypress-io/cypress-docker-images/issues/1376).

## 5.11.1

- Updated default node version from `22.16.0` to `22.17.0`. Addressed in [#1374](https://github.com/cypress-io/cypress-docker-images/pull/1374).

## 5.11.0

- Added ability to install Google [Chrome for Testing](https://developer.chrome.com/blog/chrome-for-testing/) with `CHROME_FOR_TESTING_VERSION`. Addresses [#1367](https://github.com/cypress-io/cypress-docker-images/issues/1367).

## 5.10.0

- Updated Debian base image to `debian:12.11-slim` using [Debian 12.11](https://www.debian.org/News/2025/20250517), released on May 17, 2025. Addresses [#1352](https://github.com/cypress-io/cypress-docker-images/issues/1352).

## 5.9.0

- Added ability to install geckodriver with `GECKODRIVER_VERSION`. Addresses [#1351](https://github.com/cypress-io/cypress-docker-images/issues/1351).

## 5.8.4

- Updated default node version from `22.15.1` to `22.16.0`. Addressed in [#1358](https://github.com/cypress-io/cypress-docker-images/pull/1358).

## 5.8.3

- Updated default node version from `22.15.0` to `22.15.1`. Addressed in [#1350](https://github.com/cypress-io/cypress-docker-images/pull/1350).

## 5.8.2

- Updated browsers to latest versions. Addressed in [#1349](https://github.com/cypress-io/cypress-docker-images/pull/1349).

## 5.8.1

- Updated default node version from `22.14.0` to `22.15.0`. Addressed in [#1335](https://github.com/cypress-io/cypress-docker-images/pull/1335).

## 5.8.0

- Updated Debian base to `debian:12.10-slim` using [Debian 12.10](https://www.debian.org/News/2025/20250315), released on Mar 15, 2025. Addresses [#1324](https://github.com/cypress-io/cypress-docker-images/issues/1324).

## 5.7.0

- Show user-friendly error message if Yarn Modern (`YARN_VERSION>=2`) specified for factory build. Addresses [#1317](https://github.com/cypress-io/cypress-docker-images/issues/1317).

## 5.6.0

- Change image manifest to [Provenance attestations](https://docs.docker.com/build/metadata/attestations/slsa-provenance/) for compatibility with [Open Container Initiative](https://github.com/opencontainers) [OCI image spec](https://github.com/opencontainers/image-spec/blob/main/spec.md). Addresses [#1316](https://github.com/cypress-io/cypress-docker-images/issues/1316).

## 5.5.0

- Add factory support for Firefox `arm64` with versions `136.0` and above. Addresses [#1306](https://github.com/cypress-io/cypress-docker-images/issues/1306).

## 5.4.0

- Add support for HTTP_PROXY when building a `cypress/factory` based image. Addressed in [#1276](https://github.com/cypress-io/cypress-docker-images/pull/1276).

## 5.3.1

- Updated default node version from `22.13.1` to `22.14.0`. Addressed in [#1299](https://github.com/cypress-io/cypress-docker-images/pull/1299).

## 5.3.0

- Additionally support Firefox 135.0 and above with download file extension `xz` instead of `bz2`. (See [Firefox 135.0 release notes](https://www.mozilla.org/en-US/firefox/135.0/releasenotes/) and [Announcing Faster, Lighter Firefox Downloads for Linux with .tar.xz Packaging!](https://blog.nightly.mozilla.org/2024/11/28/announcing-faster-lighter-firefox-downloads-for-linux-with-tar-xz-packaging/)). Addresses [#1294](https://github.com/cypress-io/cypress-docker-images/issues/1294).

## 5.2.1

- Updated default node version from `22.13.0` to `22.13.1`. Addressed in [#1288](https://github.com/cypress-io/cypress-docker-images/pull/1288).

## 5.2.0

- Updated Debian base to `debian:12.9-slim` using [Debian 12.9](https://www.debian.org/News/2025/20250111), released on Jan 11, 2025. Addresses [#1282](https://github.com/cypress-io/cypress-docker-images/issues/1282).

## 5.1.2

- Updated default node version from `22.12.0` to `22.13.0`. Addressed in [#1277](https://github.com/cypress-io/cypress-docker-images/pull/1277).

## 5.1.1

- Updated default node version from `22.11.0` to `22.12.0`. Addressed in [#1260](https://github.com/cypress-io/cypress-docker-images/pull/1260).

## 5.1.0

- Updated Debian base to `debian:12.8-slim` using [Debian 12.8](https://www.debian.org/News/2024/20241109), released on Nov 9, 2024. Addresses [#1252](https://github.com/cypress-io/cypress-docker-images/issues/1252).

## 5.0.0

- Updated default node version from `20.18.0` (`Iron` - Maintenance LTS) to `22.11.0` (`Jod` - Active LTS) - see [Blog v22.11.0](https://nodejs.org/en/blog/release/v22.11.0). Addresses [#1239](https://github.com/cypress-io/cypress-docker-images/issues/1239).

## 4.3.0

- Add the [Node.js release key](https://github.com/nodejs/node/blob/main/README.md#release-keys) for Antoine du Hamel duhamelantoine1995@gmail.com `C0D6248439F1D5604AAFFB4021D900FFDB233756`. Addresses [#1234](https://github.com/cypress-io/cypress-docker-images/issues/1234).

## 4.2.2

- Updated default node version from `20.17.0` to `20.18.0`. Addresses [#1217](https://github.com/cypress-io/cypress-docker-images/issues/1217) for `cypress/base`, `cypress/browsers` and `cypress/included`.

## 4.2.1

- Rebuilt factory with latest Debian `12.x` fixes. This removes the [CVE-2024-32002](https://nvd.nist.gov/vuln/detail/CVE-2024-32002), [CVE-2024-45490](https://nvd.nist.gov/vuln/detail/CVE-2024-45490), [CVE-2024-45491](https://nvd.nist.gov/vuln/detail/CVE-2024-45491) and [CVE-2024-45492](https://nvd.nist.gov/vuln/detail/CVE-2024-45492) vulnerabilities being reported in security scans. Addresses [#1217](https://github.com/cypress-io/cypress-docker-images/issues/1217) for `cypress/factory`.

## 4.2.0

- Updated Debian base to `debian:12.7-slim` using [Debian 12.7](https://www.debian.org/News/2024/20240831), released on Aug 31, 2024. Addresses [#1207](https://github.com/cypress-io/cypress-docker-images/issues/1207)

## 4.1.1

- Updated default node version from `20.16.0` to `20.17.0`. Addressed in [#1201](https://github.com/cypress-io/cypress-docker-images/pull/1201)

## 4.1.0

- Adds [zstd](https://packages.debian.org/stable/utils/zstd) (fast lossless compression algorithm -- CLI tool) to images. Addresses [#584](https://github.com/cypress-io/cypress-docker-images/issues/584)

## 4.0.6

- Reinstates empty directory structure `/usr/share/man` which was previously removed as part of factory build process. Addresses [#1184](https://github.com/cypress-io/cypress-docker-images/issues/1184)

## 4.0.5

- Updated default node version from `20.15.1` to `20.16.0`. Addressed in [#1182](https://github.com/cypress-io/cypress-docker-images/pull/1182)

## 4.0.4

- Updated default node version from `20.14.0` to `20.15.1`. Addresses [#1153](https://github.com/cypress-io/cypress-docker-images/issues/1153)

## 4.0.3

- Updated Debian base to `debian:12.6-slim` using [Debian 12.6](https://www.debian.org/News/2024/20240629), released June 29th, 2024. Addresses [#1137](https://github.com/cypress-io/cypress-docker-images/issues/1137)

## 4.0.2

- Updated default node version from `20.13.1` to `20.14.0`. Addressed in [#1097](https://github.com/cypress-io/cypress-docker-images/pull/1097)

## 4.0.1

- Removed obsolete environment variable `npm_config_unsafe_perm`, not used or needed in npm `v7` and later. Addressed in [#1078](https://github.com/cypress-io/cypress-docker-images/pull/1078)

## 4.0.0

- Updated Debian base image to `debian:12-slim` (codename `bookworm`). Addressed in [#1057](https://github.com/cypress-io/cypress-docker-images/pull/1057)

## 3.5.7

- Updated Yarn (v1 Classic) version from `1.22.19` to `1.22.22`. Addressed in [#1071](https://github.com/cypress-io/cypress-docker-images/pull/1071)

## 3.5.6

- Updated default node version from `20.13.0` to `20.13.1`. Addressed in [#1059](https://github.com/cypress-io/cypress-docker-images/pull/1059)

## 3.5.5

- Updated default node version from `20.12.2` to `20.13.0`. Addressed in [#1045](https://github.com/cypress-io/cypress-docker-images/pull/1045)

## 3.5.4

- Updated default node version from `20.12.0` to `20.12.2`. Addressed in [#1032](https://github.com/cypress-io/cypress-docker-images/pull/1032)

## 3.5.3

- Updated default node version from `20.11.1` to `20.12.0`. Addressed in [#1029](https://github.com/cypress-io/cypress-docker-images/pull/1029)

## 3.5.2

- Updated default node version from `20.11.0` to `20.11.1`. Addressed in [#1025](https://github.com/cypress-io/cypress-docker-images/pull/1025)

## 3.5.1

- Added `unzip` to factory. Addressed in [#1015](https://github.com/cypress-io/cypress-docker-images/pull/1015)

## 3.5.0

- Updated default node version from `20.10.0` to `20.11.0`. Addressed in [#1012](https://github.com/cypress-io/cypress-docker-images/pull/1012)

## 3.4.0

- Updated default node version from `20.9.0` to `20.10.0`. Addressed in [#999](https://github.com/cypress-io/cypress-docker-images/pull/999)

## 3.3.0

- **Fixed:** Issue with temporary file cleanup due to extra character in temp Debian package file path. Addressed in [#998](https://github.com/cypress-io/cypress-docker-images/pull/998)

## 3.2.0

- Updated default node version from `20.8.1` to `20.9.0`. Addressed in [#987](https://github.com/cypress-io/cypress-docker-images/pull/987)
- Updated default node version from `20.6.1` to `20.8.1`. Addressed in [#951](https://github.com/cypress-io/cypress-docker-images/pull/951)

## 3.1.0

- Updated default node version from `20.5.0` to `20.6.1`. Addressed in [#936](https://github.com/cypress-io/cypress-docker-images/pull/936)

## 3.0.0

- Updated default node version from `18.16.1` to `20.5.0`. Addressed in [#920](https://github.com/cypress-io/cypress-docker-images/pull/920)

- Added `openssl` and `ca-certificates` to factory. Addressed in [#920](https://github.com/cypress-io/cypress-docker-images/pull/920)

## 2.4.0

- Updated default node version from `18.16.0` to `18.16.1`. Addressed in [#906](https://github.com/cypress-io/cypress-docker-images/pull/906)

## 2.3.0

- Updated default node version from `18.15.0` to `18.16.0`. Addressed in [#881](https://github.com/cypress-io/cypress-docker-images/pull/881)

## 2.2.0

- Install ssh client to enable git cloning via ssh without falling back to CI's native git client. Addressed in [#880](https://github.com/cypress-io/cypress-docker-images/pull/880)

## 2.1.0

- Updated default node version from `18.14.1` to `18.15.0`. Addressed in [#866](https://github.com/cypress-io/cypress-docker-images/pull/866)

## 2.0.3

- Updated browser install scripts to explicitly check for supported platforms instead of subset of unsupported platforms. Addressed in [#875](https://github.com/cypress-io/cypress-docker-images/pull/875)

## 2.0.2

- Git was accidentally removed. Addressed in [#874](https://github.com/cypress-io/cypress-docker-images/pull/874)

## 2.0.1

- Removed the curl dependency to remove critical vulnerability. Addressed in [#855](https://github.com/cypress-io/cypress-docker-images/pull/855)

## 2.0.0

- Updated default node version from `16.18.1` to `18.14.1`. Addressed in [#843](https://github.com/cypress-io/cypress-docker-images/pull/843)

## 1.0.4

- Loosened file permissions to allow non root users to create files in the Cypress cache. Fixed in [#839](https://github.com/cypress-io/cypress-docker-images/pull/839)

## 1.0.3

- Added the curl dependency to the finished image. Addressed in [#834](https://github.com/cypress-io/cypress-docker-images/pull/834)

## 1.0.2

- Fixed issue where the `ps` command was not included in the image. Fixed in [#819](https://github.com/cypress-io/cypress-docker-images/pull/819)

## 1.0.1

- Fixed issue where setting the `NODE_VERSION` arg value in the dockerfile would not override the default node version. Fixed in [#818](https://github.com/cypress-io/cypress-docker-images/pull/818)

## 1.0.0

- Initial Release of [cypress/factory](https://hub.docker.com/r/cypress/factory)
