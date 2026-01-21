
function customReactApp(reactElement, container){
    /* HERE SETATTRIBUTE FUNCTION IS CALLED MULTIPLE TIME

    const element = document.createElement(reactElement.type);
    element.setAttribute( 'href' ,reactElement.props.href);
    element.setAttribute( 'target' ,reactElement.props.target);
    element.innerHTML = reactElement.children;

    container.appendChild(element);
    
    */

    const element = document.createElement(reactElement.type);
    element.innerHTML = reactElement.children;

    for (let prop in reactElement.props) {
        if (prop === 'children') continue;
        
        element.setAttribute(prop ,reactElement.props[prop]);
    }
    container.appendChild(element);
}

const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: '_blank'
    },
    children: "Click me to visit Google site"
};

const elementContainer = document.querySelector('#root');

customReactApp(reactElement,elementContainer);