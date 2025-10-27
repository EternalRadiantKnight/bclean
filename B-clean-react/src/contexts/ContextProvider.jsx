import { createContext, useContext, useState } from "react";

const StateContext = createContext({
  user: null,
  token: null,
  userType: null,
  setUserType: () => {},
  setUser: () => {},
  setToken: () => {},
})

export const ContextProvider = ({ children }) => {
  const [user, _setUser] = useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null)
  const [userType, _setUserType] = useState(localStorage.getItem('userType'))
  const [token, _setToken] = useState(localStorage.getItem('Access_Token'))

  const setUser = (user) => {
    _setUser(user)
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
    }
  }

  const setUserType = (userType) => {
    _setUserType(userType)
    if (userType) {
      localStorage.setItem('userType', userType)
    } else {
      localStorage.removeItem('userType')
    }
  }

  const setToken = (token) => {
    _setToken(token)
    if (token) {
      localStorage.setItem('Access_Token', token)
    } else {
      localStorage.removeItem('Access_Token')
    }
  }

  return (
    <StateContext.Provider value={{
      user,
      userType,
      token,
      setUser,
      setUserType,
      setToken,
    }}>
      {children}
    </StateContext.Provider>
  )
}

export const useStateContext = () => useContext(StateContext)