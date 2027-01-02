# How React Works and How to Build a Tiny Custom React

This folder demonstrates the smallest useful idea behind a UI library: describe
an element as JavaScript data, then turn that description into a real DOM node.
The demo is in [`customreact.js`](./customreact.js), and [`index.html`](./index.html)
loads it into the page.

## How React works (high level)

React lets you describe a user interface as a tree of elements. JSX is syntax
that makes those descriptions easier to write; it is transformed into
JavaScript element creation calls. A component is a function (or class) that
produces elements, often using its props and state.

Conceptually, JSX such as:

```jsx
<a href="https://example.com">Visit</a>
```

describes an element with a type (`a`), props (`href`), and children (`Visit`).
React builds a tree of these descriptions, then its renderer creates and
updates the corresponding browser DOM. When props or state change, React
renders the affected component again and reconciles the new description with
the previous one, applying the necessary DOM changes rather than rebuilding the
entire page.

The browser handles the actual DOM and paints the result. React provides the
declarative component model and the rendering/reconciliation machinery; it is
not a replacement browser or a template string.

## What this demo does

The `reactElement` object in `customreact.js` is a hand-written description:

```js
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'click me to visit google'
}
```

`customRender(reactElement, mainContainer)` then:

1. Creates an element using `document.createElement(reactElement.type)`.
2. Sets its content from `reactElement.children`.
3. Loops through `reactElement.props` and applies each value as an attribute.
4. Appends the new element to the container.

The HTML page supplies that container as `<div id="root"></div>`. Open
`index.html` in a browser to see the link.

This is a teaching example, not React itself. It handles one element with text
children, appends without checking for existing content, and does not support
components, state, events, nested element trees, updates, or removal.

## Build the smallest renderer

Start with an element description, a root container, and a function that creates
the corresponding DOM node:

```js
function render(element, container) {
    const node = document.createElement(element.type);
    node.textContent = element.children ?? '';

    for (const [name, value] of Object.entries(element.props ?? {})) {
        node.setAttribute(name, value);
    }

    container.appendChild(node);
}
```

For example:

```js
const element = {
    type: 'a',
    props: { href: 'https://example.com', target: '_blank' },
    children: 'Visit the example'
};

render(element, document.querySelector('#root'));
```

This version uses `textContent` for text rather than `innerHTML`, so text is
inserted as text instead of being parsed as markup. Like the original demo, it
is intentionally limited: it doesn't validate element or prop names and
doesn't handle updates.

## How to grow it into a learning project

Add one capability at a time:

1. **Nested elements:** Allow `children` to contain descriptions as well as
   strings, and recursively create their DOM nodes.
2. **Arrays of children:** Render each child in order, including text nodes.
3. **Properties and events:** Handle DOM properties and event listeners
   separately from HTML attributes. For example, an `onClick` callback should
   be registered with `addEventListener`, not set as an HTML attribute.
4. **Components:** Let a function receive props and return an element
   description, then render the returned description.
5. **Updates:** Keep the previous description and compare it with the next
   one, changing only the DOM that needs to change.
6. **State:** Store state and trigger a render when it changes. A real hook
   system also needs stable component identity and call order; a variable
   alone is not enough.
7. **Cleanup:** Remove event listeners and DOM nodes when elements are replaced
   or removed.

These are simplified milestones for learning. Production React has many more
details, including scheduling, batching, accessibility considerations, and
different renderers for different environments.
