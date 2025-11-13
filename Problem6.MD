Scoreboard API Module Doc
1. Overview
This module, Scoreboard API Service, is responsible for managing user
score updates and maintaining the live Top 10 scoreboard data.
 It prioritizes security, idempotency, and real-time synchronization.

2. Dependencies
- Authentication Service: JWT
- Primary Database: MySQL
- Real-Time Cache: Redis
- Pub/Sub or Messaging System (Kafka, Socket, RabbitMQ,...) to push notification to FE
 for live update

 3. Key Security Implementation
 - Shared Secret: A cryptographic secret key (e.g., SCORE_UPDATE_SECRET) not exposed to the public
 - Data Signing: The client must generate a signature using HMAC-SHA256 payload contain user_id, score_value, timestamp, action_id
 - Server Verification: Upon receiving a request, the API server will retrieve the trusted user_id from the authentication token

 4. Real-Time Scoreboard Flow
 -Update DB: store in primary database
 - Update Redis: User score is updated in Redis Sorted Set. Redis automatically maintains the sorted order and the size
 - Notify FE; use pub/sub system to notify for FE
 -FE: use Socket consumes this message and pushes the update to all active scoreboard clients with realtime