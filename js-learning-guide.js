/* 
==============================================
JAVASCRIPT LEARNING GUIDE - MAIN.JS
==============================================

APA ITU JAVASCRIPT?
JavaScript adalah bahasa pemrograman untuk web interactivity.

ANALOGI:
HTML = Kerangka rumah (struktur)
CSS = Cat & furniture (tampilan)
JavaScript = Listrik & robotika (fungsi & interaksi)

CONTOH REAL:
- Facebook: like button, notifications → JavaScript
- Google: search suggestions, maps → JavaScript
- Instagram: infinite scroll, filters → JavaScript

CARA KERJA:
JavaScript bisa:
1. Manipulasi HTML (tambah, ubah, hapus element)
2. Ubah CSS (styling dynamic)
3. Respond user action (klik, scroll, typing)
4. Fetch data dari server (AJAX)
5. Store data (localStorage, cookies)

==============================================
*/

(function() {
  /* 
  PENJELASAN: IIFE (Immediately Invoked Function Expression)
  
  SYNTAX:
  (function() {
    // code here
  })();
  
  KENAPA PAKAI IIFE?
  1. Avoid global scope pollution
  2. Private variables (encapsulation)
  3. Run code immediately saat script load
  
  ANALOGI:
  Normal function = resep masakan (bisa dipakai kapan saja)
  IIFE = masak langsung sekarang (instant execution)
  
  GLOBAL vs LOCAL SCOPE:
  Global: var x = 10; // accessible dari mana saja (bahaya!)
  Local: (function() { var x = 10; })(); // cuma ada di dalam function
  
  MODERN ALTERNATIVE:
  ES6 modules sudah isolate scope otomatis.
  Tapi IIFE masih bagus untuk legacy support.
  */
  
  "use strict";
  /* 
  PENJELASAN: Strict mode untuk error checking lebih ketat.
  
  STRICT MODE BENEFITS:
  1. Prevent accidental global variables
  2. Throw error untuk silent failures
  3. Prevent duplicate parameter names
  4. Secure JavaScript (disable eval, with)
  
  CONTOH:
  Normal mode:
  x = 10; // OK, bikin global var (bahaya!)
  
  Strict mode:
  x = 10; // ERROR: x is not defined
  
  BEST PRACTICE:
  Always use "use strict"; di top of file atau function.
  */

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');
  /* 
  PENJELASAN: querySelector untuk select element dari DOM.
  
  CONST vs LET vs VAR:
  const: tidak bisa reassign (immutable reference)
  let: bisa reassign, block scope
  var: bisa reassign, function scope (avoid!)
  
  const x = 10;
  x = 20; // ERROR: Assignment to constant
  
  const arr = [1, 2, 3];
  arr.push(4); // OK: object masih sama, content berubah
  arr = [5, 6]; // ERROR: reassignment
  
  BEST PRACTICE:
  Default: const
  Need reassign: let
  Never: var (outdated)
  
  DOCUMENT.QUERYSELECTOR():
  Select FIRST element yang match CSS selector.
  
  document.querySelector('.class-name')     // by class
  document.querySelector('#id-name')        // by id
  document.querySelector('tag-name')        // by tag
  document.querySelector('[data-attr]')     // by attribute
  document.querySelector('.parent .child')  // descendant
  
  RETURN VALUE:
  Element object (kalau found)
  null (kalau not found)
  
  ALTERNATIVE:
  getElementById('id') - faster, cuma id
  getElementsByClassName('class') - return HTMLCollection
  querySelectorAll('.class') - return NodeList (all matches)
  
  DOM (Document Object Model):
  HTML as JavaScript object tree.
  Kita bisa manipulate tree ini (add, remove, change).
  
  ANALOGI:
  DOM = remote control TV.
  JavaScript = kamu yang pencet remote.
  TV = HTML yang berubah.
  */

  function headerToggle() {
    /* 
    PENJELASAN: Function declaration.
    
    FUNCTION TYPES:
    
    1. Function Declaration:
    function name() { }
    
    2. Function Expression:
    const name = function() { }
    
    3. Arrow Function (ES6):
    const name = () => { }
    
    HOISTING:
    Function declaration = hoisted (bisa call sebelum deklarasi)
    Function expression = NOT hoisted
    
    CONTOH:
    sayHi(); // Works! (hoisting)
    function sayHi() { console.log('Hi'); }
    
    sayBye(); // ERROR: Cannot access before initialization
    const sayBye = function() { console.log('Bye'); }
    
    RETURN VALUE:
    Tanpa return statement = return undefined
    return value; = return value
    return; = return undefined (early exit)
    */
    
    document.querySelector('#header').classList.toggle('header-show');
    /* 
    PENJELASAN: Toggle class "header-show" di element #header.
    
    CLASSLIST API:
    element.classList.add('class')       // tambah class
    element.classList.remove('class')    // hapus class
    element.classList.toggle('class')    // toggle (ada → hapus, tidak ada → tambah)
    element.classList.contains('class')  // cek ada class (return boolean)
    element.classList.replace('old', 'new') // ganti class
    
    TOGGLE LOGIC:
    Kalau #header punya class "header-show" → hapus class
    Kalau #header tidak punya "header-show" → tambah class
    
    ANALOGI:
    Toggle seperti saklar lampu.
    Nyala → matiin
    Mati → nyalain
    
    CSS INTEGRATION:
    CSS: .header-show { left: 0; } (show sidebar)
    CSS: .header (default) { left: -100%; } (hide sidebar)
    
    JavaScript toggle class.
    CSS handle visual transition.
    
    SEPARATION OF CONCERNS:
    JavaScript = behavior (when)
    CSS = presentation (how)
    HTML = structure (what)
    */
    
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
    /* 
    PENJELASAN: Toggle hamburger icon ↔ close icon.
    
    ICON LOGIC:
    Default: bi-list (☰ hamburger)
    Click: bi-list hilang, bi-x muncul (✕ close)
    Click lagi: bi-x hilang, bi-list muncul
    
    MULTIPLE TOGGLE:
    Bisa toggle banyak class sekaligus.
    Sinkron visual dengan state menu (open/close).
    */
  }
  
  headerToggleBtn.addEventListener('click', headerToggle);
  /* 
  PENJELASAN: Event listener untuk handle klik.
  
  ADDEVENTLISTENER SYNTAX:
  element.addEventListener(eventType, handler, options);
  
  PARAMETERS:
  1. eventType (string): 'click', 'scroll', 'keydown', dll
  2. handler (function): function yang dijalankan saat event
  3. options (object): { once: true, passive: true } (optional)
  
  EVENT TYPES:
  
  MOUSE:
  click - klik
  dblclick - double click
  mouseenter - mouse masuk area
  mouseleave - mouse keluar area
  mousemove - mouse bergerak
  mousedown - mouse button ditekan
  mouseup - mouse button dilepas
  
  KEYBOARD:
  keydown - key ditekan
  keyup - key dilepas
  keypress - key pressed (deprecated, pakai keydown)
  
  FORM:
  submit - form submitted
  change - value berubah (select, checkbox)
  input - input value berubah (realtime)
  focus - element dapat focus
  blur - element kehilangan focus
  
  WINDOW:
  load - page fully loaded
  resize - window size berubah
  scroll - page di-scroll
  
  TOUCH (mobile):
  touchstart - touch dimulai
  touchend - touch selesai
  touchmove - finger gerak
  
  HANDLER TYPES:
  
  1. Function reference:
  addEventListener('click', functionName);
  
  2. Anonymous function:
  addEventListener('click', function() {
    console.log('Clicked');
  });
  
  3. Arrow function:
  addEventListener('click', () => {
    console.log('Clicked');
  });
  
  REMOVE LISTENER:
  const handler = () => { };
  element.addEventListener('click', handler);
  element.removeEventListener('click', handler);
  
  EVENT OBJECT:
  addEventListener('click', (event) => {
    event.target // element yang di-click
    event.preventDefault() // cancel default action
    event.stopPropagation() // stop bubbling
  });
  
  ANALOGI:
  addEventListener = pasang alarm.
  Event = alarm berbunyi.
  Handler = aksi yang dilakukan saat alarm bunyi.
  */

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    /* 
    PENJELASAN: Loop semua link di navigasi.
    
    QUERYSELECTORALL:
    Return NodeList (array-like) dari semua element yang match.
    
    const links = document.querySelectorAll('.link');
    // links = NodeList [<a>, <a>, <a>]
    
    FOREACH:
    Array method untuk loop setiap item.
    
    SYNTAX:
    array.forEach((item, index, array) => {
      // code
    });
    
    PARAMETERS:
    item: current element
    index: current index (0, 1, 2, ...)
    array: original array (jarang dipakai)
    
    CONTOH:
    const numbers = [1, 2, 3];
    numbers.forEach((num, index) => {
      console.log(`Index ${index}: ${num}`);
    });
    // Index 0: 1
    // Index 1: 2
    // Index 2: 3
    
    ARROW FUNCTION:
    navmenu => { }
    
    EQUIVALENT TO:
    function(navmenu) { }
    
    ARROW FUNCTION VARIATIONS:
    () => { }                 // no parameter
    (x) => { }                // 1 parameter (bisa tanpa parens: x => { })
    (x, y) => { }             // multiple parameters
    x => x * 2                // implicit return (single expression)
    (x, y) => { return x + y; } // explicit return
    
    ANALOGI:
    forEach seperti broadcast message ke grup.
    Setiap orang (item) dapat message (run function).
    */
    
    navmenu.addEventListener('click', () => {
      /* 
      ARROW FUNCTION as event handler.
      
      NO PARAMETERS:
      Kita tidak pakai event object, jadi () kosong.
      Kalau butuh: (event) => { }
      */
      
      if (document.querySelector('.header-show')) {
        /* 
        PENJELASAN: Conditional statement.
        
        IF SYNTAX:
        if (condition) {
          // run kalau true
        }
        
        TRUTHY vs FALSY:
        
        FALSY VALUES (treated as false):
        false, 0, "", null, undefined, NaN
        
        TRUTHY VALUES (treated as true):
        Everything else: true, 1, "text", [], {}, ...
        
        QUERYSELECTOR RETURN:
        Element (truthy) - kalau found
        null (falsy) - kalau not found
        
        LOGIC:
        Kalau ada element dengan class "header-show" (menu open)
        → jalankan headerToggle() (close menu)
        
        MOBILE UX:
        User klik nav link → pindah section → auto close menu
        */
        
        headerToggle();
        /* 
        Call function headerToggle.
        Function ini defined di atas (toggle menu).
        
        FUNCTION CALL:
        functionName()       // call tanpa parameter
        functionName(arg)    // call dengan parameter
        
        RETURN VALUE:
        const result = functionName();
        console.log(result); // undefined (headerToggle tidak return)
        */
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      /* 
      PENJELASAN: Regular function, bukan arrow.
      
      KENAPA REGULAR FUNCTION?
      Regular function punya "this" context.
      Arrow function inherit "this" dari parent.
      
      THIS KEYWORD:
      
      Regular function:
      element.addEventListener('click', function() {
        console.log(this); // this = element
      });
      
      Arrow function:
      element.addEventListener('click', () => {
        console.log(this); // this = window (global)
      });
      
      CONTOH:
      button.addEventListener('click', function() {
        this.classList.add('active'); // this = button ✅
      });
      
      button.addEventListener('click', () => {
        this.classList.add('active'); // this = window ❌
      });
      
      BEST PRACTICE:
      Need "this"? → regular function
      Don't need "this"? → arrow function (cleaner)
      
      EVENT PARAMETER:
      function(e) { }
      
      "e" atau "event" adalah event object.
      Berisi info tentang event (target, coordinates, dll).
      */
      
      e.preventDefault();
      /* 
      PENJELASAN: Cancel default browser behavior.
      
      DEFAULT BEHAVIORS:
      <a href="#"> → scroll to top
      <a href="url"> → navigate to url
      <form> submit → reload page
      <input type="checkbox"> → toggle checked
      
      PREVENT DEFAULT:
      e.preventDefault() → cancel default action
      
      USE CASES:
      - Custom form submission (AJAX)
      - Stop anchor scroll (handle with JS)
      - Custom checkbox behavior
      
      CONTOH:
      link.addEventListener('click', (e) => {
        e.preventDefault(); // jangan navigate
        // custom code here
      });
      
      form.addEventListener('submit', (e) => {
        e.preventDefault(); // jangan reload
        // send data via AJAX
      });
      */
      
      this.parentNode.classList.toggle('active');
      /* 
      PENJELASAN: Toggle class di parent element.
      
      this = element yang di-click (.toggle-dropdown)
      this.parentNode = parent dari element tersebut
      
      DOM TRAVERSAL:
      element.parentNode        // parent element
      element.parentElement     // sama dengan parentNode (prefer ini)
      element.children          // semua child elements
      element.firstElementChild // child pertama
      element.lastElementChild  // child terakhir
      element.nextElementSibling // sibling berikutnya
      element.previousElementSibling // sibling sebelumnya
      
      ANALOGY:
      DOM seperti family tree.
      parentNode = orang tua
      children = anak
      sibling = saudara
      
      HTML STRUCTURE:
      <li class="dropdown">           ← parentNode (akan dapat class "active")
        <a class="toggle-dropdown">   ← this (yang di-click)
          <i class="icon"></i>
        </a>
        <ul class="dropdown-menu">    ← nextElementSibling (akan dapat class)
          ...
        </ul>
      </li>
      */
      
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      /* 
      CHAINING:
      this.parentNode.nextElementSibling
      
      STEP BY STEP:
      1. this = .toggle-dropdown (yang diklik)
      2. this.parentNode = <li>
      3. this.parentNode.nextElementSibling = <ul> (dropdown menu)
      4. classList.toggle('dropdown-active') = toggle class
      
      RESULT:
      Klik dropdown arrow → dropdown menu slide down/up.
      */
      
      e.stopImmediatePropagation();
      /* 
      PENJELASAN: Stop event bubbling immediately.
      
      EVENT BUBBLING:
      Event propagate dari child ke parent.
      
      CONTOH:
      <div onclick="alert('div')">
        <button onclick="alert('button')">Click</button>
      </div>
      
      Klik button:
      1. alert('button')
      2. alert('div') ← bubbling
      
      STOP PROPAGATION:
      e.stopPropagation() → stop bubbling ke parent
      e.stopImmediatePropagation() → stop bubbling & stop other listeners
      
      PERBEDAAN:
      stopPropagation: stop bubbling, tapi other listeners di element yang sama tetap jalan
      stopImmediatePropagation: stop everything
      
      USE CASE:
      Prevent parent click handler dari trigger saat klik dropdown.
      */
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    /* 
    PENJELASAN: Check element exist sebelum manipulate.
    
    DEFENSIVE PROGRAMMING:
    Selalu check null sebelum access property/method.
    
    const el = document.querySelector('.not-exist');
    console.log(el); // null
    el.classList.add('class'); // ERROR: Cannot read property of null
    
    SAFE WAY:
    const el = document.querySelector('.not-exist');
    if (el) {
      el.classList.add('class'); // safe
    }
    
    OPTIONAL CHAINING (ES2020):
    el?.classList.add('class'); // no error kalau el null
    
    NULLISH COALESCING:
    const value = el ?? 'default'; // 'default' kalau el null/undefined
    */
    
    window.addEventListener('load', () => {
      /* 
      PENJELASAN: Event "load" fired saat page fully loaded.
      
      LOAD EVENTS:
      
      DOMContentLoaded: HTML parsed, DOM ready (JS bisa run)
      load: Everything loaded (images, CSS, fonts, dll)
      
      TIMING:
      1. HTML download
      2. Parse HTML
      3. DOMContentLoaded fired
      4. Download images/CSS
      5. load fired
      
      USE CASES:
      DOMContentLoaded: init JS, manipulate DOM
      load: hide preloader, init image galleries
      
      WINDOW vs DOCUMENT:
      window.addEventListener('load', ...) // everything
      document.addEventListener('DOMContentLoaded', ...) // DOM ready
      */
      
      preloader.remove();
      /* 
      PENJELASAN: Remove element dari DOM.
      
      DOM MANIPULATION:
      
      CREATE:
      document.createElement('div')
      
      ADD:
      parent.appendChild(child)
      parent.append(child1, child2, ...)
      parent.insertBefore(new, existing)
      element.insertAdjacentHTML('position', html)
      
      REMOVE:
      element.remove()
      parent.removeChild(child)
      
      REPLACE:
      parent.replaceChild(new, old)
      
      CLONE:
      element.cloneNode(deep) // deep=true: clone with children
      
      ANALOGI:
      DOM manipulation seperti main LEGO.
      createElement = bikin balok baru
      appendChild = pasang balok
      remove = lepas balok
      */
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');
  /* 
  LET KEYWORD:
  Bisa reassign, block scope.
  
  let x = 10;
  x = 20; // OK
  
  BLOCK SCOPE:
  {
    let x = 10;
  }
  console.log(x); // ERROR: x is not defined
  
  VAR (function scope):
  {
    var x = 10;
  }
  console.log(x); // 10 (leaked dari block)
  
  AVOID VAR:
  Pakai const (default) atau let.
  Var behaviour unpredictable (hoisting, no block scope).
  */

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
      /* 
      PENJELASAN: Ternary operator (shorthand if-else).
      
      TERNARY SYNTAX:
      condition ? valueIfTrue : valueIfFalse
      
      EQUIVALENT TO:
      if (window.scrollY > 100) {
        scrollTop.classList.add('active');
      } else {
        scrollTop.classList.remove('active');
      }
      
      WINDOW.SCROLLY:
      Vertical scroll position dalam pixels.
      
      window.scrollY = 0 (top of page)
      window.scrollY = 100 (scrolled 100px dari top)
      
      LOGIC:
      Scroll > 100px → show button (add class "active")
      Scroll < 100px → hide button (remove class "active")
      
      TERNARY USE CASES:
      Simple if-else: age > 18 ? 'adult' : 'minor'
      Assignment: const status = loggedIn ? 'user' : 'guest'
      Class toggle: scroll > 100 ? 'show' : 'hide'
      
      AVOID NESTED TERNARY:
      x > 10 ? 'big' : x > 5 ? 'medium' : 'small' ❌ (hard to read)
      
      Prefer if-else for complex conditions.
      */
    }
  }
  
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    /* 
    PENJELASAN: Smooth scroll ke top.
    
    WINDOW.SCROLLTO():
    Scroll window ke posisi tertentu.
    
    SYNTAX:
    window.scrollTo(x, y)
    window.scrollTo({ top, left, behavior })
    
    PARAMETERS:
    top: vertical position (px)
    left: horizontal position (px)
    behavior: 'auto' (instant) atau 'smooth' (animated)
    
    EXAMPLES:
    window.scrollTo(0, 0) // instant ke top
    window.scrollTo({ top: 500, behavior: 'smooth' }) // smooth ke 500px
    
    SCROLL TO ELEMENT:
    element.scrollIntoView({ behavior: 'smooth' })
    
    ANALOGI:
    scrollTo = teleport ke lokasi tertentu
    scrollIntoView = scroll sampai element terlihat
    */
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);
  /* 
  PENJELASAN: Check scroll position saat load & saat scroll.
  
  MULTIPLE LISTENERS:
  Same element bisa punya multiple event listeners.
  Semua handler akan dipanggil.
  
  LOGIC:
  1. Page load → check scroll position
  2. User scroll → check scroll position
  
  Result: Button show/hide based on scroll.
  */

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
    /* 
    PENJELASAN: Initialize AOS library.
    
    AOS (Animate On Scroll):
    Library untuk animasi saat scroll.
    
    CONFIG OPTIONS:
    duration: animasi duration (ms)
    easing: timing function (ease, linear, ease-in-out)
    once: true = animasi cuma 1x, false = animasi tiap scroll
    mirror: true = animasi reverse saat scroll up
    delay: delay sebelum animasi (ms)
    offset: trigger offset dari viewport (px)
    
    EASING TYPES:
    linear: kecepatan konstan
    ease: slow start, fast middle, slow end
    ease-in: slow start
    ease-out: slow end
    ease-in-out: slow start & end
    
    USAGE DI HTML:
    <div data-aos="fade-up">Muncul dari bawah</div>
    <div data-aos="fade-left" data-aos-delay="200">Dari kanan dengan delay</div>
    
    ANIMATION TYPES:
    fade, fade-up, fade-down, fade-left, fade-right
    zoom-in, zoom-out
    slide-up, slide-down
    flip-left, flip-right
    
    LIBRARY INTEGRATION:
    1. Include AOS CSS & JS
    2. Init library dengan config
    3. Add data-aos attributes di HTML
    */
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    /* 
    PENJELASAN: Get attribute value dari element.
    
    GETATTRIBUTE():
    Ambil value dari HTML attribute.
    
    SYNTAX:
    element.getAttribute('attribute-name')
    
    EXAMPLES:
    <div data-id="123" class="box">
    
    element.getAttribute('data-id') // "123"
    element.getAttribute('class') // "box"
    
    PROPERTIES vs ATTRIBUTES:
    
    ATTRIBUTE (HTML):
    <input type="text" value="hello">
    input.getAttribute('value') // "hello" (initial value)
    
    PROPERTY (JavaScript):
    input.value // current value (bisa beda dari attribute)
    
    User type "world":
    input.getAttribute('value') // "hello" (tidak berubah)
    input.value // "world" (current value)
    
    DATA ATTRIBUTES:
    Custom attributes pakai prefix "data-".
    <div data-user-id="123">
    
    element.getAttribute('data-user-id') // "123"
    element.dataset.userId // "123" (modern way)
    
    DATASET API:
    data-user-id → dataset.userId (camelCase)
    data-product-name → dataset.productName
    */
    
    typed_strings = typed_strings.split(',');
    /* 
    PENJELASAN: Split string jadi array.
    
    STRING.SPLIT():
    Pecah string berdasarkan delimiter.
    
    SYNTAX:
    string.split(separator, limit)
    
    EXAMPLES:
    "a,b,c".split(',') // ["a", "b", "c"]
    "hello world".split(' ') // ["hello", "world"]
    "2024-01-15".split('-') // ["2024", "01", "15"]
    
    LIMIT:
    "a,b,c,d".split(',', 2) // ["a", "b"] (max 2 items)
    
    REVERSE (join):
    ["a", "b", "c"].join(',') // "a,b,c"
    
    TYPED.JS DATA:
    HTML: data-typed-items="Designer, Developer, Photographer"
    JS: "Designer, Developer, Photographer"
    split(',') → ["Designer", " Developer", " Photographer"]
    */
    
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
    /* 
    PENJELASAN: Create Typed.js instance.
    
    NEW KEYWORD:
    Create object instance dari class/constructor.
    
    CLASS INSTANTIATION:
    const instance = new ClassName(arguments)
    
    TYPED.JS CONFIG:
    strings: array text yang di-type
    loop: true = repeat forever
    typeSpeed: typing speed (ms per character)
    backSpeed: backspace speed (ms per character)
    backDelay: delay before backspace (ms)
    
    ANIMATION FLOW:
    1. Type "Designer" (typeSpeed: 100ms/char)
    2. Wait 2000ms (backDelay)
    3. Backspace "Designer" (backSpeed: 50ms/char)
    4. Type "Developer"
    5. Repeat...
    
    OBJECT-ORIENTED:
    Typed = class (blueprint)
    new Typed() = instance (actual object)
    
    Multiple instances:
    const typed1 = new Typed('.selector1', {...});
    const typed2 = new Typed('.selector2', {...});
    */
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();
  /* 
  PENJELASAN: Init PureCounter library.
  
  PURECOUNTER:
  Animated number counter (0 → target value).
  
  USAGE DI HTML:
  <span data-purecounter-start="0" 
        data-purecounter-end="100" 
        data-purecounter-duration="2" 
        class="purecounter"></span>
  
  ANIMATION:
  Start: 0
  End: 100
  Duration: 2 seconds
  Result: 0 → 1 → 2 → ... → 100 (animated)
  
  NO CONFIG NEEDED:
  Library otomatis detect data-attributes.
  */

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      /* 
      PENJELASAN: Waypoint library untuk trigger saat scroll.
      
      WAYPOINTS:
      Detect saat element visible di viewport.
      
      CONFIG:
      element: target element
      offset: trigger point (% dari viewport)
      handler: function yang dijalankan
      
      OFFSET:
      '80%' = trigger saat element 80% dari top viewport
      '100%' = trigger saat element reach bottom viewport
      '0%' = trigger saat element touch top viewport
      
      DIRECTION:
      handler(direction)
      direction = 'down' (scroll down) atau 'up' (scroll up)
      */
      
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
          /* 
          PENJELASAN: Animasi progress bar.
          
          INLINE STYLE:
          element.style.property = value
          
          EXAMPLES:
          el.style.width = '50%'
          el.style.backgroundColor = 'red'
          el.style.fontSize = '16px'
          
          CSS PROPERTY NAMES:
          CSS: background-color
          JS: backgroundColor (camelCase)
          
          CSS: font-size
          JS: fontSize
          
          ARIA-VALUENOW:
          Accessibility attribute untuk screen reader.
          <div aria-valuenow="75">75% progress</div>
          
          ANIMATION LOGIC:
          1. Get target value dari aria-valuenow (contoh: 75)
          2. Set width = 75%
          3. CSS transition handle smooth animation
          
          CSS:
          .progress-bar {
            width: 0;
            transition: width 0.9s;
          }
          
          JS change width 0 → 75%, CSS animate smooth.
          */
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });
  /* 
  PENJELASAN: Init GLightbox for image/video lightbox.
  
  GLIGHTBOX:
  Popup gallery untuk images/videos.
  
  CONFIG:
  selector: CSS selector untuk trigger elements
  
  USAGE:
  <a href="image-large.jpg" class="glightbox">
    <img src="image-thumb.jpg">
  </a>
  
  Click thumbnail → popup large image.
  
  FEATURES:
  - Image zoom
  - Video embed (YouTube, Vimeo)
  - Gallery navigation
  - Touch swipe (mobile)
  - Keyboard navigation
  */

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    /* 
    REGULAR FUNCTION:
    forEach(function(item) { })
    
    Pakai regular function kalau butuh "this" context.
    Arrow function inherit "this" dari parent scope.
    */
    
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
    /* 
    PENJELASAN: Nullish coalescing operator (ES2020).
    
    SYNTAX:
    value ?? defaultValue
    
    LOGIC:
    Return value kalau NOT null/undefined.
    Return defaultValue kalau null/undefined.
    
    EXAMPLES:
    null ?? 'default' // 'default'
    undefined ?? 'default' // 'default'
    '' ?? 'default' // '' (empty string bukan nullish)
    0 ?? 'default' // 0 (zero bukan nullish)
    
    vs OR OPERATOR:
    '' || 'default' // 'default' (empty string = falsy)
    0 || 'default' // 'default' (zero = falsy)
    
    NULLISH: hanya null & undefined
    FALSY: false, 0, '', null, undefined, NaN
    
    BEST PRACTICE:
    ?? untuk fallback values (more precise)
    || untuk boolean logic
    */

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      /* 
      PENJELASAN: Wait images loaded before init Isotope.
      
      IMAGESLOADED LIBRARY:
      Detect saat images fully loaded.
      
      PROBLEM WITHOUT THIS:
      Isotope calculate layout before images load.
      Image load → size berubah → layout broken.
      
      SOLUTION:
      Wait all images → calculate size → init Isotope.
      
      CALLBACK PATTERN:
      imagesLoaded(element, callback)
      callback dipanggil saat semua images loaded.
      */
      
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
      /* 
      ISOTOPE:
      Masonry layout & filtering library.
      
      CONFIG:
      itemSelector: items yang diatur
      layoutMode: masonry, fitRows, cellsByRow
      filter: initial filter ('*' = semua)
      sortBy: original-order, random, name, dll
      
      MASONRY LAYOUT:
      Items diatur seperti Pinterest.
      Tidak ada gap vertical, item filling space.
      
      FILTERING:
      isotope.arrange({ filter: '.category-design' })
      Show hanya items dengan class .category-design.
      */
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        /* 
        ACTIVE STATE:
        1. Remove 'filter-active' dari filter sebelumnya
        2. Add 'filter-active' ke filter yang diklik
        
        SINGLE ACTIVE:
        Cuma 1 filter active di 1 waktu (toggle off others).
        */
        
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        /* 
        FILTER LOGIC:
        Get data-filter value dari clicked filter.
        
        HTML:
        <li data-filter="*">All</li>
        <li data-filter=".design">Design</li>
        <li data-filter=".photo">Photo</li>
        
        Click "Design" → filter: '.design'
        Isotope show hanya items dengan class .design.
        */
        
        if (typeof aosInit === 'function') {
          aosInit();
        }
        /* 
        PENJELASAN: Type checking before function call.
        
        TYPEOF OPERATOR:
        Check data type.
        
        TYPES:
        typeof "text" // "string"
        typeof 123 // "number"
        typeof true // "boolean"
        typeof {} // "object"
        typeof [] // "object" (yes, array is object)
        typeof null // "object" (bug di JavaScript)
        typeof undefined // "undefined"
        typeof function() {} // "function"
        
        DEFENSIVE CODE:
        Check function exists sebelum call.
        Prevent error kalau function undefined.
        
        WHY RE-INIT AOS:
        After filter, item positions berubah.
        AOS perlu recalculate animations.
        */
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );
      /* 
      PENJELASAN: Parse JSON config dari HTML.
      
      JSON.PARSE():
      Convert JSON string → JavaScript object.
      
      SYNTAX:
      JSON.parse(jsonString)
      
      EXAMPLES:
      JSON.parse('{"name":"John"}') // {name: "John"}
      JSON.parse('[1,2,3]') // [1, 2, 3]
      JSON.parse('true') // true
      
      REVERSE (stringify):
      JSON.stringify({name: "John"}) // '{"name":"John"}'
      
      HTML:
      <script type="application/json" class="swiper-config">
      {
        "loop": true,
        "speed": 600
      }
      </script>
      
      INNERHTML:
      Get HTML content inside element.
      
      element.innerHTML // HTML string
      element.textContent // text only (no tags)
      element.innerText // text (respect CSS display)
      
      TRIM():
      Remove whitespace dari awal & akhir string.
      "  hello  ".trim() // "hello"
      
      FLOW:
      1. Get script element (.swiper-config)
      2. Get innerHTML (JSON string)
      3. Trim whitespace
      4. Parse JSON → JS object
      5. Use object as Swiper config
      */

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
      /* 
      CONDITIONAL INIT:
      Different init based on element class.
      
      SWIPER:
      Slider/carousel library.
      
      CONFIG:
      loop: infinite loop
      speed: transition speed
      autoplay: auto slide
      pagination: bullets/dots
      navigation: prev/next arrows
      slidesPerView: slides visible
      
      EXAMPLES:
      new Swiper('.swiper', {
        loop: true,
        autoplay: { delay: 3000 },
        pagination: { el: '.swiper-pagination' }
      });
      */
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      /* 
      PENJELASAN: Handle URL hash (#section).
      
      WINDOW.LOCATION:
      Object berisi info URL.
      
      PROPERTIES:
      location.href // "https://domain.com/page?id=1#section"
      location.protocol // "https:"
      location.host // "domain.com"
      location.pathname // "/page"
      location.search // "?id=1"
      location.hash // "#section"
      
      HASH:
      URL: example.com#about
      location.hash = "#about"
      
      USE CASES:
      - Anchor links (scroll to section)
      - SPA routing (React Router)
      - Track state di URL
      
      CHANGE HASH:
      location.hash = '#contact' // update hash, no reload
      */
      
      if (document.querySelector(window.location.hash)) {
        /* 
        CHECK ELEMENT EXISTS:
        location.hash = "#about"
        querySelector("#about") → element atau null
        
        If element exists → scroll to it.
        */
        
        setTimeout(() => {
          /* 
          PENJELASAN: Delay execution.
          
          SETTIMEOUT:
          Run function after delay.
          
          SYNTAX:
          setTimeout(function, delay, arg1, arg2, ...)
          
          EXAMPLES:
          setTimeout(() => {
            console.log('After 2 sec');
          }, 2000);
          
          setTimeout(myFunc, 1000, arg1, arg2);
          
          CLEAR TIMEOUT:
          const timer = setTimeout(() => {}, 1000);
          clearTimeout(timer); // cancel
          
          SETINTERVAL (repeat):
          const interval = setInterval(() => {
            console.log('Every 1 sec');
          }, 1000);
          clearInterval(interval); // stop
          
          DELAY PURPOSE:
          Browser perlu waktu untuk render.
          Delay 100ms → ensure element rendered → scroll.
          
          ARROW FUNCTION:
          () => { } = shorthand for function() { }
          */
          
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          /* 
          GETCOMPUTEDSTYLE:
          Get final computed CSS values.
          
          SYNTAX:
          getComputedStyle(element).property
          
          COMPUTED vs INLINE:
          Inline: element.style.color (hanya inline styles)
          Computed: getComputedStyle(el).color (semua styles, final value)
          
          EXAMPLES:
          CSS: .box { color: red; font-size: 16px; }
          
          element.style.color // "" (no inline style)
          getComputedStyle(element).color // "rgb(255, 0, 0)"
          getComputedStyle(element).fontSize // "16px"
          
          SCROLL-MARGIN-TOP:
          CSS property untuk offset scroll position.
          
          scroll-margin-top: 80px;
          Saat scroll to element, offset 80px dari top.
          
          USE CASE:
          Fixed header 80px → scroll-margin-top: 80px
          Element tidak ketutupan header.
          */
          
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
          /* 
          OFFSET CALCULATION:
          section.offsetTop = distance from top of document
          scrollMarginTop = CSS scroll-margin value
          
          PARSEINT:
          Convert string → integer.
          
          parseInt("100px") // 100
          parseInt("16") // 16
          parseInt("3.14") // 3 (no decimal)
          parseFloat("3.14") // 3.14 (with decimal)
          
          Number("100") // 100 (alternative)
          +"100" // 100 (unary plus trick)
          
          SCROLL LOGIC:
          URL: example.com#contact
          1. Get #contact element
          2. Calculate position (offsetTop - margin)
          3. Scroll smooth to position
          4. Element visible, tidak ketutupan header
          */
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      /* 
      EARLY RETURN:
      Exit function kalau kondisi tidak terpenuhi.
      
      !navmenulink.hash = kalau link tidak punya hash
      return = exit function
      
      EXAMPLES:
      <a href="page.html"> → no hash, skip
      <a href="#about"> → has hash, continue
      
      GUARD CLAUSES:
      Check invalid cases dulu, return early.
      Avoid deep nesting.
      
      BAD (deep nesting):
      if (condition1) {
        if (condition2) {
          if (condition3) {
            // code
          }
        }
      }
      
      GOOD (early return):
      if (!condition1) return;
      if (!condition2) return;
      if (!condition3) return;
      // code
      */
      
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      
      let position = window.scrollY + 200;
      /* 
      WINDOW.SCROLLY:
      Current vertical scroll position.
      
      + 200:
      Offset 200px dari top.
      Section active saat 200px dari top viewport.
      
      SCROLLY vs PAGEYOFFSET:
      scrollY (modern)
      pageYOffset (legacy, same value)
      */
      
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        /* 
        PENJELASAN: Check if scroll position inside section.
        
        LOGIC:
        position >= section.offsetTop → di dalam atau lewat section
        position <= section.offsetTop + section.offsetHeight → belum lewat section
        
        OFFSETTOP: distance from document top
        OFFSETHEIGHT: element height
        
        EXAMPLE:
        Section start: 1000px
        Section height: 500px
        Section end: 1500px
        
        Scroll position: 1200px
        1200 >= 1000 ✅
        1200 <= 1500 ✅
        → inside section
        */
        
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
        /* 
        HIGHLIGHT CURRENT:
        1. Remove 'active' dari semua links
        2. Add 'active' ke current link
        
        VISUAL FEEDBACK:
        User tahu section mana yang sedang dilihat.
        Nav link corresponding section = highlighted.
        */
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);
  /* 
  SCROLLSPY:
  Highlight nav link based on scroll position.
  
  EVENTS:
  load: check saat page load
  scroll: check tiap kali scroll
  
  RESULT:
  Scroll to "About" section → "About" nav link highlighted.
  Scroll to "Portfolio" → "Portfolio" highlighted.
  */

})();
/* 
IIFE CLOSING:
})(); 
= jalankan function immediately

All code di dalam IIFE.
Variables tidak leak ke global scope.
Clean, modular code.
*/

/* 
==============================================
LEARNING SUMMARY
==============================================

CONCEPTS LEARNED:
✅ Variables (const, let, var)
✅ Functions (declaration, expression, arrow)
✅ DOM Selection (querySelector, querySelectorAll)
✅ DOM Manipulation (classList, style, innerHTML)
✅ Event Listeners (click, scroll, load)
✅ Event Object (preventDefault, stopPropagation)
✅ DOM Traversal (parentNode, children, siblings)
✅ Conditionals (if, ternary)
✅ Loops (forEach)
✅ Array Methods (split, join)
✅ String Methods (trim)
✅ Type Checking (typeof)
✅ JSON (parse, stringify)
✅ Timing (setTimeout, setInterval)
✅ Operators (nullish coalescing ??, optional chaining ?.)
✅ Libraries Integration (AOS, Typed, Swiper, Isotope)

NEXT STEPS:
1. Eksperimen ubah logic
2. Tambah event listeners sendiri
3. Bikin function custom
4. Pelajari ES6+ features (async/await, destructuring, modules)
5. Build mini projects

RESOURCES:
- MDN Web Docs (dokumentasi lengkap)
- JavaScript.info (tutorial interaktif)
- FreeCodeCamp (practice coding)

KEEP CODING! 🚀
==============================================
*/
