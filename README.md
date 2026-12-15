# FixBoard FCSIT

Web prototype for **WIA2006 Systems Analysis, Modelling & Design** (Universiti Malaya — FCSIT).

## Features
- **QR Room Pre-fill**: Supports `?room=B302` URL parameters and an in-app room QR simulator.
- **9 Problem Categories**: Light, Air-Con, Fan, Projector, Socket, Door Lock, Table & Chair, Curtain, and Other / Idea.
- **Duplicate Check**: Surfaces existing open reports for the same room and category so users can tap **Me Too** instead of creating duplicates.
- **Priority & Routing Rules**:
  - **Rule 1**: Ranks public issues by severity, waiting count, and days waited.
  - **Rule 2**: Marks dangerous hazards as Emergency to bypass the queue.
  - **Rule 3**: Routes single-person issues to a private job view.
- **Weekly Top 5 Board & Solved Archive**: Shows top 5 active public issues and resolved tickets with resolution notes.
- **Role Views**: Switch between **Student**, **Admin**, and **Technician** workflows.
- **Monthly Statistics**: Category breakdown, solved count, and average wait time.
