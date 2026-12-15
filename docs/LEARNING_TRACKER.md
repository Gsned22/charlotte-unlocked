# Learning tracker

| Level | Demonstrated ability |
| --- | --- |
| 0 | Untested |
| 1 | Needs learning |
| 2 | Can explain |
| 3 | Can independently implement |
| 4 | Can implement, explain, troubleshoot and discuss trade-offs |

**High** indicates interview-preparation priorities. **Core** indicates product and learning foundations. **Later** indicates concepts scheduled for later exploration.

Each row starts at level 0 pending concept-specific evidence. A dash means no evidence or specific weakness has been recorded. After review, cite the [review ID and source evidence](REVIEW_LOG.md) and record any observed weakness. Assignment numbers refer to the [assignment register](ASSIGNMENTS.md) and identify opportunities to assess each concept. The [historical diagnostic](ASSESSMENT.md) informs priorities without establishing individual levels.


## React fundamentals

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| JSX | 0 | Core | R01 shows JSX attributes rendered through a card component | 01 | — |
| Components | 0 | Core | R01 shows one reusable card component | 01 | — |
| Props | 2 | Core | R01 source; R05 correctly explained parent-to-child inputs | 01 | Retest read-only inputs and component interface trade-offs |
| Composition | 0 | Core | R01 shows the page composing six card instances | 01 | — |
| Keys | 1 | Core | R03 implementation; R05 partial explanation of reconciliation | 01, 02 | Key is not forwarded as a prop; retest identity when filtering |
| Conditional rendering | 0 | Core | — | 01 | — |

## Rendering and identity

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Parent-triggered rendering | 2 | High | R05 correctly explained ordinary child rendering when parent renders | 02, 10 | Observe in Assignment 02; distinguish memoization |
| Reconciliation | 1 | High | R05 partial key/identity explanation | 02, 10 | Explain matching and preservation |
| Virtual DOM | 0 | High | — | 02, 10 | — |
| Fiber | 0 | High | — | 02, 10 | — |
| Render phase | 1 | High | R05 recognizes rendering need not change DOM | 02, 10 | Explain component execution versus commit |
| Commit phase | 1 | High | R05 partial render/DOM explanation | 02, 10 | Explain DOM mutation and commit |
| Component identity | 1 | High | R05 partial key and unmount explanation | 02, 10 | Distinguish removal from tree from array removal |
| Purity | 0 | High | — | 02, 10 | — |
| Abandoned renders | 0 | High | — | 02, 10 | — |

## State updates

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| State snapshots | 0 | High | — | 02, 03 | — |
| Batching | 0 | High | — | 02, 03 | — |
| Functional updates | 0 | High | — | 02, 03 | — |
| Immutability | 0 | High | — | 02, 03 | — |
| Structural sharing | 0 | High | — | 02, 03 | — |
| Derived state | 1 | High | R04 count implementation; R05 partial explanation | 01, 02, 03 | Explain redundant state, synchronization risk and extra renders |
| Referential equality | 0 | High | — | 03, 10 | — |

## Hooks and lifecycle

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Hooks | 0 | High | — | 04 | — |
| Hook ordering | 0 | High | — | 04 | — |
| Closures | 0 | High | — | 04 | — |
| Dependencies | 0 | High | — | 04 | — |
| useState | 0 | High | — | 03 | — |
| useEffect | 0 | High | — | 04 | — |
| useLayoutEffect | 0 | High | — | 11 | — |
| useRef | 0 | High | — | 11 | — |
| useReducer | 0 | High | — | 06 | — |
| Custom hooks | 0 | High | — | 04 | — |
| Cleanup | 0 | High | — | 04 | — |
| Strict Mode | 0 | High | — | 04 | — |

## Forms and events

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Controlled inputs | 1 | Core | R17 reset explanation, src/App.tsx:14–17,57 and src/components/searchBar.tsx:14–15 | 02, 03 | Trace typing through onChange to parent state |
| Uncontrolled inputs | 1 | Core | R19 misclassified a field retaining value, src/components/searchBar.tsx:14–15 and src/App.tsx:57 | 02, 03 | Compare value and defaultValue |
| SyntheticEvent | 0 | Core | — | 02 | — |
| Event propagation | 0 | Core | — | 02 | — |
| target | 0 | Core | — | 02 | — |
| currentTarget | 0 | Core | — | 02 | — |

## State ownership

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Context | 0 | High | — | 03, 06 | — |
| Prop drilling | 0 | High | — | 03, 06 | — |
| State ownership | 0 | High | — | 03, 06 | — |

## Performance

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| React.memo | 0 | High | — | 10 | — |
| useMemo | 0 | High | — | 10 | — |
| useCallback | 0 | High | — | 10 | — |
| React Compiler | 0 | High | — | 10 | — |
| Profiling | 0 | High | — | 10 | — |
| Transitions | 0 | High | — | 13 | — |

## API integration and server state

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| API integration | 0 | Core | — | 08 | — |
| Loading states | 0 | Core | — | 08 | — |
| Race conditions | 0 | Core | — | 08 | — |
| AbortController | 0 | Core | — | 08 | — |
| Runtime validation | 0 | Core | — | 08 | — |
| Server state | 0 | Core | — | 09 | — |
| Cache invalidation | 0 | Core | — | 09 | — |

## Error handling and Suspense

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Error boundaries | 0 | Core | — | 12, 13 | — |
| Error recovery | 0 | Core | — | 12, 13 | — |
| Lazy loading | 0 | Core | — | 12, 13 | — |
| Suspense | 0 | Core | — | 12, 13 | — |

## Routing and rendering strategies

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| React Router | 0 | Core | — | 05, 14 | — |
| Link | 0 | Core | — | 05, 14 | — |
| Outlet | 0 | Core | — | 05, 14 | — |
| useNavigate | 0 | Core | — | 05, 14 | — |
| Route parameters | 0 | Core | — | 05, 14 | — |
| SPA fallback | 0 | Core | — | 05, 14 | — |
| CSR | 0 | Core | — | 05, 14 | — |
| SSR | 0 | Core | — | 05, 14 | — |
| SSG | 0 | Core | — | 05, 14 | — |
| Hydration | 0 | Core | — | 05, 14 | — |
| Server Components | 0 | Core | — | 05, 14 | — |

## TypeScript

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| TypeScript props | 0 | Core | R03 shows the card and dataset using the same Resource type | 01 | Explain how the shared type keeps data and props consistent |
| Generics | 0 | Core | — | 01, 11, 12 | — |
| Typed refs | 0 | Core | — | 11 | — |
| Discriminated unions | 0 | Core | — | 01, 11, 12 | — |
| ReactNode | 0 | Core | — | 01, 11, 12 | — |
| ReactElement | 0 | Core | — | 01, 11, 12 | — |
| Native HTML prop utility types | 0 | Core | — | 12 | — |

## Testing and accessibility

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Jest | 0 | Core | — | 12 | — |
| React Testing Library | 0 | Core | — | 12 | — |
| Mocking | 0 | Core | — | 12 | — |
| Asynchronous testing | 0 | Core | — | 12 | — |
| userEvent | 0 | Core | — | 12 | — |
| fireEvent | 0 | Core | — | 12 | — |
| Semantic HTML | 0 | Core | — | 12 | — |
| ARIA | 0 | Core | — | 12 | — |
| Accessible forms | 0 | Core | — | 12 | — |
| Keyboard navigation | 0 | Core | — | 12 | — |
| Focus management | 0 | Core | — | 12 | — |

## Redux fundamentals

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Redux store | 0 | High | — | 07 | — |
| Provider | 0 | High | — | 07 | — |
| Actions | 0 | High | — | 07 | — |
| Reducers | 0 | High | — | 07 | — |
| Dispatch | 0 | High | — | 07 | — |
| Subscriptions | 0 | High | — | 07 | — |
| Selectors | 0 | High | — | 07 | — |
| useSelector equality | 0 | High | — | 07 | — |

## Redux Toolkit

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Redux Toolkit | 0 | High | — | 07, 08, 09 | — |
| configureStore | 0 | High | — | 07, 08, 09 | — |
| createSlice | 0 | High | — | 07, 08, 09 | — |
| Immer | 0 | High | — | 07, 08, 09 | — |
| Middleware | 0 | High | — | 07, 08, 09 | — |
| Thunks | 0 | High | — | 07, 08, 09 | — |
| createAsyncThunk | 0 | High | — | 07, 08, 09 | — |
| createSelector | 0 | High | — | 07, 08, 09 | — |
| Normalized state | 0 | High | — | 07, 08, 09 | — |
| createEntityAdapter | 0 | High | — | 07, 08, 09 | — |
| RTK Query | 0 | High | — | 09 | — |
| Request identity | 0 | High | — | 08, 09 | — |

## Modern React

| Concept | Level | Priority | Supporting evidence | Assignment | Outstanding weaknesses |
| --- | ---: | --- | --- | --- | --- |
| Modern React Actions | 0 | Later | — | 13 | — |
| useActionState | 0 | Later | — | 13 | — |
| useOptimistic | 0 | Later | — | 13 | — |
| useFormStatus | 0 | Later | — | 13 | — |
| use | 0 | Later | — | 13 | — |
| Ref as prop | 0 | Later | — | 13 | — |
| useEffectEvent | 0 | Later | — | 13 | — |
| Activity | 0 | Later | — | 13 | — |
