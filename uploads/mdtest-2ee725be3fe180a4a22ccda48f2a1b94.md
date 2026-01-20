# mdTest
---
Role: Backend Software Engineer
Date: Q1 2025
Tags: #nodejs #backend #graphql #performance #reliability
---
### Context & Problem

At Multiplan, we needed to automate the "Platinum" benefit lifecycle by performing daily downgrades for users who no longer met eligibility requirements. The technical challenge was synchronizing this change across a legacy monolith and a new microservice via GraphQL. A massive, synchronous execution posed critical risks: overloading the monolith, connection exhaustion, and data inconsistency (a "zombie" state) if a single timeout error caused the entire job to crash.

### My Actions

- **Engineered a batch processing strategy:** Controlled the pressure on GraphQL APIs, ensuring that automation did not degrade the performance for end-users on the app.
- **Implemented resilient concurrency using `Promise.allSettled`:** Guaranteed that isolated failures for specific users wouldn't interrupt the overall flow, allowing each downgrade operation to conclude independently.
- **Architected an in-memory processing logic:** Based on data analysis showing only 1,000 active users, I chose an in-memory approach for simplicity and speed, avoiding the overhead of complex messaging infrastructure.
- **Integrated observability and CRM flows:** Connected the workflow to Salesforce for automated notifications and Mixpanel for real-time churn tracking.

### Results & Impact

- **100% Operational Success:** The process runs daily with total stability and zero data inconsistency between services.
- **Systemic Resilience:** Eliminated the risk of cascading failures, ensuring external API issues do not stall the entire background job.
- **Business Visibility:** Empowered the product team with accurate, real-time churn data through Mixpanel integration.