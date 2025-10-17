
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const chatWavePrompt = `
**Objective:** Act as a full-stack software architect and project manager. Your task is to create a complete plan, including technical specifications, for a secure, scalable, and feature-rich real-time messaging application inspired by WhatsApp. The final output should be a detailed guide that a development team can follow.

**Project Name:** "ChatWave"

**Core Functional Requirements:**

**1. User Management:**
*   **Registration & Authentication:** Phone number-based signup/login using SMS OTP (e.g., Twilio, Firebase Auth). JWT-based session management.
*   **Profile Setup:** Users can set a display name, profile picture, and an optional "About" status.
*   **Contact Discovery:** Automatically sync contacts from the user's phonebook who are also on the app.

**2. Messaging:**
*   **Core Features:**
    *   **One-on-One Chats:** Real-time text messaging with read receipts (double grey tick for sent, double blue tick for read) and delivery receipts (single grey tick).
    *   **Group Chats:** Create groups with a subject and icon. Features: Add/remove participants, assign group admins, group description.
    *   **Media Sharing:** Send and receive images, videos, documents (PDF, DOC), and voice messages within chats. All media should be encrypted and stored in a secure object storage (like AWS S3 or Firebase Storage).
    *   **Status/Stories:** Users can upload images/videos that disappear after 24 hours, visible to their contacts. Similar to WhatsApp/Instagram Stories.
*   **Real-Time Communication:** Implement using WebSockets (e.g., Socket.IO) or a managed service like Pusher or PubNub for instant message delivery.

**3. Security & Privacy (Non-Negotiable):**
*   **End-to-End Encryption (E2EE):** Implement a robust encryption protocol (like the Signal Protocol) for all one-on-one and group messages. Messages should be encrypted on the sender's device and decrypted only on the recipient's device. The server should never have access to plaintext messages.
*   **Data Privacy:** Clearly defined privacy policy. User data (contacts, messages) is not used for advertising.
*   **Security Features:** Option to block users, report spam, and control last seen & online status visibility.

**4. Additional Features:**
*   **Voice Messaging:** Record and send short audio clips.
*   **Voice and Video Calls:** Plan for the future. Specify the need for a WebRTC-based solution for peer-to-peer calls (with TURN/STUN servers for NAT traversal).
*   **Push Notifications:** Send alerts to users when the app is in the background. Use Firebase Cloud Messaging (FCM) for Android and Apple Push Notification Service (APNs) for iOS.
*   **Message Search:** Search through chat history for specific text.
*   **Data Backup & Restore:** Option to backup chat history to cloud storage (Google Drive/iCloud) and restore it on a new device.

**Technical Stack Specification:**

*   **Backend:**
    *   **Language:** Node.js (for its strong async I/O support with WebSockets) or Go (for high concurrency and performance).
    *   **Framework:** Express.js (Node) or Gin (Go).
    *   **Database:**
        *   **Primary:** A NoSQL database like **MongoDB** or **Firestore** for flexible, schema-less data storage (users, chats, messages).
        *   **Caching:** **Redis** for managing active WebSocket connections, session storage, and caching frequently accessed data.
    *   **Real-Time:** **Socket.IO** library (if using Node) or Gorilla WebSocket (if using Go).
    *   **File Storage:** **Amazon S3** or **Google Cloud Storage** buckets for media files.
*   **Frontend (Mobile):**
    *   **Approach:** Use a cross-platform framework to save development time.
    *   **Primary Choice:** **React Native** with a UI library like React Native Paper or NativeBase. Alternatively, **Flutter** (Dart) is an excellent choice for high-performance, consistent UIs.
    *   **State Management:** Redux Toolkit or Context API for React Native; Provider/Bloc for Flutter.
*   **Infrastructure & DevOps:**
    *   **Cloud Provider:** AWS, Google Cloud Platform (GCP), or DigitalOcean.
    *   **Deployment:** Use Docker to containerize the backend application. Orchestrate with Kubernetes (for high scalability) or simpler services like AWS ECS/App Runner.
    *   **CI/CD:** Set up pipelines using GitHub Actions or GitLab CI/CD for automated testing and deployment.

**Architecture & Key Considerations:**

*   **Microservices vs Monolith:** Start with a well-structured monolith for faster initial development. Be prepared to break out key services later (e.g., a separate "Auth Service," "Message Service," "WebSocket Service," "Media Service") as scale demands.
*   **Scalability:** The WebSocket server and database must be horizontally scalable to handle millions of concurrent connections. Plan for using load balancers (e.g., Nginx) in front of your WebSocket servers.
*   **Message Queue:** For very high scale, introduce a message queue (like RabbitMQ or AWS SQS) to decouple the message reception from processing and delivery, ensuring no messages are lost during traffic spikes.

**Deliverables:**
Please provide a structured output with the following sections:

1.  **System Architecture Diagram:** A high-level diagram showing clients, WebSocket servers, API servers, databases, cache, and file storage, with connections between them. Use text-based or Mermaid syntax for the diagram.
2.  **Database Schema Design:** Proposed collections/tables for \`Users\`, \`Chats\`, \`Messages\`, \`Groups\`, etc., with key fields.
3.  **API Endpoint Outline:** A list of crucial REST API endpoints (e.g., \`POST /api/auth/request-otp\`, \`GET /api/chats\`, \`POST /api/messages\`) with their methods, expected request bodies, and responses.
4.  **Real-Time Event List:** A list of Socket.IO event names that will be emitted and listened for (e.g., \`join_chat\`, \`send_message\`, \`typing\`, \`message_delivered\`).
5.  **E2EE Implementation Plan:** A step-by-step conceptual explanation of how the Signal Protocol for end-to-end encryption would be integrated into the message sending/receiving flow.
6.  **Development Roadmap:** A phased plan (Phase 1: MVP, Phase 2: Group Chats & Media, Phase 3: Calls, etc.) with priority features.
7.  **Recommended Testing Strategy:** What to test (unit, integration, load testing for WebSockets) and tools to use (Jest, Supertest, Artillery.io).

---
**Final Instruction:** Begin your response with "### ChatWave Project Architecture" and proceed to generate the detailed deliverables as requested. Use markdown for formatting.
`;

export const generateProjectPlan = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: chatWavePrompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
