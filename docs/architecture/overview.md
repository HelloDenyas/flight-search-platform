# Architecture Overview

This project is a simplified flight search platform inspired by Skyscanner.

## Goal
Build a small, modular flight search application with:
- flight search
- filtering
- authentication
- saved flights

## Core Modules

### 1. Search
Handles flight search input and query building.

### 2. Flights
Displays flight results and flight data models.

### 3. Filters
Allows filtering by:
- price
- airline
- stops
- duration

### 4. Auth
Handles user login, registration, and session management.

### 5. Saved Flights
Allows users to save and manage favorite flights.

## System Principles

- Keep features modular and isolated
- No business logic in UI components
- API calls go through /services
- Use mock data first before real APIs
- Keep components small and reusable