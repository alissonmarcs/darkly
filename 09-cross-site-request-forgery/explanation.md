## How does the security vulnerability work?

CSRF (Cross-Site Request Forgery) is an attack where a malicious website tricks an authenticated user into performing unwanted actions on another website. An attacker can execute unauthorized actions on behalf of the victim, such as changing account settings or modifying sensitive data.

## Remediation

CSRF can be prevented by configuring cookies with the SameSite attribute, using CSRF tokens and validating `Origin` headers.

## Links

- [OWASP Cross-Site Request Forgery](https://community.owasp.org/attacks/csrf)
- [CWE-352: Cross-Site Request Forgery](https://cwe.mitre.org/data/definitions/352.html)
