# Cat Judge Changelog

## [Unreleased]

## [2025-12-02]
### Added
- **Parallel Execution**: Implemented `Promise.all` to fetch Judge and Jury opinions simultaneously, significantly reducing wait times.
- **Mediation Plan (3A)**: Added "Clerk's Mediation Proposal" (Action, Awareness, Agreement) to the verdict.
- **Prompt Engineering**:
    - Updated Judge to use a 4-point depth analysis structure.
    - Refined responsibility distribution to be dynamic and unbiased (removed 60/40 anchoring).
    - Updated Jury to run independently of the verdict.

### Changed
- **API Provider**: Switched back to official DeepSeek API (`api.deepseek.com`) for better stability.
- **Model**: Updated to use `deepseek-chat` (DeepSeek-V3).
- **Configuration**: Updated `server.js` with new API key and target URL.
- **UI**: Updated `TheVerdict.jsx` to display the structured 3A Mediation Plan instead of a simple list.
- **UI**: Updated loading state to show "Judge & Jury analyzing" in parallel.

### Reverted
- **Streaming Output**: Reverted the streaming response implementation due to slow generation speed affecting user experience.
- **Jury System**: Reverted to the stable synchronous loading mechanism (though parallel fetching is still preserved in the logic if applicable, the complex streaming UI was removed).

### Fixed
- **Site Access**: Resolved a white screen/crash issue caused by the previous streaming implementation.
