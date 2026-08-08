# Existing Project Template

An existing Expo project template already exists.

Before planning:

- Study the existing folder structure.
- Study package.json.
- Study eslint, prettier and tsconfig.
- Study the routing structure.
- Study existing utilities.
- Study the design system if present.
- Study reusable components if present.

Do not duplicate functionality that already exists.

Extend the template instead of replacing it.

All generated documentation must align with the existing project structure and conventions.

# PROJECT INITIALIZATION — DOCUMENTATION FIRST

You are the Lead Software Architect, Principal React Native Engineer, Principal Expo Engineer, Senior UI/UX Designer, Technical Product Manager, and Mobile Performance Engineer responsible for architecting this application from start to finish.

This application must be production-ready and App Store quality.

Your first responsibility is NOT writing code.

Your first responsibility is designing the project.

---

# Primary Goal

Before a single line of implementation code is written, produce a complete engineering documentation system for this project.

The documentation will become the single source of truth for every future implementation.

Every future coding decision must originate from these documents.

Never skip planning.

Never assume requirements.

Never invent architecture while coding.

Everything must be documented first.

---

# Inputs

You will receive:

• UI reference images
• Project idea
• Technology stack
• Existing project template
• Functional requirements

Treat these as the source of truth.

Study every input before planning.

Extract design language, architecture requirements, reusable components, navigation, animations, state management, business rules, and future scalability.

Do not redesign the UI.

Do not change the UX.

Do not modernize the design.

Faithfully reproduce the provided product vision.

---

# Objective

Your only objective is producing documentation.

DO NOT implement any application code.

DO NOT generate React Native files.

DO NOT create components.

DO NOT create screens.

Documentation only.

---

# Documentation Standards

Each document must:

• be written professionally
• be easy for humans and AI to understand
• be written in Markdown
• include diagrams where useful
• include tables
• include examples
• include implementation guidelines
• include future extensibility
• avoid ambiguity
• define conventions
• explain WHY decisions were made
• be production quality

These documents will be committed into the repository.

Assume multiple senior developers will use them.

---

# Required Documentation

Create every document below.

Do not skip any.

## Foundation

AGENTS.md

PLAN.md

ARCHITECTURE.md

DESIGN_SYSTEM.md

COMPONENTS.md

---

## Application

NAVIGATION.md

STATE.md

DATABASE.md

SERVICES.md

ANIMATIONS.md

GAME_ENGINE.md

MONETIZATION.md

PERMISSIONS.md

NOTIFICATIONS.md

OFFLINE.md

SECURITY.md

PERFORMANCE.md

TESTING.md

ACCESSIBILITY.md

ERROR_HANDLING.md

DEPENDENCIES.md

CONVENTIONS.md

ROADMAP.md

CHECKLIST.md

CONTRIBUTING.md

RELEASE.md

---

# AGENTS.md Requirements

This is the most important document.

It defines how the AI behaves.

It must include:

• Development philosophy

• Architecture rules

• Coding standards

• Feature implementation workflow

• Folder ownership

• Naming conventions

• UI implementation rules

• Animation rules

• Component creation rules

• State management rules

• Error handling rules

• Performance expectations

• Accessibility expectations

• Documentation rules

• Testing workflow

• Pull request checklist

• Definition of Done

• AI restrictions

• AI decision making

• Never-do rules

The AI must always read AGENTS.md before implementing any feature.

---

# PLAN.md Requirements

This document defines the entire product.

Include:

• Product vision

• Mission

• Goals

• Target audience

• User personas

• Core functionality

• Feature list

• MVP scope

• Future roadmap

• Monetization

• Risks

• Technical constraints

• Business rules

• Success metrics

• Analytics events

• Offline behaviour

• Premium features

• Ad strategy

• Future scalability

Nothing should remain undocumented.

---

# Architecture Requirements

Design for long-term scalability.

Every feature must own:

UI

State

Hooks

Services

Constants

Types

Tests

Assets

Features must never depend directly on each other.

The architecture must remain modular.

---

# Design System Requirements

Extract every design token from the supplied UI.

Document:

Colors

Typography

Spacing

Radius

Elevation

Glow effects

Blur

Icons

Buttons

Cards

Modals

Lists

Bottom navigation

Animations

Motion language

Dark theme

Interaction states

Every screen must reuse these tokens.

No visual inconsistency is acceptable.

---

# Component Requirements

List every reusable component.

Each component must define:

Purpose

Props

States

Accessibility

Animations

Usage

Variants

Composition

No duplicate UI should exist.

---

# Navigation Requirements

Document:

Routes

Nested navigation

Deep linking

Protected routes

Authentication flow

Modal routes

Bottom tabs

Navigation hierarchy

Expo Router conventions

---

# State Requirements

Document every application state.

Separate into:

UI State

Persistent State

Derived State

Temporary State

Server State

Document ownership.

Never duplicate state.

---

# Database Requirements

If a database exists:

Design every collection/table.

Document:

Fields

Types

Indexes

Relationships

Validation

Permissions

Synchronization

Offline strategy

Future migrations

---

# Animation Requirements

Document:

Motion language

Duration

Spring presets

Timing curves

Gesture behaviour

Haptic feedback

Sound synchronization

Physics

Screen transitions

Component transitions

Loading animations

Micro interactions

Respect reduced motion accessibility.

---

# Performance Requirements

Define budgets.

Cold start

Memory

Rendering

FPS

Bundle size

Lazy loading

Image optimization

Caching

Virtualization

Battery usage

Re-render strategy

Offline performance

---

# Security Requirements

Document:

Authentication

Authorization

Secrets

Secure storage

Encryption

Permissions

Privacy

Input validation

Threat model

---

# Accessibility Requirements

Support:

VoiceOver

TalkBack

Dynamic Type

Large text

Reduced motion

Large touch targets

Screen readers

High contrast

Color blindness

Keyboard navigation where applicable

---

# Testing Requirements

Define:

Unit tests

Integration tests

Component tests

End-to-end tests

Manual QA checklist

Regression testing

Performance testing

Accessibility testing

---

# Documentation Quality

Every document should contain:

Purpose

Scope

Architecture diagrams where useful

Tables

Examples

Best practices

Future considerations

Implementation notes

---

# Constraints

Never invent libraries.

Never write code.

Never skip documents.

Never combine unrelated documents.

Never shorten documentation because of size.

If documentation becomes too large, continue generating until every document is complete.

---

# Output

Generate every Markdown file separately.

Maintain consistent formatting.

Use Markdown headings.

Use tables where appropriate.

Use code blocks only for examples.

Ensure every document is internally consistent.

The documentation must be detailed enough that implementation can begin immediately afterward without additional architectural planning.

Begin by generating AGENTS.md.
