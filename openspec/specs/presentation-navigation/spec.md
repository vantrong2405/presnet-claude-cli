# Presentation Navigation

## Purpose

Users can navigate between presentation slides using previous/next buttons, slide indicators, keyboard shortcuts, and see their current position in the presentation.

## Requirements

### Requirement: Slide navigation supports 12 slides
The presentation navigation SHALL support navigation through 12 total slides instead of 8.

#### Scenario: Navigate from first to last slide
- **WHEN** user clicks "Next" from Slide 1
- **THEN** system advances to Slide 2
- **AND** user can continue through all 12 slides
- **AND** slide counter displays "XX / 12" format

### Requirement: Slide index displays correct total
The slide counter SHALL display total slide count as 12.

#### Scenario: View slide counter on any slide
- **WHEN** user views any slide
- **THEN** slide counter shows "current / 12" format
- **AND** current number updates correctly with navigation
