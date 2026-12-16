# Project Retrospective – Sprint 5

**Name:** Gurmandeep Kaur  
**Project:** Travel Planner  
**Team:** Group 5

## 1. When was our team most effective and efficient?

Our team was most effective when we divided responsibilities according to individual features and technical requirements. Using separate Git branches helped us work independently while maintaining a shared codebase.

During Sprint 4, I implemented Prisma database integration and Destination CRUD functionality. During Sprint 5, I implemented backend user management and user-specific destinations using Clerk authentication. Reusing the existing Clerk configuration helped reduce duplicate work.

## 2. When was our team least effective and efficient?

Our team was least effective when changes to one feature affected another team member's functionality. We experienced merge conflicts, dependency installation issues and integration errors.

For example, during Sprint 5, adding authentication to the Destination API affected the Activities feature because it depended on the Destination repository. During Sprint 4, technical difficulties also affected our planned recording.

These situations demonstrated the importance of communicating changes and testing shared dependencies earlier.

## 3. What lessons will I take into future projects?

This project taught me the importance of communication, incremental development, authentication, database management and integration testing.

In future projects, I will:

- Communicate changes to shared APIs before implementing them.
- Make smaller and more meaningful Git commits.
- Test individual features and their dependencies before creating pull requests.
- Review teammates' code and provide constructive feedback.
- Identify integration and security issues earlier.
- Allocate sufficient time for testing and resolving technical problems.

Overall, this project helped me improve my full-stack development, problem-solving, teamwork and version control skills.