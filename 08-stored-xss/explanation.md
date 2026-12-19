## How does the security vulnerability work?

Stored XSS occurs when malicious scripts are stored in an application and executed in users browsers when they access the affected content, potentially exposing sensitive data or performing unauthorized actions.

## Remediation

It can be prevented by correctly encoding user-generated content before rendering it and sanitizing HTML input. Also, implementing a restrictive Content Security Policy (CSP) should serve as an additional layer of protection.

## Links

- [OWASP Cross Site Scripting](https://community.owasp.org/attacks/xss/)
- [CWE-79: Improper Neutralization of Input During Web Page Generation](https://cwe.mitre.org/data/definitions/79.html)
