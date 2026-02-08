# Countable Agent Orchestration Diagram

```mermaid
graph TD
    %% Main Audit Flow Start
    A[User uploads documents] --> R1[🎯 Router Phase 1:<br/>Decide tools & agent]
    R1 -->|Execute| B[DocumentParser Agent<br/>Extracts data via function calling]
    
    %% Router Phase 2 - After DocumentParser
    B --> R2[🎯 Router Phase 2:<br/>Generate UI response]
    R2 --> CHK1{User approval<br/>required?}
    CHK1 -->|YES| UI1[🛑 STOP: Render UI<br/>Show parsed line items<br/>User reviews & clicks 'Continue']
    
    %% Planning Function (Not an agent)
    UI1 -->|User clicks Continue| R3[🎯 Router Phase 1:<br/>previous_interaction_id]
    R3 -->|Execute| PLAN[⚡ Planning Function<br/>Generate thresholds<br/>Compare items one by one<br/>List items > threshold]
    
    %% Router Phase 2 - After Planning
    PLAN --> R4[🎯 Router Phase 2:<br/>Generate planning report]
    R4 --> CHK2{Tests<br/>needed?}
    
    %% No Tests Needed Path - Skip to Market Research
    CHK2 -->|NO| UI2B[🛑 STOP: Render UI<br/>✅ All items passed!<br/>User clicks 'Proceed to Analysis']
    UI2B -->|User clicks Proceed| R5[🎯 Router Phase 1]
    R5 -->|Execute| F[MarketResearch]
    
    %% Tests Needed Path
    CHK2 -->|YES| UI2[🛑 STOP: Render UI<br/>Show items > threshold<br/>User reviews & clicks 'Proceed']
    
    %% NEW: Request Detailed Listings
    UI2 -->|User clicks Proceed| R6A[🎯 Router Phase 1]
    R6A -->|Execute| D1[DocumentAgent:<br/>Request Detailed Listings]
    D1 --> R6B[🎯 Router Phase 2:<br/>Upload Prompt]
    R6B --> UI2A[🛑 STOP: Render UI<br/>Upload Detailed Listings]
    
    %% NEW: Resume after Listing Upload
    UI2A -->|User uploads listings| R6C[🎯 Router Phase 1]
    R6C -->|Execute| B1[DocumentParser:<br/>Parse Detailed Listings]
    B1 --> R6D[🎯 Router Phase 2:<br/>Merge Data]
    R6D -->|Auto-continue| R6[🎯 Router Phase 1:<br/>previous_interaction_id]

    %% StandardsAgent - ISA 500 Audit Evidence Determination
    R6 -->|Execute| C[StandardsAgent:<br/>ISA 500 audit evidence<br/>Determine evidence needed per item]
    
    %% Router Phase 2 - After Standards
    C --> R7[🎯 Router Phase 2:<br/>Generate evidence requirements]
    R7 -->|Auto-continue| R8[🎯 Router Phase 1]
    
    %% DocumentAgent - Generate Required Documents List
    R8 -->|Execute| D[DocumentAgent:<br/>Generate required documents list]
    
    %% Router Phase 2 - After Document List
    D --> R9[🎯 Router Phase 2:<br/>Generate upload prompt]
    R9 --> UI3[🛑 STOP: Render UI<br/>Show required documents<br/>User uploads audit evidence]
    
    %% Resume Loop After Upload
    UI3 -->|User uploads docs| R10[🎯 Router Phase 1:<br/>previous_interaction_id]
    R10 -->|Execute| B2[DocumentParser:<br/>Parse audit evidence documents]
    
    %% Router Phase 2 - After Parsing Evidence
    B2 --> R11[🎯 Router Phase 2:<br/>Merge with existing data]
    R11 -->|Auto-continue| R12[🎯 Router Phase 1]
    
    %% TestingAgent - Validate Audit Evidence
    R12 -->|Execute| E[TestingAgent:<br/>Validate audit evidence<br/>per ISA 500 requirements]
    
    %% Router Phase 2 - After Testing
    E --> R13[🎯 Router Phase 2:<br/>Generate validation report]
    R13 --> CHK3{User approval<br/>required?}
    CHK3 -->|YES| UI4[🛑 STOP: Render UI<br/>Show validation report<br/>User reviews & clicks 'Proceed']
    
    %% Continue to Market Research
    UI4 -->|User clicks Proceed| R14[🎯 Router Phase 1]
    R14 -->|Execute| F
    F --> R15[🎯 Router Phase 2]
    R15 -->|Auto-continue| G[LearningAgent]
    G --> H[Generate final report]
    H --> I[END: Audit Complete ✓]
    
    %% Styling
    style R1 fill:#9c27b0,color:#fff
    style R2 fill:#9c27b0,color:#fff
    style R3 fill:#9c27b0,color:#fff
    style R4 fill:#9c27b0,color:#fff
    style R5 fill:#9c27b0,color:#fff
    style R6 fill:#9c27b0,color:#fff
    style R6A fill:#9c27b0,color:#fff
    style R6B fill:#9c27b0,color:#fff
    style R6C fill:#9c27b0,color:#fff
    style R6D fill:#9c27b0,color:#fff
    style R7 fill:#9c27b0,color:#fff
    style R8 fill:#9c27b0,color:#fff
    style R9 fill:#9c27b0,color:#fff
    style R10 fill:#9c27b0,color:#fff
    style R11 fill:#9c27b0,color:#fff
    style R12 fill:#9c27b0,color:#fff
    style R13 fill:#9c27b0,color:#fff
    style R14 fill:#9c27b0,color:#fff
    style R15 fill:#9c27b0,color:#fff
    style PLAN fill:#00bcd4,color:#fff,stroke:#0097a7,stroke-width:3px
    style UI1 fill:#ff9800,color:#fff,stroke:#f57c00,stroke-width:3px
    style UI2 fill:#ff9800,color:#fff,stroke:#f57c00,stroke-width:3px
    style UI2A fill:#ff9800,color:#fff,stroke:#f57c00,stroke-width:3px
    style UI2B fill:#4caf50,color:#fff,stroke:#2e7d32,stroke-width:3px
    style UI3 fill:#ff9800,color:#fff,stroke:#f57c00,stroke-width:3px
    style UI4 fill:#ff9800,color:#fff,stroke:#f57c00,stroke-width:3px
    style CHK1 fill:#ffc107,color:#000
    style CHK2 fill:#ffc107,color:#000
    style CHK3 fill:#ffc107,color:#000
    style D1 fill:#4caf50,color:#fff
    style B1 fill:#4caf50,color:#fff
    style B2 fill:#4caf50,color:#fff
    style I fill:#4caf50,color:#fff
```