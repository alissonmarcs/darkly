## How does the security vulnerability work?

Path traversal is a vulnerability where user input can reach the API's filesystem, letting someone read arbitrary files. This is dangerous because an attacker can exfiltrate sensible application files, like a .env, or even Linux password store, /etc/passwd.

## Remediation

The server must not pass user-supplied input to the filesystem API. It should validate the input, validate the name of the file against an allowlist, append it to the base directory to make a canonical path and check that the canonical path starts with the expected base directory.

## Links

[OWASP Path Traversal](https://community.owasp.org/attacks/Path_Traversal)
[CWE-35: Path Traversal](https://cwe.mitre.org/data/definitions/35.html)
