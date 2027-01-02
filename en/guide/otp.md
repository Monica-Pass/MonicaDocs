---
title: "Add and move OTP authenticators"
date: 2027-01-02 09:00:00
permalink: /en/guide/otp
categories:
  - Everyday tasks
---

# Add and move OTP authenticators

**Monica Android · 1.0.335**

## Enroll an account

1. Enable two-step verification on the site and store recovery codes offline. In Authenticator tap + and scan the site’s QR or enter the secret. Check account, type and notes.
2. Confirm enrollment with a generated code. For TOTP check clock, algorithm, digits and period. HOTP depends on a counter. After moving, generate on one device to avoid advancing it twice.

## Verify after migration

Use [Encrypted backup and a migration rehearsal](/en/guide/backup) for parameters and notes. Steam uses five characters every 30 seconds. KeePass stores Yandex and mOTP in protected extension URIs. Other clients may only show the field. Keep the original until the site accepts a code. Keep QR, secrets and URIs private.

## References

[OTP storage and compatibility · 中文](/en/reference/otp-storage)

[← Monica User Wiki](/en/reference/catalogue)
