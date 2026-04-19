# Attendance Tracking System Documentation

## 1. Project Overview

This project is a simple attendance tracking system made with:

- `HTML` for the page structure
- `CSS` for the design
- `JavaScript` for the logic

The goal is to help a class teacher:

- add students
- mark students as present or absent
- undo the last action
- reset attendance
- see recent activity

It is intentionally simple so it is easy to understand and present.

## 2. Files in the Project

- `index.html` : main page structure
- `style.css` : page styling
- `script.js` : app logic and data structures
- `DOCUMENTATION.md` : explanation of the system

## 3. How to Run the Project

1. Open the project folder.
2. Open `index.html` in your browser.
3. Start using the attendance tracker.

No installation is needed because this is a plain frontend project.

## 4. Main Features

- Add a new student
- View all students
- Mark any student as `Present`
- Mark any student as `Absent`
- Mark all students as present
- Reset all attendance to `Not Marked`
- Undo the most recent change
- View recent history
- View the queue of pending actions

## 5. Data Structures Used

The project uses the requested data structures in a practical way.

### A. Array

The main student list is stored in an array:

```js
const students = [
  { id: 1, name: "Aarav", status: "Not Marked" }
];
```

Why array is used:

- arrays are simple for storing a list of students
- easy to add, remove, search, and loop through students
- useful for counting present and absent students

Used for:

- storing all students
- showing students on the screen
- filtering students by attendance status

### B. Stack

A stack is used for the `Undo` feature.

In the project:

```js
const undoStack = [];
```

The last action is pushed into the stack.  
When undo is clicked, the most recent action is removed first.

This follows `LIFO`:

- Last In
- First Out

Used for:

- undoing student additions
- undoing attendance changes

### C. Linked List

A linked list is used for attendance history.

The project creates:

- `HistoryNode`
- `LinkedList`

Each history entry is stored as a node, and new entries are added to the front.

Why linked list is used:

- adding a new history record at the beginning is easy
- recent actions stay at the top

Used for:

- storing recent activity such as:
  - student added
  - student marked present
  - student marked absent
  - undo action

### D. Queue

A queue is used for attendance actions before they are processed.

The project creates:

- `Queue`

It works using:

- `enqueue()` to add action
- `dequeue()` to process action

This follows `FIFO`:

- First In
- First Out

Used for:

- temporarily storing attendance actions
- processing them in order

Example:

If you click attendance buttons quickly, actions are handled in the order they were added.

### E. Sorting

Sorting is used to display students in alphabetical order.

The project uses:

```js
studentArray.sort((first, second) => first.name.localeCompare(second.name));
```

Used for:

- showing the student list from `A-Z`
- processing `Mark All Present` in a fixed order

## 6. How the System Works

### Step 1: Student Data is Stored

All students are stored in the `students` array.

Each student object contains:

- `id`
- `name`
- `status`

Example:

```js
{ id: 1, name: "Aarav", status: "Present" }
```

### Step 2: Rendering the UI

The `render()` function updates the page.

It does three main things:

- updates the summary counts
- displays the sorted student list
- displays the queue and history

### Step 3: Marking Attendance

When a teacher clicks `Present` or `Absent`:

1. the action is added to the queue
2. the queue is processed
3. the student status is updated
4. the old status is saved in the stack
5. the history linked list gets a new record
6. the UI re-renders

### Step 4: Undo

When undo is clicked:

1. the latest action is popped from the stack
2. the system restores the previous state
3. the history records the undo event

### Step 5: Reset

When reset is clicked:

- every student is set to `Not Marked`
- previous states are saved for undo
- history is updated

## 7. Important Functions

### `addStudent(name)`

- adds a new student to the array
- saves the action in the stack
- updates history

### `queueAttendance(studentId, status)`

- adds an attendance action to the queue
- processes the queue
- refreshes the screen

### `applyStatus(studentId, newStatus)`

- finds the student
- changes the attendance status
- records undo information
- updates history

### `undoLastAction()`

- gets the last action from the stack
- restores the old value

### `sortStudentsByName(studentArray)`

- sorts students alphabetically

### `render()`

- updates everything visible on the page

## 8. Sample Workflow

Example:

1. Add student `Riya`
2. Click `Present` for Riya
3. Click `Absent` for Aarav
4. Click `Undo`

What happens internally:

- `Riya` is added to the array
- the add action is pushed onto the stack
- marking attendance goes through the queue
- history records each action using linked list nodes
- undo removes the latest action from the stack and restores the older status

## 9. Advantages of This Project

- simple and easy to understand
- uses all required data structures
- works directly in the browser
- suitable for school or class mini projects
- easy to modify later

## 10. Future Improvements

You can improve this project later by adding:

- local storage to save data after refresh
- date-wise attendance records
- search student feature
- export to CSV
- separate classes or sections
- monthly attendance reports

## 11. Conclusion

This attendance tracking system is a beginner-friendly project that combines:

- frontend development
- data structure concepts
- simple user interaction

It is useful for learning both web development and core programming concepts together.
