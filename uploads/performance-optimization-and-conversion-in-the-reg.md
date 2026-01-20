# Performance Optimization and Conversion in the Registration Flow
---
Role: Frontend Software Engineer
Date: 2025/09
Tags: #react #performance #frontend #optimization #apollo-client
---
### Context & Problem

We identified that the initial load time of the registration pages was extremely slow, directly impacting the conversion rate of new users. Using **React Profiler** and **Lighthouse**, alongside **AWS CloudWatch** log analysis, we discovered that the issue was caused by loading complex components and heavy unoptimized images during the initial render, combined with excessive redundant API requests.

### My Actions

- **Diagnosed rendering bottlenecks:** Used profiling tools to isolate high-cost components and correlated frontend execution times with backend API latency.
- **Implemented Code Splitting and Lazy Loading:** Refactored the core registration components using `React.lazy` and `Suspense`, ensuring only essential code was downloaded during the initial load.
- **Optimized assets and data delivery:** Collaborated with the backend team to implement **WebP** image formats and configured aggressive caching strategies in **Apollo Client** to eliminate redundant requests.
- **Established Pre-fetching techniques:** Configured pre-loading for critical flow pages so that screen transitions felt instantaneous to the user.

### Results & Impact

- **16% reduction in load time:** Significant improvement in content delivery speed (LCP - Largest Contentful Paint).
- **Increased completion rate:** The optimization directly correlated with higher conversion rates and system adoption.
- **Performance Culture:** The project established performance as a continuous process rather than a one-time fix.