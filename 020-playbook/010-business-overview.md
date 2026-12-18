# From Design Image to Working Website

A design usually reaches engineers as a picture. Someone rebuilds it by hand, compares the result with the picture by eye, and repeats until it looks right. In this demo, Claude does the rebuild and the first round of checking. It starts from one design image of a fictional plant-care landing page called "Fernly" and ends with a working website on this computer.

**Diagram: Claude turns a design image into a working website that it has already checked**

```mermaid
---
title: "From Design Image to Checked Website"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    IN["Design Inputs<br/>━━━<br/>Image, wording, artwork"]:::c1
    CL["Claude<br/>━━━<br/>Builds the page"]:::c2
    CHK["Self-Check<br/>━━━<br/>Compares, tests, fixes"]:::c4
    OUT["Working Website<br/>━━━<br/>Ready for review"]:::c3

    IN -->|"read by"| CL
    CL -->|"opens in a browser"| CHK
    CHK -->|"fixes gaps"| CL
    CHK -->|"reports"| OUT
```

## 1. Why the Handoff From Design to Page Is Slow

Every handoff repeats one loop. An engineer reads the picture, writes the page, compares the two by eye, and asks the designer about the gaps. Claude runs that loop itself and returns a page that it has already compared with the design and tested. The engineer reviews a finished page instead of building the first draft.

**Diagram: Claude moves the first build and the first comparison off the engineer**

```mermaid
---
title: "Who Does the First Build"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    DESIGN["Design Image<br/>━━━<br/>Handed to engineering"]:::c1
    OLD["Traditional Handoff<br/>━━━<br/>Engineer builds by hand"]:::c5
    NEW["With Claude<br/>━━━<br/>Claude builds and compares"]:::c2
    REV["Engineer Review<br/>━━━<br/>Checks a finished page"]:::c3

    DESIGN -->|"today"| OLD
    DESIGN -->|"in this demo"| NEW
    NEW -->|"hands over"| REV
```

## 2. What You Will See Live

The session has four moments:

1. **See the target.** The design image appears on screen so that everyone knows what "done" looks like.
2. **Give the task.** One sentence asks Claude to follow the written task that sits next to the design.
3. **Watch it work.** Claude writes the page, opens it in a browser, takes screenshots, spots differences from the design, and fixes them.
4. **Try the result.** The finished page opens beside the design. Click the buttons and fill in the contact form.

A run takes a few minutes. Start it first and use the waiting time to walk through this page.

**Diagram: The live session moves from the design to a page the audience can click**

```mermaid
---
title: "Four Moments of the Live Session"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    S1["1 - See the Target<br/>━━━<br/>Design image on screen"]:::c1
    S2["2 - Give the Task<br/>━━━<br/>One sentence to Claude"]:::c2
    S3["3 - Watch It Work<br/>━━━<br/>Page, screenshots, fixes"]:::c4
    S4["4 - Try the Result<br/>━━━<br/>Click and fill the form"]:::c3

    S1 -->|"then"| S2
    S2 -->|"starts"| S3
    S3 -->|"produces"| S4
```

## 3. What Stays in Human Hands

People own the creative and the final decisions:

- **The designer owns the inputs:** the image, the exact wording, the logo and artwork, and the brand colors. Claude is told to treat them as read-only.
- **Claude works in one folder.** It builds there and nowhere else on the computer.
- **The engineer owns approval.** Claude hands over a finished page and a report of what it checked. Nothing ships without a human review.

**Diagram: People own the inputs and the final approval around Claude's work**

```mermaid
---
title: "Human Ownership Around Claude"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    DES["Designer<br/>━━━<br/>Image, wording, colors"]:::c1
    FIX["Fixed Inputs<br/>━━━<br/>Read-only for Claude"]:::c5
    CL["Claude<br/>━━━<br/>Builds in its own folder"]:::c2
    ENG["Engineer<br/>━━━<br/>Reviews and approves"]:::c3

    DES -->|"supplies"| FIX
    FIX -->|"read by"| CL
    CL -->|"hands over"| ENG
```

## 4. How We Know the Result Is Good

Two separate sets of checks look at the same finished page:

- **Claude's own checks:** screenshots compared with the design, links and buttons clicked, the contact form tested, and the browser checked for errors.
- **Independent checks:** a scoring script and a side-by-side review that run outside Claude's folder, so Claude never sees them.

The presenter's engineer reads both and decides.

**Diagram: Two separate sets of checks feed one review decision**

```mermaid
---
title: "Two Sets of Checks, One Decision"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    SITE["Finished Website<br/>━━━<br/>Built by Claude"]:::c2
    A["Claude's Checks<br/>━━━<br/>Screenshots, links, form"]:::c1
    B["Independent Checks<br/>━━━<br/>Run outside Claude's folder"]:::c4
    DEC["Review Decision<br/>━━━<br/>Engineer reads both"]:::c3

    SITE -->|"checked by Claude"| A
    SITE -->|"checked by us"| B
    A -->|"reports"| DEC
    B -->|"scores"| DEC
```
