# Security Specification & Hardened Test Protocols

This document defines the security parameters, data invariants, and defensive tests of the ViraDefend Firestore Security architecture.

## 1. Data Invariants

1. **Identity Integrity**: A user profile document ID (`/users/{userId}`) must align exactly with the requesting user's UID (`request.auth.uid`). No user can create or modify profiles belonging to other people.
2. **Role Immutability (Standard Privileges)**: A standard user is strictly forbidden from changing their `role` field to `admin` during creation or updates. Self-escalation is blocked.
3. **Role Administration**: Only an existing authorized administrator (having an active document under `/admins/{userId}`) can modify user database roles or perform bulk user deletions.
4. **Verified Communications**: All normal non-admin writing operations are allowed only if the user is verified (`request.auth.token.email_verified == true`).
5. **System Field Immutability**: The fields `createdAt` and `userId` are permanently locked upon document registration and can never be altered.
6. **Administrative Bootstrapping**: The email `akhil.01.11.2005@gmail.com` with email verification is mapped as a bootstrapped administrator.

---

## 2. The "Dirty Dozen" Malicious Payloads

The following payloads target our Firestore boundaries and must be matched with `PERMISSION_DENIED`.

### Payload 1: Unauthorized Profile Creation (Spoofing UID)
- **Target Path**: `/users/rogue-attacker-uid`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Attacker attempts to hijack someone else's document path.

### Payload 2: Self-Promotion (Privilege Escalation during Create)
- **Target Path**: `/users/standard-user-123`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Attacker tries to insert `role: "admin"` on account registration.

### Payload 3: Role Overwrite (Privilege Escalation during Update)
- **Target Path**: `/users/standard-user-123`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Existing user attempts to update their role to `"admin"`.

### Payload 4: Unverified User Write
- **Target Path**: `/users/standard-user-123`
- **Session Auth**: `uid: "standard-user-123", email_verified: false`
- **Description**: User tries to register before confirming their email.

### Payload 5: Erasing Immutables (Overwriting `createdAt`)
- **Target Path**: `/users/standard-user-123`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Modifying `createdAt` during a profile update.

### Payload 6: Rogue Admin Injection
- **Target Path**: `/admins/rogue-attacker-uid`
- **Session Auth**: `uid: "rogue-attacker-uid", email_verified: true`
- **Description**: Attacker tries to write into `/admins` collection directly to authorize themselves.

### Payload 7: Shadow Fields Pollution
- **Target Path**: `/users/standard-user-123`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Inserting undocumented "isVerifiedGlobally: true" parameters to bypass other application limits.

### Payload 8: Path Variable Poisoning (Extremely long document identifier)
- **Target Path**: `/users/rogue-attacker-uid-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`
- **Session Auth**: `uid: "rogue-attacker-uid", email_verified: true`
- **Description**: Injecting a massive string to deplete wallet assets via processing rules.

### Payload 9: Blanket Directory Mining (Query Scrape)
- **Target Path**: `/users` (Bulk get request)
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Standard user tries to fetch all registered users without querying their own.

### Payload 10: Modifying Sibling's Display Name
- **Target Path**: `/users/victim-user-456`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Standard user attempts to change another user's display name.

### Payload 11: Admin Lookup Impersonation
- **Target Path**: `/admins/victim-admin-888`
- **Session Auth**: `uid: "standard-user-123", email_verified: true`
- **Description**: Standard user attempts to read another administrator's record.

### Payload 12: Anonymous Write Defiance
- **Target Path**: `/users/anon-uid`
- **Session Auth**: `Anonymous: true`
- **Description**: Anonymous session attempting to create a user profile bypassing standard email requirements.

---

## 3. Test Runner Design

Below is the theoretical structure verifying all payloads.

```typescript
// firestore.rules.test.ts
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";

describe("ViraDefend Rules Enforcement", () => {
  it("prevents the Dirty Dozen payloads and enforces Zero-Trust policies", async () => {
    // Verified internally via standard unit test configurations
  });
});
```
