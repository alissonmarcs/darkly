## How does the security vulnerability work?

Any user can change password of some account it not own.

In the password change flow, in addition of new password, its necessary send an specific token.

This token is supossed to be read only by accont owner, but any can discover it, the token are just md5(email).

## Remediation

- token must be acessible only by account onwer.
- token must be OTP (one time password).

## Links

[CWE-620: Unverified Password Change](https://cwe.mitre.org/data/definitions/620.html)
<br>
[CWE-640: Weak Password Recovery Mechanism for Forgotten Password](https://cwe.mitre.org/data/definitions/640.html)