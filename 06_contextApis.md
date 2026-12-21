# Context Api

- Imagine an App component, with many nested components. 
  - Target -> we need the data from the App component to be used in the lower sections of the tree
  - Solution -> we can use props, and pass the data down the tree

  - Problem -> even when the data is not needed by a few of the parent component, they still require to have that particular data (so that it can be passed down)

#NOTE -> this is called prop drilling

- this brougth optimisation quirks into the app
- Requirnments -> a global file that lets us access the data directly through components

- this is solved via state management (how data is passed around in apps) tools like
  - Context APIs
  - Redux (extended/simpler versions -> react-redux, Redux Toolkit(RTK))
  - Zustand...

# Using Context API (built-in React library)

1. creating a context object with
  const UserContext = createContext(); (import this from react, and then export )
2. make a context provider

```js
import { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({ childern }) => {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{user, setUser}}>
      { childern }
    </UserContext.Provider>
  )
}

export default UserContextProvider
```
- what the provider does?
  - it establishes a scope in the component tree, where the context value is available
- children -> a special prop, that lets us put whatever value inside the opening and the closing brackets
