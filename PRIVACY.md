# Privacy Policy — Sakina

**Last updated: December 6, 2026**

## 1. Introduction

Sakina is a free, open-source browser extension designed to provide prayer times, prayer reminders, and Adhan playback.

Sakina is designed with privacy in mind. Its core functionality operates locally on your device.

## 2. Local data storage

Sakina stores the following information locally using browser extension storage:

- Geographic coordinates and selected location.
- City, country, and time zone.
- Prayer calculation preferences.
- Prayer reminder preferences.
- Scheduled prayer reminders.
- Audio volume preferences.
- Theme preferences.

This information is used solely to provide and personalize the extension's functionality.

Sakina does not operate a remote database for storing user preferences.

## 3. Location information

Sakina uses location information to calculate prayer times.

Users can choose between:

- Detecting their location using the browser's geolocation functionality.
- Manually searching for and selecting a city.

Automatic location detection requires browser permission.

When users authorize reverse geocoding, geographic coordinates are transmitted to BigDataCloud to identify their city and country.

Users may decline reverse geocoding and continue using their locally detected coordinates.

## 4. Third-party services

Sakina uses the following external services exclusively for location-related functionality.

### Open-Meteo

Used to search for cities and retrieve their geographic information.

Information transmitted may include:

- City search terms.
- IP address and standard network request information.

Service documentation: https://open-meteo.com/en/docs/geocoding-api

Terms and privacy information: https://open-meteo.com/en/terms

### BigDataCloud

Used to identify a city and country from geographic coordinates, following user consent.

Information transmitted may include:

- Latitude and longitude.
- IP address and standard network request information.

Website: https://www.bigdatacloud.com/

These services operate under their respective privacy policies and may process or retain information independently of Sakina.

## 5. Data collection and tracking

Sakina does not:

- Require user accounts.
- Collect browsing history.
- Read the content of visited websites.
- Include advertising or behavioral tracking.
- Include analytics or telemetry.
- Sell personal information.
- Transfer prayer preferences to a Sakina-operated server.

## 6. Browser permissions

Sakina requests browser permissions to provide its core functionality:

- **Storage:** save preferences locally.
- **Alarms:** schedule prayer reminders.
- **Notifications:** display prayer reminders.
- **Geolocation:** determine the user's location.
- **Offscreen:** enable background Adhan playback on supported Chromium browsers.
- **Host permissions:** communicate with the location services described above.

## 7. Data retention and deletion

Locally stored information remains on the user's device until it is removed or replaced.

Users can remove locally stored extension data by uninstalling Sakina or clearing its extension storage.

Sakina does not control the retention of information processed independently by third-party services.

## 8. Data security

Sakina minimizes external data transmission and uses HTTPS when communicating with external location services.

## 9. Chrome Web Store compliance

Sakina's use of information received from Google APIs adheres to the Chrome Web Store User Data Policy, including its Limited Use requirements.

## 10. Changes to this policy

This privacy policy may be updated as Sakina evolves.

The latest version will be available in the project's public source code repository.

## 11. Contact

For privacy-related questions, users may contact the project maintainer through the official Sakina GitHub repository.