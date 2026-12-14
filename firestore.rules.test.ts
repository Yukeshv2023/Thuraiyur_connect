/**
 * Phase 0 TDD Specification: Dirty Dozen Adversarial Payloads for Thuraiyur Connect
 * Documents the 12 security assertions enforced by firestore.rules.
 */

export interface AdversarialPayloadCase {
  id: number;
  name: string;
  collection: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  expected: 'PERMISSION_DENIED';
  rationale: string;
  payload: Record<string, unknown>;
}

export const DIRTY_DOZEN_PAYLOADS: AdversarialPayloadCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Job Create',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Rejected by keys().hasOnly() in isValidJob().',
    payload: { title: 'Sales Exec', isAdmin: true, status: 'pending' },
  },
  {
    id: 2,
    name: 'Self-Approval & Verification Escalation',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Non-admin create requires status == pending, is_verified == false, is_featured == false.',
    payload: { title: 'Driver', status: 'approved', is_verified: true, is_featured: true },
  },
  {
    id: 3,
    name: 'Author Identity Spoofing',
    collection: 'listings',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Create mandates incoming().authorId == request.auth.uid.',
    payload: { listingType: 'marketplace', authorId: 'victim_uid_999' },
  },
  {
    id: 4,
    name: 'Unverified Email Admin Spoofing',
    collection: 'jobs',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'isBootstrappedAdmin() mandates request.auth.token.email_verified == true.',
    payload: { status: 'approved', _auth: { email: 'yukeshdinesh54321@gmail.com', email_verified: false } },
  },
  {
    id: 5,
    name: 'Cross-User PII Read',
    collection: 'users',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    rationale: 'PII isolation restricts /users/{uid} reads to isOwner(userId) || isAdmin().',
    payload: { targetUserId: 'another_resident_uid' },
  },
  {
    id: 6,
    name: 'Self-Promotion to Admins Collection',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Only an existing isAdmin() may create records in /admins/{uid}.',
    payload: { uid: 'attacker_uid', email: 'attacker@example.com' },
  },
  {
    id: 7,
    name: 'Client Timestamp Forgery',
    collection: 'businesses',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'Temporal integrity requires createdAt == request.time && updatedAt == request.time.',
    payload: { name: 'Fake Mart', createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 8,
    name: 'Immutable Author Tampering on Update',
    collection: 'services',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'Update enforces incoming().authorId == existing().authorId and affectedKeys().hasOnly().',
    payload: { authorId: 'other_uid', updatedAt: 'serverTimestamp' },
  },
  {
    id: 9,
    name: 'Value Poisoning on Whitelisted Update Field',
    collection: 'jobs',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidJob(incoming()) wraps the entire update block and enforces title.size() <= 120.',
    payload: { title: 'X'.repeat(5000) },
  },
  {
    id: 10,
    name: 'Terminal Rejected State Bypass',
    collection: 'listings',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'Author edits are blocked when existing().status == rejected.',
    payload: { title: 'Edited Rejected Listing', status: 'pending' },
  },
  {
    id: 11,
    name: 'Document ID Poisoning',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidId() enforces <= 128 chars and ^[a-zA-Z0-9_\\-]+$.',
    payload: { docId: 'bad$id/../../../overflow' + 'a'.repeat(150) },
  },
  {
    id: 12,
    name: 'Unbounded / Type-Poisoned Saved Listings Array',
    collection: 'users',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    rationale: 'isValidUserProfile enforces savedListingIds.size() <= 50 and string type check.',
    payload: { savedListingIds: Array.from({ length: 55 }, (_, i) => i) },
  },
];
