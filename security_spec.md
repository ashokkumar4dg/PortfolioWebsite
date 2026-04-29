# Security Specification: Ashok Kumar Portfolio

## 1. Data Invariants
- A project must have a title, description, and status (beginner/intermediate).
- Only the authenticated owner (Ashok Kumar) can write to the database (Projects, Education, Experience, Personal Info).
- Public can only read high-level portfolio data.
- Reviews/Comments can be submitted by visitors but must be moderated or marked as 'pending'.

## 2. The "Dirty Dozen" Payloads (Denial Tests)
1. **Unauthorized Update**: Attempt to change 'Personal Info' without auth.
2. **Identity Spoofing**: Attempt to set 'ownerId' to another UID on project creation.
3. **Invalid Progress**: Setting language progress to > 100% or < 0%.
4. **Large Payload**: Injecting a 2MB string into a project description.
5. **Id Poisoning**: Using a 500-character string as a document ID.
6. **Schema Break**: Adding a 'role' field to a project document.
7. **Cross-User Edit**: User B trying to delete User A's project.
8. **Malicious Link**: Injecting `javascript:...` code into a social link field.
9. **Fake Verification**: Setting `isVerified: true` on a review without admin rights.
10. **Orphaned Write**: Adding a review to a project that doesn't exist.
11. **Spamming**: Sending 100 reviews in 1 second (Rate limiting intent).
12. **Field Deletion**: Attempting to delete required fields like `name` from Personal Info.

## 3. Test Runner (Draft intent)
The `firestore.rules.test.ts` will verify these payloads return `PERMISSION_DENIED`.
