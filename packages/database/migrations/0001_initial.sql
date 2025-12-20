-- Migration: 0001_initial
-- Description: Initial schema migration for Cloudflare D1
-- Created: 2025-12-17

-- Create Page table
CREATE TABLE IF NOT EXISTS "Page" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL
);
