---
title: "Last-Mile Delivery Throughput Optimization"
summary: "How a five-station delivery network could reduce departure delays while protecting service, labour and safety guardrails."
kind: "Case study"
domains: ["Operations", "Supply Chain", "Program Management", "Analytics"]
year: "2026"
featured: true
order: 3
status: "published"
date: "2026-07-01"
evidence: "Independent portfolio simulation. Operating records are synthetic, financial benefits are model outputs, and public sources provide context only. No employer data is included. Modelled results are not forecasts for a live delivery station."
decision: "Scale the operating changes only after a live validation pilot meets the service and guardrail targets."
metrics:
  - label: "Dock-to-departure, simulated"
    before: "14.60 min"
    after: "11.39 min"
    value: "−22%"
  - label: "On-time delivery, simulated"
    before: "80.2%"
    after: "95.6%"
    value: "+15.4 pp"
  - label: "Overtime per van-day, simulated"
    before: "20.91 h"
    after: "9.99 h"
    value: "−52.2%"
  - label: "Year-1 net benefit, modelled"
    value: "$406K"
    note: "Base case, after attribution"
tools: ["Excel", "DMAIC", "KPI modelling", "Financial modelling", "PowerPoint", "Word"]
files:
  - label: "KPI model"
    href: "/downloads/last-mile-delivery/Last_Mile_Delivery_KPI_Model.xlsx"
    format: "Excel"
  - label: "Program case study"
    href: "/downloads/last-mile-delivery/Last_Mile_Delivery_Program_Case_Study.docx"
    format: "Word"
  - label: "Program overview"
    href: "/downloads/last-mile-delivery/Last_Mile_Delivery_Program_Overview.pptx"
    format: "PowerPoint"
---

## Problem

Departure reliability was the operating constraint in a five-station delivery network: vans left the dock late, which pushed delivery windows and overtime. The question was how to cut dock-to-departure time without trading away service quality, labour hours or safety.

## Context

An independent operations case study built on a synthetic van-level dataset. The work was framed as a program, not a one-off analysis: baseline, diagnosis, a pilot design, economics and the governance needed to decide whether to scale.

## Approach

The study followed DMAIC:

1. **Define.** Treat departure reliability as the operating constraint and set service, labour and safety guardrails.
2. **Measure.** Define van-days, reconcile five process stages and establish a baseline of 3,200 observations.
3. **Analyze.** Trace 60% of dock time to the staging queue. The causal mechanism is presented as a hypothesis to test, not a conclusion.
4. **Improve.** Model a six-week pilot combining readiness-based release, visual staging, flex roles and exception ownership.
5. **Control.** Separate business targets from statistical limits and define a weekly business review, escalation and rollback.

## Implementation

In the baseline model the staging queue accounted for 60% of dock time, the largest controllable contributor. Each cause got its own change in the proposed pilot:

| Cause | Change |
|---|---|
| Vans loaded in arrival order | Readiness-based release |
| One serial queue with one active lane | Route-zone staging |
| Nobody assigned to the peak | Two reassigned flex roles |
| No real-time queue trigger | A five-minute exception clock |

Before expanding, the pilot needs two stable weeks above the service target and within guardrails.

## Results

The headline figures above describe the model's internal behaviour. They are not forecasts for a live station.

Deliverables: an Excel KPI model (7,450 synthetic van-day records, data-quality checks, DMAIC analysis, pilot results, financial model and operating controls), a Word program case study (decision narrative, operating definitions, root-cause logic, rollout governance, risks and control plan) and a PowerPoint executive overview.

## Lessons learned

The next test is to validate the mechanism with live timestamps, a comparison wave and explicit rollback criteria.
