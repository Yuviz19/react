# Intro

# Steps to inplement REDUX TOOLKIT

1. create a store file in app folder of the project
  - and initialize configure store

```js
import { configureStore } from "@reduxjs/toolkit";
export const store = configureStore({});
```

2. creating reducers (pure js functions that takes the current state value and manipulte them to return a new state)
- in redux toolkit we call them slices

  - in a directory, features
  -
