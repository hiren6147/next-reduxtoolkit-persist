'use client'

import { useMemo } from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistStore } from 'redux-persist'
import { makeStore } from '@/app/redux/store'

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const store = useMemo(() => makeStore(), [])
  const persistor = useMemo(() => persistStore(store), [store])

  return (
    <Provider store={store}>
      <PersistGate loading={<div />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  )
}
