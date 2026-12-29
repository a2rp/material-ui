CrewCircle - Volunteer Shift and Event Planner
================================================

Project purpose
---------------
CrewCircle is a small volunteer coordination app for community organizers. It helps an organizer plan an event, define the shifts that need coverage, keep a volunteer roster, and assign people to open roles. The main problem it solves is scattered planning: organizers can see who is available, what each shift needs, and where coverage is still missing in one workspace.

This will be a realistic frontend demo with fictional sample data. It will not have accounts, a server, email or SMS delivery, or permanent storage. Changes will live in app state and reset after refresh. The interface must describe itself as a demo, not as a production volunteer system.

Planned pages and workflows
---------------------------
1. Overview: show the next event, volunteer count, filled and open shift slots, and a short list of urgent coverage gaps. Each summary should lead to the related page.
2. Events and shifts: create or edit an event, set its location and date, add shifts, and set the role and number of people needed for each shift.
3. Volunteers: search and filter a roster, add or edit a volunteer, select a role or availability, and view the shifts assigned to that person.
4. Assignments: choose a shift, see available and assigned volunteers, move people between the lists, and update the visible coverage count. Prevent assignments beyond the shift capacity and show a clear explanation when a shift is full.
5. Project guide: explain what CrewCircle does, the demo limits, each workflow, the MUI components used, and the source files that implement them. This page also serves as the About page.

Suggested routes are `/`, `/events`, `/volunteers`, `/assignments`, and `/guide`. Keep the route set smaller if the finished workflows can be clear without an extra page.

MUI coverage to include
----------------------
- Inputs: use ButtonGroup for a useful view choice, RadioGroup for a mutually exclusive volunteer or shift choice, Slider for a meaningful availability or shift-duration range, and standard MUI inputs for names, roles, and search.
- Number Field and Menubar: the current Material UI docs show these as recipes built on Base UI, not as exports from `@mui/material`. Include the Number Field for shift capacity and a Menubar for organizer commands only if the official recipe still fits the current package versions. If used, explain that `@base-ui/react` is a separate MUI package required by those recipes. Do not add unrelated packages.
- Transfer List pattern: use MUI List, Checkbox, Button, and list-item components to move volunteers between available and assigned groups. Material UI does not export a standalone TransferList component. Keep the pattern keyboard accessible and usable on small screens.
- Data display: use Badge for an open-slot or unread count and MUI Tooltip for brief supplemental help. Keep the existing CSS `::after` tooltip preference for compact action icons and primary navigation.
- Feedback and overlays: use Skeleton while a demo panel is loading, Backdrop only during a real blocking confirmation step, and an appropriately sized Dialog for create or edit flows. Use Alert and Snackbar for clear results. Use Popover or Popper for a useful shift detail or filter surface and ClickAwayListener only if the chosen surface needs outside-click dismissal.
- Navigation: use Menu for a real organizer action list, BottomNavigation for the mobile view, and SpeedDial only if it makes frequent volunteer actions easier to reach on a phone.
- Text and transitions: use TextareaAutosize for optional shift notes. Use one MUI transition where it improves a real panel change, and keep motion subtle and accessible.
- Responsive behavior: use `useMediaQuery` only where JavaScript must choose different behavior. Use responsive `sx` values for ordinary layout changes.
- MUI X: use the free Community DateTimePicker to set a shift's start time. Do not use Date and Time Range Picker or any Pro/Premium package. Scheduler is already demonstrated in FieldOps, so do not add another calendar just to repeat it.

Keep the app focused on volunteer planning. Do not add chat, payments, maps, user accounts, a backend, unrelated charts, or extra event-registration features already demonstrated by VenueFlow.

Implementation steps
--------------------
1. Copy and restructure the approved React Router starter, removing unrelated demo content while keeping the shared route and layout foundations.
2. Define a small set of fictional events, shifts, volunteers, and assignments, then implement the app shell and the routes needed by the workflows.
3. Build the event, volunteer, and assignment flows with working search, filters, validation, capacity checks, confirmation, and feedback.
4. Add the MUI coverage above only where it supports those flows. Check keyboard use, readable labels, responsive layout, dropdown behavior, and dialog scroll behavior.
5. Write the in-app guide after the implementation so it names the actual components, functions, and source locations. Run the project's lint and build checks.

Do not implement the app until the user asks to start it. Do not deploy, commit, or push unless requested.
