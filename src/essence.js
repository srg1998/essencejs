// EssenceJS - Minimal JavaScript UI framework

export function createElement(type, props, ...children) {
    return {
        type,
        props: {
            ...props,
            children: children.flat(),
        },
    };
}

function createDom(vnode) {
    if (typeof vnode === "string" || typeof vnode === "number") {
        return document.createTextNode(vnode);
    }

    const el = document.createElement(vnode.type);
    const props = vnode.props || {};
    const children = props.children || [];

    for (const [key, val] of Object.entries(props)) {
        if (key === "children") continue;

        if (key.startsWith("on")) {
            el.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
            el.setAttribute(key, val);
        }
    }

    children.forEach((child) => el.appendChild(createDom(child)));

    return el;
}

let currentComponent = null;

export function useState(initial) {
    const comp = currentComponent;
    const index = comp.hookIndex++;

    if (comp.hooks[index] === undefined) comp.hooks[index] = initial;

    const setState = (newVal) => {
        comp.hooks[index] = newVal;
        comp.update();
    };

    return [comp.hooks[index], setState];
}

function createComponent(fn, props) {
    const comp = {
        fn,
        props,
        hooks: [],
        hookIndex: 0,
        root: null,

        update() {
            comp.hookIndex = 0;
            currentComponent = comp;

            const vnode = comp.fn(comp.props);
            const el = createDom(vnode);

            comp.root.innerHTML = "";
            comp.root.appendChild(el);

            currentComponent = null;
        },
    };

    return comp;
}

export function render(vnode, container) {
    if (typeof vnode.type === "function") {
        const comp = createComponent(vnode.type, vnode.props);
        comp.root = container;
        comp.update();
    } else {
        container.innerHTML = "";
        container.appendChild(createDom(vnode));
    }
}
