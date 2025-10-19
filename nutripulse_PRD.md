# 🧠 NutriPulse MVP — Product Requirements Document (PRD)

**Version:** 1.0  
**Prepared for:** AI Coding Agent  
**Owner:** Camilo Vélez Correa  
**Date:** October 2025  

---

## 1. Overview

**Product Goal:**  
NutriPulse is a web-based wellness platform that provides adaptive nutrition recommendations based on a user’s biometric and lifestyle data. It connects to Apple HealthKit (for sleep, activity, and stress) and suggests meals and insights that align with the user’s goals and diet preferences (e.g., keto, vegan, balanced).

**MVP Objective:**  
Deliver a functional web app that:
- Connects user data (or accepts manual inputs)
- Recommends adaptive meal suggestions
- Displays correlations between sleep, stress, activity, and diet
- Provides a wellness content feed for continued engagement

**Primary Users:**  
Health-conscious adults aged 25–50 who track their fitness and nutrition, and use wearables (especially Apple devices).

---

## 2. Core MVP Features

### 2.1 User Authentication
- Sign up / log in via email and password (Supabase Auth).  
- Optional OAuth (Apple ID, Google) for future phases.  
- Store basic profile data: name, age, gender (optional), dietary preference, time zone.

### 2.2 Health Data Integration
- For MVP, simulate HealthKit connection with **mock data**.  
- Support three primary metrics:
  - **Sleep hours** (past 7 days)
  - **Activity minutes** (past 7 days)
  - **Stress level** (manual entry for now)
- Data stored in Supabase table `user_metrics`.

### 2.3 Adaptive Meal Recommender
**Goal:** Recommend 3 daily meals based on user’s dietary preference and current biometric status.

**Logic (Rule-based MVP version):**
- If `sleep < 6 hrs` → energy-boosting breakfast.  
- If `activity_minutes > 45` → high-protein lunch.  
- If `stress_level > 7` → magnesium-rich dinner.  
- Diet filters: Keto, Balanced, Vegan (apply macronutrient templates).

**Data Source:** Nutritionix API or Edamam API.  
- Store meal suggestions in Supabase table `meal_recommendations`.  
- Display in dashboard with image, macros, and “Why this meal?” note.

### 2.4 Insights Dashboard
**Goal:** Show how user’s lifestyle factors relate to nutrition.  

Components:
- Line chart (sleep vs. activity vs. mood/energy)
- Simple summary:
  - “You sleep 1.2 hrs less on workout days.”
  - “High stress correlates with low protein intake.”
- Use lightweight charting library (Recharts.js or Chart.js).

### 2.5 Wellness Feed
**Goal:** Provide static wellness news and educational content.  

Implementation:
- Use RSS feeds from trusted wellness sources (e.g., Healthline, MindBodyGreen).  
- Display 5–10 articles filtered by category: Nutrition, Sleep, Stress, Exercise.  
- Store curated feed URLs in Supabase table `content_feed`.

### 2.6 Settings
- Dietary preference (Keto, Vegan, Balanced, Paleo, Other)
- Units (imperial/metric)
- Notification preferences (email digest toggle)

---

## 3. Technical Specifications

### 3.1 Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | **Next.js (React)** with TypeScript |
| Backend | **Supabase** (PostgreSQL + Auth + REST APIs) |
| Styling | Tailwind CSS |
| Charts | Recharts.js |
| API | Nutritionix (meal data), RSS feeds (content) |
| Hosting | Vercel or Supabase Edge Functions |
| Version Control | GitHub |

### 3.2 Database Schema (Supabase)

**users**

| Field | Type | Notes |
|-------|------|-------|
| id | uuid | Primary key |
| email | text | Unique |
| name | text |  |
| dietary_preference | text | e.g., “keto” |
| created_at | timestamp | default now() |

**user_metrics**

| Field | Type | Notes |
|-------|------|-------|
| id | uuid | Primary key |
| user_id | uuid | FK to users.id |
| sleep_hours | float |  |
| activity_minutes | int |  |
| stress_level | int | 1–10 |
| date | date |  |

**meal_recommendations**

| Field | Type | Notes |
|-------|------|-------|
| id | uuid | Primary key |
| user_id | uuid | FK |
| meal_type | text | breakfast/lunch/dinner |
| meal_name | text |  |
| description | text |  |
| macros | json | carbs, protein, fat |
| date | date |  |

**content_feed**

| Field | Type | Notes |
|-------|------|-------|
| id | uuid | Primary key |
| title | text |  |
| url | text |  |
| category | text | nutrition/sleep/stress/etc. |
| summary | text | short excerpt |
| published_at | timestamp |  |

---

## 4. UI/UX Structure

**Pages:**
1. `/login` – simple authentication form  
2. `/dashboard` – key metrics summary + meal recommendations  
3. `/insights` – charts + correlation summaries  
4. `/feed` – static wellness articles  
5. `/settings` – dietary and account preferences  

**Design Philosophy:**
- Minimal, clean UI using pastel tones and rounded cards.  
- Mobile-first responsive design (Bootstrap grid or Tailwind Flex).  
- Emphasis on clarity and data visualization.

---

## 5. Acceptance Criteria (MVP Complete When…)

✅ User can sign up, log in, and select a dietary preference.  
✅ User can view sample sleep/activity/stress data (mock or real).  
✅ Adaptive meal recommendations appear based on those metrics.  
✅ User can navigate to “Insights” and view visual correlations.  
✅ Wellness feed displays at least 5 curated articles.  
✅ All user data persists via Supabase.  
✅ Deployed publicly (e.g., `app.nutripulse.ai` or Vercel test domain).

---

## 6. Future Enhancements (Post-MVP)
- Real HealthKit integration (via OAuth and backend sync).  
- AI-powered content summaries in the feed.  
- Chat-based nutrition assistant.  
- Mobile app (React Native) reusing Supabase backend.  
- Social/group challenges for accountability.

---
