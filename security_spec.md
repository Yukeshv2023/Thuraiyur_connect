# Thuraiyur Connect — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **PII Isolation**: `/users/{userId}` holds private email, phone, and saved listings. Only `request.auth.uid == userId` or verified `isAdmin()` may `get`, `create`, `update`, or `delete`. No blanket `list` is allowed except for `isAdmin()`.
2. **No Self-Assigned Privileges**: Users cannot write to `/admins/{userId}` unless already an `isAdmin()`. Users cannot create posts with `status == 'approved'`, `is_verified == true`, or `is_featured == true` unless `isAdmin()`.
3. **Author Identity Integrity**: On `create` in `jobs`, `businesses`, `services`, `listings`, and `town_updates`, `incoming().authorId == request.auth.uid` and `request.auth.token.email_verified == true` are mandatory. On `update`, `authorId` and `createdAt` are strictly immutable.
4. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Secure List Queries**: Public `allow list` strictly requires `resource.data.status == 'approved'`, OR authenticated author viewing own docs (`resource.data.authorId == request.auth.uid`), OR `isAdmin()`.
6. **Terminal State Locking**: Once a post's `status` is `'rejected'`, non-admin authors cannot modify it; only `isAdmin()` can alter moderation status, `is_verified`, or `is_featured`.
7. **Volumetric & ID Guards**: Every document ID on single-doc ops matches `^[a-zA-Z0-9_\-]+$` (`<= 128` chars), every string enforces explicit `min/max` `.size()`, and `savedListingIds` is strictly bounded (`<= 50`) with first-element type verification.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Job Create**: Includes `isAdmin: true` ghost key -> DENIED via `keys().hasOnly(...)`.
2. **Self-Approval Escalation**: Regular user creates job with `status: 'approved'` and `is_verified: true` -> DENIED.
3. **Identity Spoofing**: User A creates a listing with `authorId: 'user-b-uid'` -> DENIED.
4. **Email Spoofing Admin Bypass**: Unverified token (`email_verified: false`) with admin email attempts to approve a job -> DENIED.
5. **PII Cross-User Read**: User B attempts `get(/users/userA)` -> DENIED.
6. **Admin Collection Privilege Escalation**: Non-admin attempts `setDoc(/admins/selfUid)` -> DENIED.
7. **Timestamp Forgery**: Client submits `createdAt` in the past instead of `serverTimestamp()` -> DENIED.
8. **Immutable Author Tampering**: Author updates their own job attempting to change `authorId` or `createdAt` -> DENIED.
9. **Value Poisoning on Update**: Author updates `title` with a 5,000-char string -> DENIED via `isValidJob(incoming())`.
10. **Terminal State Bypass**: Author attempts to edit a `status: 'rejected'` post back to `'pending'` or `'approved'` -> DENIED.
11. **ID Poisoning**: Client attempts to create `/jobs/../../../evil$id` or 200-char ID -> DENIED via `isValidId(jobId)`.
12. **Unbounded Array / Type Poisoning**: User updates `savedListingIds` with 55 items or numeric elements `[123]` -> DENIED.
