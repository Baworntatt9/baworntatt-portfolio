---
title: "Ad Click Event Aggregation"
summary: "A step-by-step system design for counting ad clicks in near real time at one billion clicks a day."
label: "System design"
course: "System Design for Software Development (elective by Playtorium)"
contribution: "My part: the ingestion service and fault tolerance."
categories: ["System design"]
stack: ["Kafka", "Redis", "Apache Cassandra", "Amazon S3", "Hadoop YARN"]
cover: /projects/ad-click-aggregation/cover.webp
coverFit: contain
order: 12
---

## The brief

Each group got one system to design, and ours was ad click event aggregation: the pipeline ad platforms use to count clicks for billing, reporting and real-time bidding. We worked through it in stages: scope and estimates, a high-level design, then a deep dive into the hard parts.

## Scale

| Assumption | Value |
| --- | --- |
| Clicks per day | 1 billion |
| Average load | 10,000 clicks per second |
| Peak load | 50,000 clicks per second |
| Raw data | 100 GB a day, about 3 TB a month |

## Main flow

1. A **load balancer** spreads clicks across stateless **ingestion services**
2. **Kafka** buffers the stream, and a writer keeps the raw clicks in **S3** as Parquet so anything can be recalculated
3. **Aggregation services** count clicks per ad in one-minute windows; a coordination service keeps each ad on one node
4. A second **Kafka** queue carries the results to **Cassandra**
5. A **query service** answers the dashboard: top N ads, click counts and trends

## Deep dive

- **Late events:** watermarking gives late clicks a grace period before a window closes
- **Exactly-once results:** sending results, saving the offset and acknowledging upstream run as one transaction
- **Correctness:** a recalculation service replays raw data, and a daily batch job reconciles it with the real-time counts
- **Hot spots:** a busy ad is split across sub-aggregators before the final reduce
- **Long-range queries:** an hourly roll-up table means a one-day query reads 24 rows per ad instead of 1,440

## My part

**Ingestion service.** Every click passes three steps before it reaches the queue:

1. Schema validation: required fields, types and formats, or a 400 response
2. Duplicate check in Redis with the key `user_id:ad_id`, set atomically with a 10-second TTL
3. The IP address is hashed with SHA-256 and a salt, so no raw IP is ever stored

**Fault tolerance.** Aggregation runs in memory, so a crashed node would lose its counts. Each node saves snapshots of its Kafka offset and its running totals. A replacement node loads the latest snapshot and replays only the events after it, instead of starting from the beginning.

<!-- เติมเพิ่ม: ภาพ flow ของ ingestion service / snapshot ถ้าอยากใส่ -->
