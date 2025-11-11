# **App Name**: SENAIFLIX

## Core Features:

- User Authentication: Simple user authentication system with login and registration.
- Subscription Types: Categorize content based on three subscription types (e.g., Infantil, Jovem, Adulto).
- Content Listing: Display films/series with title, cover, description, and age rating.
- Title Details Page: Provide a details page for each title with an 'Assistir' button.
- Video Player: Implement a video player using HLS that supports .m3u8 files.
- Progress Tracking: Track and save user's viewing progress to continue watching from where they left off.
- Continue Watching: Display a 'Continue Assistindo' section on the home page.
- Admin Area: Provide a simple admin area with login to add new titles and associate them with HLS files.
- Video Conversion Tool: Use FFmpeg to convert .mp4 videos to .m3u8 + .ts format locally, triggered from the admin area.

## Style Guidelines:

- Primary color: Dark red (#8B0000) to evoke the look and feel of Netflix. The intensity should reflect the educational goals of the app. 
- Background color: Dark grey (#222222) for a cinematic experience; this is a desaturated, dark value near the red hue.
- Accent color: A slightly orange-shifted red (#B82E00) to provide contrast and highlight key elements like buttons. This hue sits approximately 30 degrees to the 'left' of the primary hue.
- Headline font: 'Belleza', a humanist sans-serif to be used for title names and prominent text elements. Body font: 'Alegreya', a humanist serif, for the description texts of videos.
- Initial screen displaying films in carousels or a grid layout, akin to Netflix.
- A 'Continue Assistindo' segment showcasing the user's progression.
- A dedicated details page, incorporating a synopsis and an 'Assistir' trigger.