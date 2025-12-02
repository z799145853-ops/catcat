# Cat Judge Changelog

## [Unreleased]

## [2025-12-02]
### Changed
- **API Provider**: Switched back to official DeepSeek API (`api.deepseek.com`) for better stability.
- **Model**: Updated to use `deepseek-chat` (DeepSeek-V3).
- **Configuration**: Updated `server.js` with new API key and target URL.

### Reverted
- **Streaming Output**: Reverted the streaming response implementation due to slow generation speed affecting user experience. The app now waits for the full response before displaying the verdict.
- **Jury System**: Reverted to the stable synchronous loading mechanism (though parallel fetching is still preserved in the logic if applicable, the complex streaming UI was removed).

### Fixed
- **Site Access**: Resolved a white screen/crash issue caused by the previous streaming implementation, restoring access to the application.
