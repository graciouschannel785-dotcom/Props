import './data.css';

export const EXAMPLES = {
  components: {
    title: 'Components',
    description:
      'Components are the building blocks of React applications. A component is a self-contained piece of UI.',
    code: `
function Welcome() {
  return <h1>Hello, World!</h1>;
}
`,
  },

  jsx: {
    title: 'JSX',
    description:
      'JSX is a syntax extension to JavaScript. It looks similar to HTML and makes writing React components easier.',
    code: `
<div>
  <h1>Welcome {userName}</h1>
  <p>Time to learn React</p>
</div>
`,
  },

  props: {
    title: 'Props',
    description:
      'Components accept arbitrary inputs called props. They are like function arguments.',
    code: `
function Welcome(props) {
  return <h1>Hello {props.name}</h1>;
}
`,
  },

  state: {
    title: 'State',
    description:
      'State allows React components to change their output over time in response to user actions or other events.',
    code: `
import { useState } from 'react';

function Country() {
  const [isVisible, setIsVisible] = useState(false);

  function handleClick() {
    setIsVisible(true);
  }

  return (
    <div>
      <button onClick={handleClick}>Show Data</button>
      {isVisible && <p>Amazing details!</p>}
    </div>
  );
}
`,
  },
};