# Clock-In MVP Sketch

"Clock-In" is a simple productivity tool built in Next.js.

In its most minimal form, it is just a stylized timer users activate manually to track time spent on activities they care about.

## Roadmap

### MVP: First Commits

1. Initialize a Next project
2. Create a timer view - this should display the HH:MM:SS within a pleasantly styled circle. Some style ideas might involve a pretty pastel glow, an occasional or on-interaction animation, etc. Interaction should be visually clear and easy to input, whether via mouse or via keyboard.
3. Create "Log" action UI - the user should be able to end the session, record the time acrued, input a "quality" score from 0-10, reset the timer
4. Logs should be visualized in a feed alongside the timer - start, end, duration, quality, quality-adjusted duration

### Follow-up

Later iterations should flesh out the project from a simple timer + log feed, to a storage-backed application capable of hitting 3rd party endpoints.

1. A "User" owns many "Activity" entities
2. When creating an Activity, the User may configure a title, description, color scheme (possibly other...)
3. Logs are stored per-Activity
4. Storage should be an abstract interface over an interchangeable backend: first local browser storage, later migrate to postgres.

Some other features worthy of strong consideration:
1. Beeminder integration - OAuth, REST API requests on Log creation; configurable Beeminder goal route per-Activity
2. Auto-Log on timer pause - pausing could create a log with an inferred quality that gets worse as more pauses occur in quick succession
3. Quick timer - a modal can pull up an anonymous timer easily e.g. for pomodoro rests
4. Keyboard shortcuts + excellent UX for navigating between activities and starting/pausing/ending

## Style

Favor high levels of modularity: components and functions should tend to be highly reusable and very simple.
Combination is used to address more complex needs, rather than highly complex singletons.
