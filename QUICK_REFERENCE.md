# Quick Reference Guide - Web Development

## File Reading Order

Start your learning journey in this sequence:

1. **LEARNING_GUIDE.md** (THIS FILE FIRST)
   - Overview of web development
   - Learning roadmap
   - Study schedule

2. **index-annotated.html** 
   - HTML fundamentals with detailed comments
   - Every tag explained with analogies
   - Best practices included

3. **css-learning-guide.css**
   - CSS concepts from basic to advanced
   - Box model, flexbox, animations
   - Responsive design patterns

4. **js-learning-guide.js**
   - JavaScript fundamentals
   - DOM manipulation
   - Event handling and libraries

---

## HTML Quick Reference

### Essential Tags
```html
<!-- Structure -->
<div>         Generic container (block)
<span>        Generic container (inline)
<section>     Thematic grouping
<article>     Self-contained content
<header>      Page/section header
<footer>      Page/section footer
<nav>         Navigation links
<main>        Main content

<!-- Text -->
<h1> - <h6>   Headings (h1 most important)
<p>           Paragraph
<strong>      Important text (bold)
<em>          Emphasized text (italic)
<br>          Line break
<hr>          Horizontal rule

<!-- Links & Media -->
<a href="">   Hyperlink
<img src="">  Image
<video>       Video
<audio>       Audio
<iframe>      Embed external content

<!-- Lists -->
<ul>          Unordered list
<ol>          Ordered list
<li>          List item
<dl>          Description list

<!-- Forms -->
<form>        Form container
<input>       Input field
<textarea>    Multi-line input
<button>      Button
<label>       Input label
<select>      Dropdown
```

### Common Attributes
```html
id="unique"              Unique identifier
class="reusable"         Reusable identifier
href="url"               Link destination
src="path"               Resource source
alt="description"        Alternative text
data-*="value"           Custom data attribute
aria-*="value"           Accessibility attribute
style="css"              Inline styles
```

---

## CSS Quick Reference

### Selectors
```css
element          Tag selector
.class          Class selector
#id             ID selector
*               Universal selector
element.class   Element with class
.class1.class2  Multiple classes
.parent .child  Descendant
.parent > .child Direct child
.sibling + .next Adjacent sibling
.sibling ~ .all  General sibling
:hover          Pseudo-class (state)
::before        Pseudo-element (content)
[attribute]     Attribute selector
```

### Box Model
```css
/* Spacing */
margin: 10px;              All sides
margin: 10px 20px;         Top/bottom | Left/right
margin: 10px 20px 30px;    Top | Left/right | Bottom
margin: 10px 20px 30px 40px; Top | Right | Bottom | Left
padding: /* same as margin */

/* Sizing */
width: 100px;
height: 200px;
max-width: 100%;
min-height: 300px;

/* Border */
border: 2px solid black;
border-radius: 5px;        Rounded corners
border-radius: 50%;        Circle
```

### Layout
```css
/* Display */
display: block;            Full width, new line
display: inline;           Flow with text
display: inline-block;     Best of both
display: none;             Hidden, no space
visibility: hidden;        Hidden, takes space

/* Positioning */
position: static;          Normal flow
position: relative;        Relative to normal
position: absolute;        Relative to positioned parent
position: fixed;           Relative to viewport
position: sticky;          Hybrid relative/fixed

/* Flexbox */
display: flex;
flex-direction: row | column;
justify-content: center;   Main axis
align-items: center;       Cross axis
gap: 10px;                Space between items

/* Grid */
display: grid;
grid-template-columns: 1fr 1fr 1fr;
grid-gap: 10px;
```

### Colors & Backgrounds
```css
/* Colors */
color: #ff0000;            Hex
color: rgb(255, 0, 0);     RGB
color: rgba(255, 0, 0, 0.5); RGBA (with opacity)
color: hsl(0, 100%, 50%);  HSL

/* Background */
background-color: blue;
background-image: url('image.jpg');
background-size: cover;
background-position: center;
```

### Typography
```css
font-family: 'Arial', sans-serif;
font-size: 16px;
font-weight: bold;         or 400, 700, etc.
font-style: italic;
text-align: center;
text-decoration: underline;
text-transform: uppercase;
line-height: 1.5;
letter-spacing: 2px;
```

### Transitions & Animations
```css
/* Transition */
transition: property duration timing-function delay;
transition: all 0.3s ease;

/* Animation */
@keyframes slide {
  from { left: 0; }
  to { left: 100px; }
}
animation: slide 2s ease infinite;
```

### Responsive
```css
/* Media Queries */
@media (max-width: 768px) {
  /* Mobile styles */
}

@media (min-width: 769px) {
  /* Desktop styles */
}

/* Responsive Units */
%        Percentage of parent
em       Relative to parent font-size
rem      Relative to root font-size
vw       Viewport width (1vw = 1%)
vh       Viewport height (1vh = 1%)
```

---

## JavaScript Quick Reference

### Variables
```javascript
const x = 10;      // Cannot reassign
let y = 20;        // Can reassign
var z = 30;        // Avoid (legacy)
```

### Data Types
```javascript
// Primitives
const str = "text";           // String
const num = 42;               // Number
const bool = true;            // Boolean
const nothing = null;         // Null
const undef = undefined;      // Undefined
const sym = Symbol('id');     // Symbol

// Objects
const arr = [1, 2, 3];        // Array
const obj = { key: 'value' }; // Object
const func = () => {};        // Function
```

### Functions
```javascript
// Declaration
function name(param) {
  return param;
}

// Expression
const name = function(param) {
  return param;
};

// Arrow Function
const name = (param) => {
  return param;
};

// Arrow (short)
const name = param => param;
```

### DOM Selection
```javascript
// Single element
document.getElementById('id')
document.querySelector('.class')

// Multiple elements
document.getElementsByClassName('class')
document.getElementsByTagName('div')
document.querySelectorAll('.class')
```

### DOM Manipulation
```javascript
// Content
element.innerHTML = '<p>HTML</p>';
element.textContent = 'Text only';
element.innerText = 'Text (CSS aware)';

// Attributes
element.getAttribute('attr');
element.setAttribute('attr', 'value');
element.removeAttribute('attr');

// Classes
element.classList.add('class');
element.classList.remove('class');
element.classList.toggle('class');
element.classList.contains('class');

// Styles
element.style.color = 'red';
element.style.fontSize = '16px';

// Create/Remove
document.createElement('div');
parent.appendChild(child);
parent.removeChild(child);
element.remove();
```

### Events
```javascript
// Add listener
element.addEventListener('click', (e) => {
  console.log('Clicked!');
});

// Event object
element.addEventListener('click', (event) => {
  event.preventDefault();        // Cancel default
  event.stopPropagation();       // Stop bubbling
  event.target;                  // Element clicked
  event.currentTarget;           // Element with listener
});

// Common events
click, dblclick, mouseenter, mouseleave
keydown, keyup, keypress
submit, change, input, focus, blur
load, resize, scroll
```

### Array Methods
```javascript
const arr = [1, 2, 3, 4, 5];

// Loop
arr.forEach(item => console.log(item));

// Transform
arr.map(x => x * 2);           // [2, 4, 6, 8, 10]
arr.filter(x => x > 2);        // [3, 4, 5]
arr.find(x => x > 2);          // 3
arr.reduce((sum, x) => sum + x, 0); // 15

// Modify
arr.push(6);                   // Add end
arr.pop();                     // Remove end
arr.unshift(0);                // Add start
arr.shift();                   // Remove start
arr.splice(1, 2);              // Remove items
arr.slice(1, 3);               // Copy portion
```

### String Methods
```javascript
const str = "Hello World";

str.length;                    // 11
str.toUpperCase();             // "HELLO WORLD"
str.toLowerCase();             // "hello world"
str.includes('World');         // true
str.indexOf('World');          // 6
str.split(' ');                // ["Hello", "World"]
str.slice(0, 5);               // "Hello"
str.replace('World', 'JS');    // "Hello JS"
str.trim();                    // Remove whitespace
```

### Conditionals
```javascript
// If statement
if (condition) {
  // code
} else if (condition) {
  // code
} else {
  // code
}

// Ternary
const result = condition ? valueIfTrue : valueIfFalse;

// Switch
switch (value) {
  case 1:
    // code
    break;
  case 2:
    // code
    break;
  default:
    // code
}
```

### Loops
```javascript
// For loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// While loop
while (condition) {
  // code
}

// For...of (arrays)
for (const item of array) {
  console.log(item);
}

// For...in (objects)
for (const key in object) {
  console.log(key, object[key]);
}
```

### Modern JavaScript
```javascript
// Destructuring
const { name, age } = person;
const [first, second] = array;

// Spread operator
const newArr = [...arr1, ...arr2];
const newObj = { ...obj1, ...obj2 };

// Template literals
const msg = `Hello ${name}, you are ${age}`;

// Optional chaining
const value = obj?.prop?.nested;

// Nullish coalescing
const result = value ?? 'default';

// Async/Await
async function fetchData() {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}
```

---

## Bootstrap Utilities Quick Reference

### Spacing
```html
<!-- Margin -->
m-0    margin: 0
m-1    margin: 0.25rem
m-2    margin: 0.5rem
m-3    margin: 1rem
m-4    margin: 1.5rem
m-5    margin: 3rem
mt-3   margin-top: 1rem
mb-3   margin-bottom: 1rem
mx-3   margin left & right: 1rem
my-3   margin top & bottom: 1rem

<!-- Padding (same pattern) -->
p-3    padding: 1rem
pt-3   padding-top: 1rem
px-3   padding left & right: 1rem
```

### Display
```html
d-none           display: none
d-block          display: block
d-flex           display: flex
d-inline         display: inline
d-inline-block   display: inline-block

<!-- Responsive -->
d-sm-none        display none on small screens
d-md-block       display block on medium screens
```

### Flexbox
```html
d-flex                  Enable flexbox
flex-row                Direction row
flex-column             Direction column
justify-content-center  Horizontal center
justify-content-between Space between
align-items-center      Vertical center
align-items-start       Top align
```

### Text
```html
text-start        Text left
text-center       Text center
text-end          Text right
text-uppercase    UPPERCASE
text-lowercase    lowercase
text-capitalize   Capitalize
fw-bold           Font bold
fst-italic        Font italic
```

### Colors
```html
text-primary      Blue text
text-success      Green text
text-danger       Red text
bg-primary        Blue background
bg-light          Light background
bg-dark           Dark background
```

### Grid System
```html
<div class="container">
  <div class="row">
    <div class="col-12 col-md-6 col-lg-4">
      <!-- 
        Mobile (xs): 12 columns (100%)
        Tablet (md): 6 columns (50%)
        Desktop (lg): 4 columns (33.33%)
      -->
    </div>
  </div>
</div>
```

---

## Common Patterns

### Center Element
```css
/* Horizontal center (block) */
margin: 0 auto;
width: 80%;

/* Flexbox center */
display: flex;
justify-content: center;
align-items: center;

/* Absolute center */
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
```

### Responsive Images
```html
<img src="image.jpg" class="img-fluid" alt="Description">
```
```css
img {
  max-width: 100%;
  height: auto;
}
```

### Smooth Scroll
```css
html {
  scroll-behavior: smooth;
}
```

### Hide Element
```css
/* Hidden, no space */
display: none;

/* Hidden, takes space */
visibility: hidden;

/* Move off-screen */
position: absolute;
left: -9999px;
```

### Loading Spinner
```css
.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

---

## Debugging Tips

### HTML
- Validate: validator.w3.org
- Check closing tags
- Verify attribute quotes
- Use semantic tags
- Add alt text to images

### CSS
- Inspect element (F12)
- Check specificity conflicts
- Verify property spelling
- Test in different browsers
- Use CSS validator

### JavaScript
- console.log() for debugging
- Check browser console (F12)
- Verify selectors return elements
- Check for typos in property names
- Use strict mode

### Common Errors

**HTML:**
- Missing closing tag
- Nested tags incorrectly
- Missing quotes in attributes

**CSS:**
- Missing semicolon
- Wrong selector specificity
- Typo in property name
- Incorrect units

**JavaScript:**
- Undefined variable
- Null reference error
- Syntax error (missing brackets)
- Wrong selector (element not found)

---

## Practice Exercises

### HTML
1. Create a complete page structure
2. Build a form with validation
3. Create a navigation menu
4. Make an image gallery

### CSS
1. Style a button with hover effect
2. Create a responsive grid layout
3. Build a card component
4. Animate an element on scroll

### JavaScript
1. Toggle menu on click
2. Form validation before submit
3. Filter items by category
4. Create a simple calculator

---

## Resources

### Documentation
- MDN Web Docs: developer.mozilla.org
- W3Schools: w3schools.com
- CSS-Tricks: css-tricks.com
- Bootstrap Docs: getbootstrap.com

### Practice
- Codepen.io (playground)
- JSFiddle (quick tests)
- FreeCodeCamp (structured learning)
- Frontend Mentor (projects)

### Tools
- VS Code (editor)
- Chrome DevTools (debugging)
- Figma (design)
- GitHub (version control)

---

Keep this file as your go-to reference while coding!
