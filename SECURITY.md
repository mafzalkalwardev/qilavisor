# Security policy

## Reporting

Use GitHub private vulnerability reporting on this repository.
Do not open a public issue for a security report.
Do not include exploit details, credentials, or live customer data.

For upstream QEMU security issues, also follow [QEMU’s process](https://www.qemu.org/docs/master/about/security-process.html).

## Supported versions

| Version | Supported |
| --- | --- |
| 0.1.x | yes |

## Secrets

Runtime secrets belong in the host environment. This repo does not ship application `.env` keys for the hypervisor.